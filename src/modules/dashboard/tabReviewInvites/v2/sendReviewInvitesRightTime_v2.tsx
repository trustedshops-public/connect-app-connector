import { h } from 'preact'
import { FC, useEffect, useState, useRef } from 'preact/compat'

import TextWithLink from '@/components/layouts/textWithLink'
import { InfoCircleOutlinedIcon } from '@/components/layouts/icons/InfoCircleOutlinedIcon'
import { WarningTriangleIcon } from '@/components/layouts/icons'
import { Option, Select } from '@/components/controls/dropdown'
import StyledButton from '@/components/controls/styledButton'
import useStore from '@/store/useStore'
import {
  selectAllState,
  selectorAuth,
  selectorInfoOfSystem,
  selectorReviewInvites,
} from '@/store/selector'
import { CHECKOUT_TYPE } from '@/store/reviewInvites/reviewInvitesSendActions'
import { DASHBOARD_KEYS } from '@/locales/types'
import { isEqual } from '@/utils'

import { IMappedChannel } from '@/baseLayers/types'
import { handleEtrustedConfiguration } from '@/utils/configurationDataHandler'
import { putEtrustedConfiguration } from '@/api/api'

// app.etrusted TLD per environment: koeln (integration), site (qa), com (production)
const CONTROL_CENTER_STAGE = import.meta.env.VITE_CONTROL_CENTER_STAGE || 'site'
const CONTROL_CENTER_OPTIMISE_URL = `https://app.etrusted.${CONTROL_CENTER_STAGE}/settings/channel-management/optimise-review-collection/service`

interface Props {
  phrasesByKey: DASHBOARD_KEYS
  saveChanges: () => void
  selectedShopChannels: IMappedChannel
}

