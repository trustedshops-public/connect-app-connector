import { h } from 'preact'
import { FC } from 'preact/compat'
import { useEffect, useState } from 'preact/hooks'
import Tooltip from '@/components/controls/tooltip'
import { EyeIcon, ChevronDownIconSolid } from '@/components/layouts/icons'
import { Option, Select } from '@/components/controls/dropdown'
import Tag from '@/components/controls/tag'
import WidgetExtension from './widgetExtension'
import { PreviewCustomerVoice } from './previewWidgets/previewCustomerVoice'
import {
  PreviewCarousel,
  PreviewMiniStars,
  PreviewReviewList,
  PreviewTrustedStars,
  PreviewTrustedCheckout,
} from './previewWidgets'
import { IWidgetsChildren } from '@/baseLayers/types'
import { DASHBOARD_KEYS } from '@/locales/types'
import { IWidgetApi, IWidgetLocation } from '@/store/widgets/types'
import useStore from '@/store/useStore'
import { CHECKOUT_CONFIRMATION_LOCATION_ID } from '@/store/widgets/widgtLocationConfig'

export enum Content {
  product_star = 'Product reviews',
  product_review_list = 'Product reviews',
  trusted_stars_service = 'Service reviews',
  review_carousel_service = 'Service reviews',
  testimonial_service = 'Service reviews',
  checkout_service = 'Trusted Checkout'
}

enum ContentTranslate {
  product_star = 'application_widgets_contentType_productReviews',
  product_review_list = 'application_widgets_contentType_productReviews',
  trusted_stars_service = 'application_widgets_contentType_serviceReviews',
  review_carousel_service = 'application_widgets_contentType_serviceReviews',
  testimonial_service = 'application_widgets_contentType_serviceReviews',
  checkout_service = 'application_widgets_contentType_trustedCheckout',
}

enum ApplicationType {
  product_star = 'application_widgets_name_MiniStars',
  product_review_list = 'application_widgets_name_FullReviewList',
  trusted_stars_service = 'application_widgets_name_TrustedStars',
  review_carousel_service = 'application_widgets_name_ReviewCarousel',
  testimonial_service = 'application_widgets_name_CustomerVoice',
  checkout_service = 'application_widgets_name_TrustedCheckout',
}

const FULL_REVIEW_APPLICATION_TYPE = 'product_review_list'
export const PRODUCT_REVIEW_APPLICATION_TYPES = ['product_star', 'product_review_list']

const PREVIEW_BY_APPLICATION_TYPE = {
  product_star: <PreviewMiniStars />,
  product_review_list: <PreviewReviewList />,
  review_carousel_service: <PreviewCarousel />,
  trusted_stars_service: <PreviewTrustedStars />,
  testimonial_service: <PreviewCustomerVoice />,
  checkout_service: <PreviewTrustedCheckout />,
}

interface Props {
  widget: IWidgetsChildren & { isDeleted?: boolean }
  phrasesByKey: DASHBOARD_KEYS
  availableProducts: { id: string; name: string }[]
  widgetsFromAPI: IWidgetApi[]
  widgetsWithoutProductId: IWidgetsChildren[]
}

