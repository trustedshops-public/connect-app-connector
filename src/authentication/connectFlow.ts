import { IAuthRequest } from '@/store/auth/types'

/**
 * "Connect with Trusted Shops": instead of copying a client ID and secret, the
 * merchant approves this shop on the Control Center's plugin connections page
 * (tswp-connect-plugin-connections), which opens in a popup so the shop admin
 * stays where it is.
 *
 * The popup asks which window opened it (ts-connect-ready), and this page
 * answers with the request's ID (ts-connect-hello). The browser stamps that
 * answer with this page's origin, and connect-middleware only hands out
 * credentials when that origin is one of our hosted apps or one of the
 * account's eTrusted channels. The Control Center then posts the credentials
 * to exactly this origin (ts-connect-credentials) and closes. If the merchant
 * cancels, or the request isn't allowed, it says so (ts-connect-ended) instead.
 * The rest is the existing login: signIn() fetches the token and the base
 * layer stores the credentials through SAVE_CREDENTIALS.
 *
 * Every message carries the request's ID, and each side only accepts messages
 * from the other window, on the other's origin, with that ID. There is no
 * redirect fallback: without a popup there is no origin to check, so a
 * blocked popup asks the merchant to allow pop-ups or enter the credentials.
 *
 * The request and message names are the contract in that repo's
 * src/contracts/connect.ts.
 */

const CC_CONNECT_URL = process.env.VITE_CC_CONNECT_URL

const POPUP_NAME = 'ts-connect'
const POPUP_FEATURES = 'popup,width=760,height=880'
const POPUP_CLOSED_POLL_MS = 500
const MESSAGES = {
  ready: 'ts-connect-ready',
  hello: 'ts-connect-hello',
  credentials: 'ts-connect-credentials',
  ended: 'ts-connect-ended',
}

export type ConnectFailure =
  | 'popup_blocked'
  | 'closed'
  | 'access_denied'
  | 'not_allowed'
  | 'failed'
  | 'cancelled'

export class ConnectError extends Error {
  readonly reason: ConnectFailure

  constructor(reason: ConnectFailure) {
    super(`Connect with Trusted Shops failed: ${reason}`)
    this.reason = reason
  }
}

export const connectFailureOf = (error: unknown): ConnectFailure =>
  error instanceof ConnectError ? error.reason : 'failed'

interface SystemInfo {
  nameOfSystem: string
  versionNumberOfSystem?: string
}

// Shop systems that connect with the client ID and secret only. Lightspeed's
// app runs on its own domain (app.viewsion.net), which is neither one of our
// hosted apps nor the merchant's shop, so connect-middleware would refuse it.
const MANUAL_ONLY_SYSTEMS = ['lightspeed']
const normalizeSystem = (name: string): string => name.toLowerCase().replace(/[^a-z0-9]/g, '')

export const isManualOnlySystem = (nameOfSystem?: string): boolean => {
  const system = normalizeSystem(nameOfSystem ?? '')
  return MANUAL_ONLY_SYSTEMS.some(manualOnly => system.startsWith(manualOnly))
}

// Off unless the Control Center URL is configured and the shop system can
// connect this way. The request ID needs crypto.randomUUID, which browsers
// only offer on https pages and on localhost.
export const isConnectFlowAvailable = (nameOfSystem?: string): boolean =>
  Boolean(CC_CONNECT_URL) &&
  typeof window.crypto?.randomUUID === 'function' &&
  !isManualOnlySystem(nameOfSystem)

const controlCenterOrigin = (): string => new URL(CC_CONNECT_URL as string).origin

/**
 * The Control Center page that hands out credentials to copy into this plugin
 * by hand (mode=manual), or null where the connect flow is switched off.
 */
export const buildManualCredentialsUrl = (system: SystemInfo): Nullable<string> => {
  if (!CC_CONNECT_URL || !system.nameOfSystem) return null
  const url = new URL(CC_CONNECT_URL)
  url.searchParams.set('mode', 'manual')
  url.searchParams.set('system', system.nameOfSystem)
  if (system.versionNumberOfSystem) {
    url.searchParams.set('system_version', system.versionNumberOfSystem)
  }
  return url.toString()
}

