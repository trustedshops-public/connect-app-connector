import { GetState, SetState } from 'zustand'
import authenticationService from '@/authentication'
import { IAuthorizeResult } from '@/authentication/type'
import {
  cancelConnect,
  connectFailureOf,
  connectWithControlCenter as openControlCenterConnect,
} from '@/authentication/connectFlow'
import { dispatchAction, EVENTS } from '@/eventsLib'
import { getSecondsNow } from '@/helpers'
import { AppStore } from '../useStore'
import { ConnectNotice, IAuthRequest, IAuthState, IAuthStore } from './types'

const initialState: IAuthState = {
  user: null as Nullable<IAuthorizeResult>,
  isAuthLoading: true,
  isAuthFailed: false,
  isAuthenticated: false,
  isAuthError: false,
  isRelogin: false,
  isConnecting: false,
  isConnectFinishing: false,
  isConnectSavePending: false,
  connectError: null,
  connectNotice: null,
}

// The base layer's answer when a hosted app refuses to store one-click
// credentials because its shop isn't one of the account's eTrusted channels.
// To be agreed with the hosted apps; any other failed save counts as failed.
const SAVE_REJECTED_NOT_ALLOWED = 'shop_not_allowed'

// The token endpoint answers a deleted or unknown client with 400 or 401.
const isRejectedClient = (status: Nullable<number>): boolean => status === 400 || status === 401