const WidgetRow: FC<Props> = ({
  widget,
  phrasesByKey,
  widgetsFromAPI,
  widgetsWithoutProductId,
  availableProducts,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [defaultAttributeName, setDefaultAttributeName] = useState('')
  const [statusIntegrated, setStatusIntegrated] = useState<boolean>(false)
  const [locationForThisWidget, setLocationForThisWidget] = useState<IWidgetLocation[]>([])

  const { updateWidgetLocation, updateWidgetAttribute } = useStore()
  const { widgetLocation } = useStore(state => state.widgetState)

  const isFullReviewWidget = FULL_REVIEW_APPLICATION_TYPE === widget.applicationType
  const isProductReviewsWidget = PRODUCT_REVIEW_APPLICATION_TYPES.includes(widget.applicationType)

  useEffect(() => {
    const defaultAttributeName = availableProducts.find(
      option => option.id === widget.attributes?.productIdentifier?.attributeName
    )?.name

    if (availableProducts.length === 1 && !defaultAttributeName && !!widget.widgetLocation?.id) {
      updateWidgetAttribute(widget.widgetId, availableProducts[0].id)
      isProductReviewsWidget && setIsOpen(true)

      return
    }
    setDefaultAttributeName(defaultAttributeName || '')
  }, [availableProducts, widget])

  useEffect(() => {
    if (!widget || !widgetsWithoutProductId.length) return

    if (
      widgetsWithoutProductId.findIndex(widgetWPID => widgetWPID.widgetId === widget.widgetId) >= 0
    ) {
      setIsOpen(true)
    }
  }, [widgetsWithoutProductId])

  useEffect(() => {
    if (!widget || !widgetLocation) return

    const isCheckoutConfirmation = (loc: IWidgetLocation) =>
      loc.id === CHECKOUT_CONFIRMATION_LOCATION_ID ? 1 : 0

    // Checkout confirmation goes first; the other positions keep the base layer's order.
    const location = widgetLocation
      .filter(
        loc =>
          !loc.availableForType || loc.availableForType?.includes(Content[widget.applicationType]),
      )
      .sort((a, b) => isCheckoutConfirmation(b) - isCheckoutConfirmation(a))

    setLocationForThisWidget(location)
  }, [widgetLocation, widget])

  useEffect(() => {
    if (!widget || !widgetsFromAPI) return
    const isDeleted = widgetsFromAPI.some(item => item.id === widget.widgetId)


    setStatusIntegrated(
      !!(
        widget.widgetLocation &&
        widget.widgetLocation.id &&
        isDeleted &&
        (isProductReviewsWidget ? !!defaultAttributeName : true)
      )
    )
  }, [widget, widgetsFromAPI, defaultAttributeName])

  const handleLocation = (location: IWidgetLocation) => {
    if (availableProducts.length === 1) {
      updateWidgetAttribute(widget.widgetId, availableProducts[0].id)
    }

    isProductReviewsWidget && setIsOpen(true)
    updateWidgetLocation(widget.widgetId, { id: location.id, name: location.name })
  }

  const getContentVariant = (): 'productReviews' | 'serviceReviews' | 'trustedCheckout' => {
    const content = Content[widget.applicationType]
    if (content === 'Trusted Checkout') return 'trustedCheckout'
    if (content === 'Product reviews') return 'productReviews'
    return 'serviceReviews'
  }

  return (
    <div
      data-testid="widget_row"
      className={`ts-border-b last:ts-border-b-0 ts-border-gray-100 ${
        isOpen && 'ts-bg-gray-50'
      }`}
    >
      {/* Desktop row */}
      <div className="ts-hidden sm:ts-flex ts-items-center ts-px-6 ts-py-4">
        <div className="ts-flex ts-items-center ts-gap-3 ts-text-left ts-w-th1">
          <Tooltip content={PREVIEW_BY_APPLICATION_TYPE[widget.applicationType]}>
            <div
              className="ts-flex ts-items-center ts-justify-center ts-flex-shrink-0 ts-cursor-pointer"
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                backgroundColor: '#F5F5F5',
              }}
            >
              <EyeIcon />
            </div>
          </Tooltip>

          <div>
            <p id={`widget_type_${widget.widgetId}`} className="ts-text-default" 
            style={{ fontSize: '14px', fontWeight: '500', color: '#101828' }}>
              {phrasesByKey[ApplicationType[widget.applicationType]]}
            </p>
            <p
              id={`widget_id_${widget.widgetId}`}
              data-testid="widget_id"
              className="ts-text-xs ts-text-secondary"
              style={{ fontSize: '11px', color: '#9CA3AF' }}
            >
              {widget.widgetId}
            </p>
          </div>
        </div>

        <div id={`widget_status_${widget.widgetId}`} className="ts-text-left ts-w-th2 ts-pr-2">
          {statusIntegrated ? (
            <Tag label={phrasesByKey.application_widgets_status_integrated} />
          ) : (
            <Tag isWarning={true} label={phrasesByKey.application_widgets_status_notIntegrated} />
          )}
        </div>

        <div
          id={`widget_content_${widget.widgetId}`}
          className="ts-text-left ts-w-th3 ts-pr-2"
        >
          <Tag
            label={phrasesByKey[ContentTranslate[widget.applicationType]]}
            variant={getContentVariant()}
          />
        </div>

        <div className="ts-text-left ts-w-th4 ">
          <Select
            testId={`widgetLocation_${widget.widgetId}`}
            id={`widgetLocation_${widget.widgetId}`}
            isError={
              !widget.widgetLocation ||
              !widget.widgetLocation.id ||
              !widgetLocation.some(prod => prod.id === widget.widgetLocation?.id)
            }
            placeholder={phrasesByKey.global_placeholder_location}
            defaultValue={
              phrasesByKey[
                widgetLocation.find(loc => loc.id === widget.widgetLocation?.id)?.key as string
              ] || widget.widgetLocation?.name
            }
          >
            <Option
              testId={`widgetLocation_deselect`}
              id={`widgetLocation_deselect`}
              value={'deselect'}
              changeSelectedOption={() => {
                isProductReviewsWidget && setIsOpen(true)
                updateWidgetLocation(widget.widgetId, { id: '', name: '' })
              }}
            >
              <p className="ts-m-2 ts-text-error ts-text-sm">
                {phrasesByKey.global_placeholder_location}
              </p>
            </Option>
            {locationForThisWidget.map(option => (
              <Option
                testId={`widgetLocation_${option.id}`}
                id={`widgetLocation_${option.id}`}
                key={option.id}
                value={option.id}
                selected={option.id === widget.widgetLocation?.id}
                changeSelectedOption={() => {
                  handleLocation(option)
                }}
              >
                <p className="ts-m-2 ts-text-sm ts-text-default">
                  {phrasesByKey[option.key as string] || option.name}
                </p>
              </Option>
            ))}
          </Select>
        </div>

        {isProductReviewsWidget && (
          <div className="ts-flex ts-text-left ts-w-th5 ts-justify-end">
            <button
              id={`widget_expand_${widget.widgetId}`}
              onClick={() => setIsOpen(!isOpen)}
              className="ts-flex ts-items-center ts-justify-center ts-w-6 ts-h-6 ts-border ts-rounded-full ts-border-gray-200 ts-cursor-pointer ts-bg-white hover:ts-bg-gray-50"
            >
              <ChevronDownIconSolid
                customClass={`"ts-fill-current ts-h-5 ts-w-5 ts-transform ${
                  isOpen && 'ts--rotate-180'
                } ts-transition ts-duration-150 ts-ease-in-out"`}
              />
            </button>
          </div>
        )}
      </div>

      {/* Mobile card layout */}
      <div className="sm:ts-hidden ts-px-4 ts-py-4" style={{ borderBottom: '1px solid #F3F4F6' }}>
        <div className="ts-flex ts-items-center ts-gap-3 ts-mb-3">
          <Tooltip content={PREVIEW_BY_APPLICATION_TYPE[widget.applicationType]}>
            <div
              className="ts-flex ts-items-center ts-justify-center ts-flex-shrink-0 ts-cursor-pointer"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                backgroundColor: '#F5F5F5',
              }}
            >
              <EyeIcon />
            </div>
          </Tooltip>
          <div className="ts-flex-1 ts-min-w-0">
            <p className="ts-text-sm ts-font-bold ts-text-default ts-truncate">
              {phrasesByKey[ApplicationType[widget.applicationType]]}
            </p>
            <p
              className="ts-text-xs ts-text-secondary ts-truncate"
              style={{ fontSize: '11px', color: '#9CA3AF' }}
            >
              {widget.widgetId}
            </p>
          </div>
          {isProductReviewsWidget && (
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="ts-flex ts-items-center ts-justify-center ts-w-6 ts-h-6 ts-border ts-rounded-full ts-border-gray-200 ts-cursor-pointer ts-bg-white hover:ts-bg-gray-50 ts-flex-shrink-0"
            >
              <ChevronDownIconSolid
                customClass={`"ts-fill-current ts-h-5 ts-w-5 ts-transform ${
                  isOpen && 'ts--rotate-180'
                } ts-transition ts-duration-150 ts-ease-in-out"`}
              />
            </button>
          )}
        </div>
        <div className="ts-flex ts-flex-wrap ts-gap-2 ts-mb-3">
          <div>
            {statusIntegrated ? (
              <Tag label={phrasesByKey.application_widgets_status_integrated} />
            ) : (
              <Tag isWarning={true} label={phrasesByKey.application_widgets_status_notIntegrated} />
            )}
          </div>
          <div>
            <Tag
              label={phrasesByKey[ContentTranslate[widget.applicationType]]}
              variant={getContentVariant()}
            />
          </div>
        </div>
        <div>
          <p
            className="ts-font-bold ts-mb-1"
            style={{ fontSize: '11px', letterSpacing: '0.05em', textTransform: 'uppercase', color: '#6b7280' }}
          >
            {phrasesByKey.application_widgets_table_header_4}
          </p>
          <Select
            testId={`widgetLocation_mobile_${widget.widgetId}`}
            id={`widgetLocation_mobile_${widget.widgetId}`}
            isError={
              !widget.widgetLocation ||
              !widget.widgetLocation.id ||
              !widgetLocation.some(prod => prod.id === widget.widgetLocation?.id)
            }
            placeholder={phrasesByKey.global_placeholder_location}
            defaultValue={
              phrasesByKey[
                widgetLocation.find(loc => loc.id === widget.widgetLocation?.id)?.key as string
              ] || widget.widgetLocation?.name
            }
          >
            <Option
              testId={`widgetLocation_mobile_deselect`}
              id={`widgetLocation_mobile_deselect`}
              value={'deselect'}
              changeSelectedOption={() => {
                isProductReviewsWidget && setIsOpen(true)
                updateWidgetLocation(widget.widgetId, { id: '', name: '' })
              }}
            >
              <p className="ts-m-2 ts-text-error ts-text-sm">
                {phrasesByKey.global_placeholder_location}
              </p>
            </Option>
            {locationForThisWidget.map(option => (
              <Option
                testId={`widgetLocation_mobile_${option.id}`}
                id={`widgetLocation_mobile_${option.id}`}
                key={option.id}
                value={option.id}
                selected={option.id === widget.widgetLocation?.id}
                changeSelectedOption={() => {
                  handleLocation(option)
                }}
              >
                <p className="ts-m-2 ts-text-sm ts-text-default">
                  {phrasesByKey[option.key as string] || option.name}
                </p>
              </Option>
            ))}
          </Select>
        </div>
      </div>

      {isOpen && isProductReviewsWidget && (
        <div className="ts-flex ts-flex-col sm:ts-flex-row ts-justify-between ts-p-4 sm:ts-p-6">
          <div className="ts-w-60">
            <p className="ts-text-sm ts-font-bold ts-mb-3">
              {phrasesByKey.application_widgets_configuration}
            </p>

            <label className="ts-text-sm">{phrasesByKey.application_widgets_productID}</label>

            <Select
              testId={`productID_${widget.widgetId}`}
              id={`productID_${widget.widgetId}`}
              placeholder={phrasesByKey.global_placeholder_productid}
              defaultValue={defaultAttributeName}
              disabled={!availableProducts.length}
              isError={!defaultAttributeName}
            >
              {availableProducts.map(option => (
                <Option
                  testId={`productID_${option.id}`}
                  id={`productID_${option.id}`}
                  key={option.id}
                  value={option.id}
                  selected={option.name === defaultAttributeName}
                  changeSelectedOption={() => updateWidgetAttribute(widget.widgetId, option.id)}
                >
                  <p className="ts-m-2 ts-text-sm ts-text-default">{option.name}</p>
                </Option>
              ))}
            </Select>
          </div>

          {isFullReviewWidget && <WidgetExtension widget={widget} phrasesByKey={phrasesByKey} />}
        </div>
      )}
    </div>
  )
}

export default WidgetRow