const buildConnectUrl = (requestId: string, system: SystemInfo): string => {
  const url = new URL(CC_CONNECT_URL as string)
  url.searchParams.set('mode', 'popup')
  url.searchParams.set('request_id', requestId)
  url.searchParams.set('system', system.nameOfSystem)
  if (system.versionNumberOfSystem) {
    url.searchParams.set('system_version', system.versionNumberOfSystem)
  }
  return url.toString()
}

const nonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0

const failureOfEnd = (reason: unknown): ConnectFailure => {
  if (reason === 'not_allowed') return 'not_allowed'
  if (reason === 'failed') return 'failed'
  return 'access_denied'
}

let abortActiveConnect: Nullable<() => void> = null
let activePopup: Nullable<Window> = null

// Closes the Control Center window and gives up on the pending connect.
export const cancelConnect = (): void => {
  abortActiveConnect?.()
}

// "Window not showing?": brings the Control Center window of the pending
// connect to the front. Opening by name reuses that window without reloading it.
export const focusConnectWindow = (): void => {
  if (!activePopup || activePopup.closed) return
  ;(window.open('', POPUP_NAME, POPUP_FEATURES) ?? activePopup).focus()
}

/**
 * Answers the popup's handshake and resolves with the credentials it posts.
 * Rejects when the merchant cancels, the request isn't allowed, or the popup
 * closes without credentials.
 */
const waitForCredentials = (popup: Window, requestId: string): Promise<IAuthRequest> =>
  new Promise((resolve, reject) => {
    const origin = controlCenterOrigin()
    let done = false

    // Only our popup, on the Control Center's origin, about this request.
    const onMessage = (event: MessageEvent): void => {
      if (event.origin !== origin || event.source !== popup) return
      const data = event.data as Nullable<Record<string, unknown>>
      if (data?.request_id !== requestId) return
      switch (data.type) {
        case MESSAGES.ready:
          popup.postMessage({ type: MESSAGES.hello, request_id: requestId }, origin)
          return
        case MESSAGES.credentials:
          if (nonEmptyString(data.clientId) && nonEmptyString(data.clientSecret)) {
            finish({ clientId: data.clientId, clientSecret: data.clientSecret })
          } else {
            finish(new ConnectError('failed'))
          }
          return
        case MESSAGES.ended:
          finish(new ConnectError(failureOfEnd(data.reason)))
      }
    }

    // The Control Center posts the credentials before it closes, so a closed
    // popup without them means the merchant didn't connect.
    const closedPoll = setInterval(() => {
      if (popup.closed) finish(new ConnectError('closed'))
    }, POPUP_CLOSED_POLL_MS)

    function finish(result: IAuthRequest | ConnectError): void {
      if (done) return
      done = true
      window.removeEventListener('message', onMessage)
      clearInterval(closedPoll)
      abortActiveConnect = null
      activePopup = null
      if (result instanceof ConnectError) reject(result)
      else resolve(result)
    }

    window.addEventListener('message', onMessage)
    activePopup = popup
    abortActiveConnect = () => {
      popup.close()
      finish(new ConnectError('cancelled'))
    }
  })

/**
 * Opens the Control Center, waits for the merchant to approve this shop and
 * returns its client credentials. Call it straight from the click handler:
 * the popup has to open before the first await, or the browser blocks it.
 */
export const connectWithControlCenter = async (system: SystemInfo): Promise<IAuthRequest> => {
  if (!isConnectFlowAvailable(system.nameOfSystem)) throw new ConnectError('failed')
  const requestId = window.crypto.randomUUID()
  const popup = window.open(buildConnectUrl(requestId, system), POPUP_NAME, POPUP_FEATURES)
  if (!popup) throw new ConnectError('popup_blocked')
  popup.focus()
  return waitForCredentials(popup, requestId)
}