export const authStore = (set: SetState<AppStore>, get: GetState<AppStore>): IAuthStore => ({
  auth: initialState,
  setIsAuthLoading: (value: boolean) => {
    set(store => ({
      auth: {
        ...store.auth,
        isAuthLoading: value,
      },
    }))
  },
  reLogin: async () => {
    if (get().auth.isRelogin) return
    set(store => ({
      auth: {
        ...store.auth,
        isAuthenticated: false,
        isAuthLoading: true,
        isAuthFailed: false,
        user: null,
        isRelogin: true,
      },
    }))
    dispatchAction({ action: EVENTS.GET_CREDENTIALS_PROVIDED, payload: null })
  },
  setUser: async () => {
    const user = get().auth.user
    if (user && user.access_token) {
      set(store => ({
        auth: {
          ...store.auth,
          user,
          isAuthenticated: true,
          isAuthLoading: false,
        },
      }))
      if (user.expiration_time < getSecondsNow()) {
        dispatchAction({ action: EVENTS.GET_CREDENTIALS_PROVIDED, payload: null })
      }
    } else {
      dispatchAction({ action: EVENTS.GET_CREDENTIALS_PROVIDED, payload: null })
      set(store => ({ auth: { ...store.auth, isAuthenticated: false } }))
    }
  },
  signIn: async (request: IAuthRequest) => {
    const trimmedRequestCredentials = {
      clientId: request?.clientId.replace(/\s+/g, ''),
      clientSecret: request?.clientSecret.replace(/\s+/g, ''),
    }
    const infoOfSystem = get().infoState.infoOfSystem
    set(store => ({ auth: { ...store.auth, isAuthLoading: true } }))
    const response = await authenticationService.login(trimmedRequestCredentials, infoOfSystem)
    if (!response) {
      set(store => ({
        auth: { ...store.auth, isAuthFailed: true, isAuthLoading: false },
      }))
      return
    }
    dispatchAction({ action: EVENTS.SAVE_CREDENTIALS, payload: trimmedRequestCredentials })
    const expiration_time = getSecondsNow() + response.expires_in - 300
    const result: IAuthorizeResult = { ...response, expiration_time }

    set(store => ({
      auth: {
        ...store.auth,
        user: result,
        isAuthenticated: true,
        isAuthLoading: false,
      },
    }))
  },
  connectWithControlCenter: async () => {
    const infoOfSystem = get().infoState.infoOfSystem
    const { nameOfSystem, versionNumberOfSystem } = infoOfSystem
    // Opens the Control Center popup synchronously, inside the click that
    // called this action; the browser blocks popups opened after an await.
    const connecting = openControlCenterConnect({ nameOfSystem, versionNumberOfSystem })
    set(store => ({
      auth: {
        ...store.auth,
        isConnecting: true,
        isConnectSavePending: false,
        connectError: null,
        connectNotice: null,
        isAuthFailed: false,
      },
    }))
    try {
      const credentials = await connecting
      // Until the base layer confirms the save (onCredentialsSaveResult), a
      // hosted app may still refuse the credentials.
      set(store => ({
        auth: {
          ...store.auth,
          isConnecting: false,
          isConnectFinishing: true,
          isConnectSavePending: true,
        },
      }))
      await get().signIn(credentials)
      set(store => ({
        auth: {
          ...store.auth,
          isConnectFinishing: false,
          isConnectSavePending: store.auth.isAuthenticated && store.auth.isConnectSavePending,
          connectError: store.auth.isAuthenticated ? null : store.auth.connectError ?? 'failed',
        },
      }))
    } catch (error) {
      const reason = connectFailureOf(error)
      set(store => ({
        auth: {
          ...store.auth,
          isConnecting: false,
          isConnectFinishing: false,
          connectError: reason === 'cancelled' ? null : reason,
        },
      }))
    }
  },
  cancelConnectWithControlCenter: () => {
    cancelConnect()
  },
  // The base layer's NOTIFICATION for SAVE_CREDENTIALS. After a one-click
  // connect, a failed save means the shop doesn't keep the credentials (a
  // hosted app refuses them for a shop that isn't one of the account's
  // channels), so the connector must not stay signed in with them. Handled on
  // the next tick, so that a base layer answering synchronously can't be
  // overtaken by signIn() finishing its sign-in.
  onCredentialsSaveResult: (status: string, message?: string) => {
    setTimeout(() => {
      if (!get().auth.isConnectSavePending) return
      set(store => ({ auth: { ...store.auth, isConnectSavePending: false } }))
      if (status !== 'error') return
      get().logout()
      set(store => ({
        auth: {
          ...store.auth,
          isConnectFinishing: false,
          connectError: message === SAVE_REJECTED_NOT_ALLOWED ? 'not_allowed' : 'failed',
        },
      }))
    }, 0)
  },
  refresh: async (request: IAuthRequest) => {
    const infoOfSystem = get().infoState.infoOfSystem
    const trimmedRequestCredentials = {
      clientId: request?.clientId.replace(/\s+/g, ''),
      clientSecret: request?.clientSecret.replace(/\s+/g, ''),
    }
    try {
      const response = await authenticationService.login(trimmedRequestCredentials, infoOfSystem)
      if (!response) {
        const rejected = isRejectedClient(authenticationService.lastFailureStatus)
        set(store => ({
          auth: {
            ...store.auth,
            isAuthFailed: true,
            isAuthLoading: false,
            isRelogin: false,
            connectNotice: rejected ? 'credentialsRejected' : store.auth.connectNotice,
          },
        }))
        return
      }
      const expiration_time = getSecondsNow() + response.expires_in - 300
      const result: IAuthorizeResult = { ...response, expiration_time }

      set(store => ({
        auth: {
          ...store.auth,
          user: result,
          isAuthenticated: true,
          isAuthLoading: false,
        },
      }))
    } catch (error) {
      get().logout()
    }
  },
  logout: async (notice?: ConnectNotice) => {
    set(store => ({
      auth: {
        ...store.auth,
        isAuthenticated: false,
        isAuthLoading: false,
        isAuthFailed: false,
        isConnectSavePending: false,
        connectNotice: notice ?? store.auth.connectNotice,
        user: null,
      },
    }))

    get().clearChannelState()
    get().clearNotificationState()
    get().clearReviewInvitesState()
    get().clearTrustbadgeState()
    get().clearWidgetState()
  },
})