const SendReviewInvitesRightTime: FC<Props> = ({
  phrasesByKey,
  saveChanges,
  selectedShopChannels,
}) => {
  const { availableOrderStatusesAction, selectedReviews, initialSelectedReviews } =
    useStore(selectorReviewInvites)
  const { setSelectedReviews } = useStore()
  const servicelabelRef = useRef<HTMLLabelElement>(null)
  const productlabelRef = useRef<HTMLLabelElement>(null)
  const [isButtonDisabled, setIsButtonDisabled] = useState(true)
  const { infoOfSystem } = useStore(selectorInfoOfSystem)
  const allState = useStore(selectAllState)
  const { user } = useStore(selectorAuth)

  useEffect(() => {
    setIsButtonDisabled(isEqual(selectedReviews, initialSelectedReviews))
  }, [selectedReviews, initialSelectedReviews])

  const isSelectedReviewCheckout =
    (selectedReviews && selectedReviews?.product?.name !== CHECKOUT_TYPE) ||
    selectedReviews?.service?.name !== CHECKOUT_TYPE

  const serviceId = selectedReviews?.service?.ID?.toString()
  const productId = selectedReviews?.product?.ID?.toString()

  // A status can be picked for one review type only if it is checkout, already the other
  // type's status, or the other type is on checkout.
  const isStatusLocked = (statusId?: string, otherSelectedId?: string) =>
    statusId !== otherSelectedId && statusId !== CHECKOUT_TYPE && otherSelectedId !== CHECKOUT_TYPE

  // Selectable statuses first, locked ones after; the sort is stable, so checkout stays on top.
  const sortSelectableFirst = (otherSelectedId?: string) =>
    [...availableOrderStatusesAction].sort(
      (a, b) =>
        Number(isStatusLocked(a?.ID?.toString(), otherSelectedId)) -
        Number(isStatusLocked(b?.ID?.toString(), otherSelectedId)),
    )

  function capitalizeFirstLetter(str: string) {
    return str.charAt(0).toUpperCase() + str.slice(1)
  }

  const defaulServicetValue = capitalizeFirstLetter(
    availableOrderStatusesAction.find(i => i.ID === selectedReviews.service?.ID)?.name || '',
  )

  const defaulProductValue =
    availableOrderStatusesAction.find(i => i.ID === selectedReviews.product?.ID)?.name || ''

  useEffect(() => {
    const adjustLabelWidth = () => {
      if (servicelabelRef.current && productlabelRef.current) {
        const label1Width = servicelabelRef.current.offsetWidth
        const label2Width = productlabelRef.current.offsetWidth

        const biggerWidth = Math.max(label1Width, label2Width)

        servicelabelRef.current.style.width = `${biggerWidth}px`
        productlabelRef.current.style.width = `${biggerWidth}px`
      }
    }
    adjustLabelWidth()
  }, [])

  return (
    <div className="ts-bg-white ts-rounded-[14px] ts-shadow-md ts-p-6">
      <h3 className="ts-text-default ts-font-bold ts-mb-2" style={{ fontSize: '15px' }}>
        {phrasesByKey.application_invites_v3_rightTime_title}
      </h3>
      <p className="ts-text-sm ts-font-normal ts-mb-6" style={{ color: '#6b7280' }}>
        {phrasesByKey.application_invites_v3_rightTime_description}
      </p>

      <div className="ts-w-full ts-mb-6" style={{ height: '1px', backgroundColor: '#E5E7EB' }} />

      {/* Service reviews */}
      <div className="ts-mb-5">
        <label
          ref={servicelabelRef}
          className="ts-text-default ts-font-bold ts-text-sm ts-mb-2 ts-block"
        >
          {phrasesByKey.application_invites_v3_rightTime_serviceReviews}
        </label>
        <Select
          testId={'channelSelection'}
          id={'channelSelection'}
          placeholder={phrasesByKey.application_invites_v3_rightTime_placeholder}
          defaultValue={
            defaulServicetValue.charAt(0).toUpperCase() + defaulServicetValue.slice(1)
          }
          className="ts-w-[300px] ts-capitalize"
          disabled={!selectedShopChannels.eTrustedChannelRef}
        >
          {sortSelectableFirst(productId).map(item => (
            <Option
              testId={`channel`}
              id={`channel`}
              key={item?.ID}
              value={'ID'}
              selected={item?.ID?.toString() === serviceId}
              disabled={isStatusLocked(item?.ID?.toString(), productId)}
              changeSelectedOption={() => {
                setSelectedReviews({ service: item })
              }}
            >
              <p className="ts-m-2 ts-text-default ts-font-normal ts-text-sm ts-capitalize">
                {item.name}
              </p>
            </Option>
          ))}
        </Select>
      </div>

      {/* Product reviews */}
      {infoOfSystem.allowsSendReviewInvitesForProduct && (
        <div className="ts-mb-6">
          <label
            ref={productlabelRef}
            className="ts-text-default ts-font-bold ts-text-sm ts-mb-2 ts-block"
          >
            {phrasesByKey.application_invites_v3_rightTime_productReviews}
          </label>
          <div className="ts-flex ts-items-center ts-gap-4">
            <Select
              testId={'channelSelection'}
              id={'channelSelection'}
              placeholder="Choose an option"
              defaultValue={
                defaulProductValue.charAt(0).toUpperCase() + defaulProductValue.slice(1)
              }
              className="ts-w-[300px] ts-capitalize"
              disabled={!selectedShopChannels.eTrustedChannelRef}
            >
              {sortSelectableFirst(serviceId).map(item => (
                <Option
                  testId={`channel`}
                  id={`channel`}
                  key={item.ID}
                  selected={item?.ID?.toString() === productId}
                  value={'ID'}
                  disabled={isStatusLocked(item?.ID?.toString(), serviceId)}
                  changeSelectedOption={() => setSelectedReviews({ product: item })}
                >
                  <p className="ts-m-2 ts-text-default ts-font-normal ts-text-sm ts-capitalize">
                    {item.name}
                  </p>
                </Option>
              ))}
            </Select>
            <p className="ts-text-sm ts-font-normal" style={{ color: '#6b7280' }}>
                <TextWithLink
                id={'productUpgrade'}
                url={phrasesByKey.application_invites_v3_rightTime_productUpgrade_url}
                text={phrasesByKey.application_invites_v3_rightTime_productUpgrade_text}
                textStyle="ts-text-sm"
                linkStyle='!ts-text-[#024DF0] ts-cursor-pointer'
              />
            </p>
          </div>
        </div>
      )}

      {/* Warning box for non-checkout touchpoints */}
      {isSelectedReviewCheckout && (
        <div
          className="ts-flex ts-items-start ts-gap-3 ts-p-4 ts-mb-6"
          style={{
            backgroundColor: '#FFFBEB',
            border: '1px solid #FDE68A',
            borderRadius: '10px',
          }}
        >
          <div
            className="ts-flex-shrink-0 ts-flex ts-items-center ts-justify-center ts-rounded-full"
            style={{ width: '20px', height: '20px' }}
          >
            <WarningTriangleIcon customClass="ts-w-5 ts-h-5 ts-text-amber-500" />
          </div>
          <div style={{ color: '#92400E' }}>
            <TextWithLink
              id={'orderstatus_warning_text'}
              url={[
                phrasesByKey.application_invites_sendbyos_orderstatus_warning_url_1,
                phrasesByKey.application_invites_sendbyos_orderstatus_warning_url_2,
              ]}
              text={phrasesByKey.application_invites_sendbyos_orderstatus_warning_text}
              textStyle="ts-text-sm ts-italic"
              linkStyle='!ts-text-[#024DF0] ts-cursor-pointer'
            />
          </div>
        </div>
      )}

      {/* Info box */}
      <div
        className="ts-flex ts-items-center ts-gap-3 ts-p-4 ts-mb-6"
        style={{
          backgroundColor: '#EFF6FF',
          border: '1px solid #DBEAFE',
          borderRadius: '10px',
        }}
      >
        <InfoCircleOutlinedIcon size={20} customClass="ts-flex-shrink-0 ts-text-blue-500" />
        <div>
          <TextWithLink
            id={'Control Centre'}
            url={[CONTROL_CENTER_OPTIMISE_URL]}
            text={phrasesByKey.application_invites_v3_rightTime_help_text}
            textStyle="ts-text-sm"
            linkStyle='!ts-text-[#024DF0] ts-cursor-pointer'
          />
        </div>
      </div>

      {/* Save button */}
      <div className="ts-flex ts-justify-end">
        <StyledButton
          id="saveReviewInvites"
          variant="primary"
          disabled={isButtonDisabled}
          onClick={() => {
            saveChanges()
            handleEtrustedConfiguration(
              user?.access_token,
              allState,
              'invites',
              putEtrustedConfiguration,
            )
          }}
        >
          {phrasesByKey.global_button_save}
        </StyledButton>
      </div>
    </div>
  )
}

export default SendReviewInvitesRightTime
