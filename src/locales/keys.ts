import {
  AUTH_KEYS,
  CHANNEL_KEYS,
  DASHBOARD_KEYS,
  GLOBAL_KEYS,
  INVITES_KEYS,
  OVERVIEW_KEYS,
  ITRUSTBADGE_KEYS,
  IWIDGETS_KEYS,
  ROUTES_KEYS,
  SETTINGS_KEYS,
  SHOPIFY_GLOBAL_KEYS,
  ITRSTD_LOGIN_KEYS,
} from './types'

export const PHRASES_GLOBAL_KEYS: GLOBAL_KEYS = {
  global_copyright_text: 'global.copyright.text',
  global_copyright_url_1: 'global.copyright.url_1',
  global_help_title: 'global.help.title',
  global_help_text: 'global.help.text',
  global_help_link_text: 'global.help.link.text',
  global_help_link_url_1: 'global.help.link.url_1',
  global_help_link_shopify: 'global.help.link.shopify',
  global_help_link_shopware5: 'global.help.link.shopware5',
  global_help_link_shopware6: 'global.help.link.shopware6',
  global_button_submit: 'global.button.submit',
  global_button_cancel: 'global.button.cancel',
  global_button_save: 'global.button.save',
  global_slider_active: 'global.slider.active',
  global_slider_inactive: 'global.slider.inactive',
  global_notification_error_save: 'global.notification.error.save',
  global_notification_error_exportTimeout: 'global.notification.error.exportTimeout',
  global_notification_error_productIdUnselected: 'global.notification.error.productIdUnselected',
  global_notification_success_save: 'global.notification.success.save',
  global_notification_cacheclear_save: 'global.notification.cacheclear.save',
  global_placeholder_channel: 'global.placeholder.channel',
  global_placeholder_location: 'global.placeholder.location',
  global_placeholder_productid: 'global.placeholder.productid',
  global_jointcontrollership_text: 'global.jointcontrollership.text',
  global_jointcontrollership_url_1: 'global.jointcontrollership.url_1',
}

export const PHRASES_SHOPIFY_GLOBAL_KEYS: SHOPIFY_GLOBAL_KEYS = {
  shopify_global_help_link_url_1: 'shopify.global.help.link.url_1',
  shopify_app_embed_banner_title: 'shopify.app_embed_banner.title',
  shopify_app_embed_banner_text: 'shopify.app_embed_banner.text',
  shopify_app_embed_banner_button: 'shopify.app_embed_banner.button',
  shopify_app_embed_active_banner_title: 'shopify.app_embed_banner.active.title',
  shopify_app_embed_active_banner_text: 'shopify.app_embed_banner.active.text',
  shopify_app_embed_active_banner_link_text: 'shopify.app_embed_banner.active.link_text',
  shopify_app_embed_active_banner_link_url: 'shopify.app_embed_banner.active.link_url',
}

export const PHRASES_AUTH_KEYS: AUTH_KEYS = {
  authentication_salesLink_text: 'authentication.salesLink.text',
  authentication_salesLink_url_1: 'authentication.salesLink.url_1',
  authentication_title: 'authentication.title',
  authentication_credentials_help_title: 'authentication.credentials.help.title',
  authentication_credentials_help_text: 'authentication.credentials.help.text',
  authentication_credentials_help_button_text: 'authentication.credentials.help.button.text',
  authentication_credentials_help_button_url: 'authentication.credentials.help.button.url',
  authentication_credentials_connect_title: 'authentication.credentials.connect.title',
  authentication_client: 'authentication.client',
  authentication_secret: 'authentication.secret',
  authentication_error: 'authentication.error',
  authentication_button_submit: 'authentication.button.submit',
  authentication_supporthelp_text: 'authentication.supporthelp.text',
  authentication_supporthelp_url_1: 'authentication.supporthelp.url_1',
  authentication_integration_guide_text: 'authentication.integrationGuide.text',
  authentication_integration_guide_url: 'authentication.integrationGuide.url',
  authentication_connect_text: 'authentication.connect.text',
  authentication_connect_button: 'authentication.connect.button',
  authentication_connect_waiting: 'authentication.connect.waiting',
  authentication_connect_waiting_hint: 'authentication.connect.waitingHint',
  authentication_connect_window_not_showing: 'authentication.connect.windowNotShowing',
  authentication_connect_open_window: 'authentication.connect.openWindow',
  authentication_connect_manual: 'authentication.connect.manual',
  authentication_connect_retry: 'authentication.connect.retry',
  authentication_connect_finishing_title: 'authentication.connect.finishing.title',
  authentication_connect_finishing_text: 'authentication.connect.finishing.text',
  authentication_connect_popup_blocked_title: 'authentication.connect.popupBlocked.title',
  authentication_connect_popup_blocked_text: 'authentication.connect.popupBlocked.text',
  authentication_connect_popup_blocked_hint: 'authentication.connect.popupBlocked.hint',
  authentication_connect_closed_title: 'authentication.connect.closed.title',
  authentication_connect_closed_text: 'authentication.connect.closed.text',
  authentication_connect_closed_hint: 'authentication.connect.closed.hint',
  authentication_connect_access_denied_title: 'authentication.connect.accessDenied.title',
  authentication_connect_access_denied_text: 'authentication.connect.accessDenied.text',
  authentication_connect_failed_title: 'authentication.connect.failed.title',
  authentication_connect_failed_text: 'authentication.connect.failed.text',
  authentication_connect_not_allowed_title: 'authentication.connect.notAllowed.title',
  authentication_connect_not_allowed_text: 'authentication.connect.notAllowed.text',
  authentication_connect_credentials_rejected_title:
    'authentication.connect.credentialsRejected.title',
  authentication_connect_credentials_rejected_text:
    'authentication.connect.credentialsRejected.text',
  authentication_connect_disconnected_title: 'authentication.connect.disconnected.title',
  authentication_connect_disconnected_text: 'authentication.connect.disconnected.text',
  authentication_manual_title: 'authentication.manual.title',
  authentication_manual_text: 'authentication.manual.text',
  authentication_manual_get_credentials: 'authentication.manual.getCredentials',
  authentication_manual_client_placeholder: 'authentication.manual.clientIdPlaceholder',
  authentication_manual_secret_placeholder: 'authentication.manual.secretPlaceholder',
  authentication_manual_back: 'authentication.manual.back',
  authentication_manual_connecting: 'authentication.manual.connecting',
  authentication_manual_empty_error: 'authentication.manual.emptyError',
  ...PHRASES_GLOBAL_KEYS,
  ...PHRASES_SHOPIFY_GLOBAL_KEYS,
}

const PHRASES_OVERVIEW_KEYS: OVERVIEW_KEYS = {
  overview_help_text: 'application.overview.help.text',
  overview_help_url: 'application.overview.help.url',
  overview_trstd_login_title: 'application.overview.trstd_login.title',
  overview_trstd_login_description: 'application.overview.trstd_login.description',
  overview_trstd_login_status_enabled: 'application.overview.trstd_login.status.enabled',
  overview_trstd_login_status_inactive: 'application.overview.trstd_login.status.inactive',
  overview_trstd_login_button_configure: 'application.overview.trstd_login.button.configure',
  overview_trustbadge_title: 'application.overview.trustbadge.title',
  overview_trustbadge_description: 'application.overview.trustbadge.description',
  overview_trustbadge_status_enabled: 'application.overview.trustbadge.status.enabled',
  overview_trustbadge_status_inactive: 'application.overview.trustbadge.status.inactive',
  overview_trustbadge_button_configure: 'application.overview.trustbadge.button.configure',
  overview_widgets_title: 'application.overview.widgets.title',
  overview_widgets_description: 'application.overview.widgets.description',
  overview_widgets_status_enabled: 'application.overview.widgets.status.enabled',
  overview_widgets_status_inactive: 'application.overview.widgets.status.inactive',
  overview_widgets_button_manage: 'application.overview.widgets.button.manage',
  overview_invites_title: 'application.overview.invites.title',
  overview_invites_description: 'application.overview.invites.description',
  overview_invites_status_enabled: 'application.overview.invites.status.enabled',
  overview_invites_status_inactive: 'application.overview.invites.status.inactive',
  overview_invites_button_manage: 'application.overview.invites.button.manage',
  activation_modal_title: 'application.activation_modal.title',
  activation_modal_description: 'application.activation_modal.description',
  activation_modal_button_customize: 'application.activation_modal.button.customize',
  activation_modal_button_goLive: 'application.activation_modal.button.goLive',
  activation_modal_jsonLd_title: 'application.activation_modal.jsonLd.title',
  activation_modal_jsonLd_description: 'application.activation_modal.jsonLd.description',
  activation_modal_jsonLd_hint: 'application.activation_modal.jsonLd.hint',
}

const PHRASES_TRSTD_LOGIN_KEYS: ITRSTD_LOGIN_KEYS = {
  application_trstd_login_header_title: 'application.trstd_login.header.title',
  application_trstd_login_header_description: 'application.trstd_login.header.description',
  application_trstd_login_toggle_label: 'application.trstd_login.toggle.label',
  application_trstd_login_automatic_placement_title:
    'application.trstd_login.automatic_placement.title',
  application_trstd_login_automatic_placement_description:
    'application.trstd_login.automatic_placement.description',
  application_trstd_login_automatic_placement_mobile:
    'application.trstd_login.automatic_placement.mobile',
  application_trstd_login_automatic_placement_desktop:
    'application.trstd_login.automatic_placement.desktop',
  application_trstd_login_action_required: 'application.trstd_login.action_required',
  application_trstd_login_action_required_shoper: 'application.trstd_login.action_required_shoper',
  application_trstd_login_classic_theme_woocommerce:
    'application.trstd_login.classic_theme_woocommerce',
  application_trstd_login_about_title: 'application.trstd_login.about.title',
  application_trstd_login_about_description: 'application.trstd_login.about.description',
  application_trstd_login_about_learnMore: 'application.trstd_login.about.learnMore',
  application_trstd_login_about_learnMore_url: 'application.trstd_login.about.learnMore_url',
  application_trstd_login_popup_title: 'application.trstd_login.popup.title',
  application_trstd_login_popup_text: 'application.trstd_login.popup.text',
  application_trstd_login_popup_submit: 'application.trstd_login.popup.submit',
  application_trstd_login_custom_placement_title: 'application.trstd_login.custom_placement.title',
  application_trstd_login_custom_placement_description: 'application.trstd_login.custom_placement.description',
  application_trstd_login_custom_placement_desktop_label: 'application.trstd_login.custom_placement.desktop.label',
  application_trstd_login_custom_placement_desktop_placeholder: 'application.trstd_login.custom_placement.desktop.placeholder',
  application_trstd_login_custom_placement_mobile_label: 'application.trstd_login.custom_placement.mobile.label',
  application_trstd_login_custom_placement_mobile_placeholder: 'application.trstd_login.custom_placement.mobile.placeholder',
  application_trstd_login_custom_placement_position_label: 'application.trstd_login.custom_placement.position.label',
  application_trstd_login_custom_placement_position_before: 'application.trstd_login.custom_placement.position.before',
  application_trstd_login_custom_placement_position_after: 'application.trstd_login.custom_placement.position.after',
  application_trstd_login_custom_placement_save: 'application.trstd_login.custom_placement.save',
}
const PHRASES_TRUSTBADGE_KEYS: ITRUSTBADGE_KEYS = {
  application_trustbadge_integrationmode: 'application.trustbadge.integrationmode',
  application_trustbadge_radioButton_standard: 'application.trustbadge.radioButton.standard',
  application_trustbadge_radioButton_expert: 'application.trustbadge.radioButton.expert',
  application_trustbadge_titel: 'application.trustbadge.titel',
  application_trustbadge_subtitel: 'application.trustbadge.subtitel',
  application_trustbadge_description: 'application.trustbadge.description',
  application_trustbadge_placement_desktop: 'application.trustbadge.placement.desktop',
  application_trustbadge_placement_inputDescription:
    'application.trustbadge.placement.inputDescription',
  application_trustbadge_placement_pixels: 'application.trustbadge.placement.pixels',
  application_trustbadge_placement_mobile: 'application.trustbadge.placement.mobile',
  application_trustbadge_placement_center: 'application.trustbadge.placement.center',
  application_trustbadge_placement_left: 'application.trustbadge.placement.left',
  application_trustbadge_placement_right: 'application.trustbadge.placement.right',
  application_trustbadge_expert_help_text: 'application.trustbadge.expert.help.text',
  application_trustbadge_expert_help_url_1: 'application.trustbadge.expert.help.url_1',
  application_trustbadge_popup_submit: 'application.trustbadge.popup.submit',
  application_trustbadge_popup_titel: 'application.trustbadge.popup.titel',
  application_trustbadge_popup_text: 'application.trustbadge.popup.text',
  application_trustbadge_displayToggle_label: 'application.trustbadge.displayToggle.label',
  application_trustbadge_automaticPlacement_title:
    'application.trustbadge.automaticPlacement.title',
  application_trustbadge_automaticPlacement_description:
    'application.trustbadge.automaticPlacement.description',
  application_trustbadge_preview_mobile: 'application.trustbadge.preview.mobile',
  application_trustbadge_preview_desktop: 'application.trustbadge.preview.desktop',
  application_trustbadge_integration_title: 'application.trustbadge.integration.title',
  application_trustbadge_integration_description: 'application.trustbadge.integration.description',
  application_trustbadge_radioButtonOptions_standard_value:
    'application.trustbadge.radioButtonOptions.standard.value',
  application_trustbadge_radioButtonOptions_standard_description:
    'application.trustbadge.radioButtonOptions.standard.description',
  application_trustbadge_radioButtonOptions_expert_value:
    'application.trustbadge.radioButtonOptions.expert.value',
  application_trustbadge_radioButtonOptions_expert_description:
    'application.trustbadge.radioButtonOptions.expert.description',
  application_trustbadge_placementSection_desktopLabel:
    'application.trustbadge.placementSection.desktopLabel',
  application_trustbadge_placementSection_mobileLabel:
    'application.trustbadge.placementSection.mobileLabel',
  application_trustbadge_placementSection_positionLabel:
    'application.trustbadge.placementSection.positionLabel',
  application_trustbadge_placementSection_verticalOffsetLabel:
    'application.trustbadge.placementSection.verticalOffsetLabel',
  application_trustbadge_placementSection_center: 'application.trustbadge.placementSection.center',
  application_trustbadge_placementSection_left: 'application.trustbadge.placementSection.left',
  application_trustbadge_placementSection_right: 'application.trustbadge.placementSection.right',
  application_trustbadge_about_title: 'application.trustbadge.about.title',
  application_trustbadge_about_description: 'application.trustbadge.about.description',
  application_trustbadge_about_learnMore: 'application.trustbadge.about.learnMore',
  application_trustbadge_about_learnMore_url: 'application.trustbadge.about.learnMore_url',
  application_trustbadge_structuredMarkup_title: 'application.trustbadge.structuredMarkup.title',
  application_trustbadge_structuredMarkup_description:
    'application.trustbadge.structuredMarkup.description',
  application_trustbadge_structuredMarkup_toggle_label:
    'application.trustbadge.structuredMarkup.toggle.label',
  application_trustbadge_structuredMarkup_newFeature:
    'application.trustbadge.structuredMarkup.newFeature',
  application_trustbadge_structuredMarkup_learnMore:
    'application.trustbadge.structuredMarkup.learnMore',
  application_trustbadge_structuredMarkup_learnMore_url:
    'application.trustbadge.structuredMarkup.learnMore_url',
  application_trustbadge_structuredMarkup_hint_title:
    'application.trustbadge.structuredMarkup.hint.title',
  application_trustbadge_structuredMarkup_hint_text:
    'application.trustbadge.structuredMarkup.hint.text',
}

export const PHRASES_WIDGETS_KEYS: IWIDGETS_KEYS = {
  application_widgets_title: 'application.widgets.title',
  application_widgets_description: 'application.widgets.description',
  application_widgets_table_title: 'application.widgets.table.title',
  application_widgets_table_header_1: 'application.widgets.table.header.1',
  application_widgets_table_header_2: 'application.widgets.table.header.2',
  application_widgets_table_header_3: 'application.widgets.table.header.3',
  application_widgets_table_header_4: 'application.widgets.table.header.4',
  application_widgets_noWidgets: 'application.widgets.noWidgets',
  application_widgets_create: 'application.widgets.create',
  application_widgets_reload: 'application.widgets.reload',
  application_widgets_configuration: 'application.widgets.configuration',
  application_widgets_productID: 'application.widgets.productID',
  application_widgets_status_integrated: 'application.widgets.status.integrated',
  application_widgets_status_notIntegrated: 'application.widgets.status.notIntegrated',
  application_widgets_extension_title: 'application.widgets.extension.title',
  application_widgets_extension_description: 'application.widgets.extension.description',
  application_widgets_popup_submit_url_1: 'application.widgets.popup.submit.url_1',
  application_widgets_popup_submit_text: 'application.widgets.popup.submit.text',
  application_widgets_popup_title: 'application.widgets.popup.title',
  application_widgets_popup_text: 'application.widgets.popup.text',
  application_widgets_position_homepage: 'application.widgets.position.homepage',
  application_widgets_position_productpage: 'application.widgets.position.productpage',
  application_widgets_position_leftRightMargin: 'application.widgets.position.leftRightMargin',
  application_widgets_position_productlistings: 'application.widgets.position.productlistings',
  application_widgets_position_header: 'application.widgets.position.header',
  application_widgets_position_footer: 'application.widgets.position.footer',
  application_widgets_position_custom: 'application.widgets.position.custom',
  application_widgets_position_checkout_confirmation:
    'application.widgets.position.checkoutConfirmation',
  application_widgets_position_productname: 'application.widgets.position.productname',
  application_widgets_position_productdescription:
    'application.widgets.position.productdescription',
  application_widgets_name_MiniStars: 'application.widgets.name.MiniStars',
  application_widgets_name_FullReviewList: 'application.widgets.name.FullReviewList',
  application_widgets_name_ReviewCarousel: 'application.widgets.name.ReviewCarousel',
  application_widgets_name_TrustedStars: 'application.widgets.name.TrustedStars',
  application_widgets_name_CustomerVoice: 'application.widgets.name.customervoice',
  application_widgets_name_TrustedCheckout: 'application.widgets.name.TrustedCheckout',
  application_widgets_contentType_productReviews: 'application.widgets.contentType.productReviews',
  application_widgets_contentType_serviceReviews: 'application.widgets.contentType.serviceReviews',
  application_widgets_contentType_trustedCheckout:
    'application.widgets.contentType.trustedCheckout',
  application_widgets_about_title: 'application.widgets.about.title',
  application_widgets_about_description: 'application.widgets.about.description',
  application_widgets_about_learnMore: 'application.widgets.about.learnMore',
  application_widgets_about_learnMore_url: 'application.widgets.about.learnMore_url',
}

export const PHRASES_INVITES_KEYS: INVITES_KEYS = {
  application_invites_product_title: 'application.invites.product.title',
  application_invites_product_description_url_1: 'application.invites.product.description.url_1',
  application_invites_product_description_text: 'application.invites.product.description.text',
  application_invites_product_help_text: 'application.invites.product.help.text',
  application_invites_product_help_url_1: 'application.invites.product.help.url_1',
  application_invites_send_title: 'application.invites.send.title',
  application_invites_send_description: 'application.invites.send.description',
  application_invites_send_descriptionIntro: 'application.invites.send.descriptionIntro',
  application_invites_send_radioButton_standard_text:
    'application.invites.send.radioButton.standard.text',
  application_invites_send_radioButton_standard_note_text:
    'application.invites.send.radioButton.standard.note.text',
  application_invites_send_radioButton_deliverydate_text:
    'application.invites.send.radioButton.deliverydate.text',
  application_invites_send_radioButton_deliverydate_note_text:
    'application.invites.send.radioButton.deliverydate.note.text',
  application_invites_send_radioButton_orderstatus_text:
    'application.invites.send.radioButton.orderstatus.text',
  application_invites_send_radioButton_orderstatus_note_text:
    'application.invites.send.radioButton.orderstatus.note.text',
  application_invites_send_radioButton_orderstatus_note_check_text:
    'application.invites.send.radioButton.orderstatus.note.check.text',
  application_invites_send_radioButton_orderstatus_warning_text:
    'application.invites.send.radioButton.orderstatus.warning.text',
  application_invites_send_radioButton_orderstatus_warning_url_1:
    'application.invites.send.radioButton.orderstatus.warning.url_1',
  application_invites_send_radioButton_orderstatus_warning_url_2:
    'application.invites.send.radioButton.orderstatus.warning.url_2',

  application_invites_send_radioButton_use_text: 'application.invites.send.radioButton.use.text',
  application_invites_send_radioButton_use_note_url_1:
    'application.invites.send.radioButton.use.note.url_1',
  application_invites_send_radioButton_use_note_text:
    'application.invites.send.radioButton.use.note.text',
  application_invites_send_radioButton_notUse_text:
    'application.invites.send.radioButton.notUse.text',
  application_invites_send_radioButton_notUse_note_url_1:
    'application.invites.send.radioButton.notUse.note.url_1',
  application_invites_send_radioButton_notUse_note_text:
    'application.invites.send.radioButton.notUse.note.text',
  application_invites_send_help_url_1: 'application.invites.send.help.url_1',
  application_invites_send_help_text: 'application.invites.send.help.text',
  application_invites_send_export_title: 'application.invites.send.export.title',
  application_invites_send_export_description: 'application.invites.send.export.description',
  application_invites_send_export_step_1_title: 'application.invites.send.export.step.1.title',
  application_invites_send_export_step_1_option: 'application.invites.send.export.step.1.option',
  application_invites_send_export_button: 'application.invites.send.export.button',
  application_invites_send_export_step_2_title: 'application.invites.send.export.step.2.title',
  application_invites_send_export_step_2_description_text:
    'application.invites.send.export.step.2.description.text',
  application_invites_send_export_step_2_description_url_1:
    'application.invites.send.export.step.2.description.url_1',
  application_invites_send_export_step_2_description_url_2:
    'application.invites.send.export.step.2.description.url_2',
  application_invites_send_export_help_url_1: 'application.invites.send.export.help.url_1',
  application_invites_send_export_help_text: 'application.invites.send.export.help.text',
  application_invites_sendbyos_title: 'application.invites.sendbyos.title',
  application_invites_sendbyos_description: 'application.invites.sendbyos.description',
  application_invites_sendbyos_information: 'application.invites.sendbyos.information',
  application_invites_sendbyos_type_serviceReviews:
    'application.invites.sendbyos.type.serviceReviews',
  application_invites_sendbyos_type_productReviews:
    'application.invites.sendbyos.type.productReviews',
  application_invites_sendbyos_upgradedescription_text:
    'application.invites.sendbyos.upgradedescription.text',
  application_invites_sendbyos_upgradedescription_url_1:
    'application.invites.sendbyos.upgradedescription.url_1',
  application_invites_sendbyos_orderstatus_warning_text:
    'application.invites.sendbyos.orderstatus.warning.text',
  application_invites_sendbyos_orderstatus_warning_url_1:
    'application.invites.sendbyos.orderstatus.warning.url_1',
  application_invites_sendbyos_orderstatus_warning_url_2:
    'application.invites.sendbyos.orderstatus.warning.url_2',
  application_invites_sendbyos_success_delay_text:
    'application.invites.sendbyos.success.delay.text',
  application_invites_sendbyos_success_delay_url_1:
    'application.invites.sendbyos.success.delay.url_1',
  application_invites_sendbyos_export_productdata:
    'application.invites.sendbyos.export.productdata',
  application_invites_v3_title: 'application.invites.v3.title',
  application_invites_v3_description: 'application.invites.v3.description',
  application_invites_v3_rightTime_title: 'application.invites.v3.rightTime.title',
  application_invites_v3_rightTime_description: 'application.invites.v3.rightTime.description',
  application_invites_v3_rightTime_serviceReviews:
    'application.invites.v3.rightTime.serviceReviews',
  application_invites_v3_rightTime_productReviews:
    'application.invites.v3.rightTime.productReviews',
  application_invites_v3_rightTime_placeholder: 'application.invites.v3.rightTime.placeholder',
  application_invites_v3_rightTime_productUpgrade_text:
    'application.invites.v3.rightTime.productUpgrade.text',
  application_invites_v3_rightTime_productUpgrade_url:
    'application.invites.v3.rightTime.productUpgrade.url',
  application_invites_v3_previousOrders_title: 'application.invites.v3.previousOrders.title',
  application_invites_v3_previousOrders_description:
    'application.invites.v3.previousOrders.description',
  application_invites_v3_previousOrders_step1_title:
    'application.invites.v3.previousOrders.step1.title',
  application_invites_v3_previousOrders_step1_exportLabel:
    'application.invites.v3.previousOrders.step1.exportLabel',
  application_invites_v3_previousOrders_step1_days:
    'application.invites.v3.previousOrders.step1.days',
  application_invites_v3_previousOrders_step2_title:
    'application.invites.v3.previousOrders.step2.title',
  application_invites_v3_previousOrders_step2_description:
    'application.invites.v3.previousOrders.step2.description',
  application_invites_v3_previousOrders_step2_buttonLabel:
    'application.invites.v3.previousOrders.step2.buttonLabel',
  application_invites_v3_previousOrders_step2_url:
    'application.invites.v3.previousOrders.step2.url',
  application_invites_v3_rightTime_help_text: 'application.invites.v3.rightTime.help.text',
  application_invites_v3_rightTime_help_url: 'application.invites.v3.rightTime.help.url',
}

export const PHRASES_SETTINGS_KEYS: SETTINGS_KEYS = {
  application_settings_title: 'application.settings.title',
  application_settings_description: 'application.settings.description',
  application_settings_channel_title: 'application.settings.channel.title',
  application_settings_channel_description: 'application.settings.channel.description',
  application_settings_channel_caution: 'application.settings.channel.caution',
  application_settings_disconnect_title: 'application.settings.disconnect.title',
  application_settings_disconnect_description: 'application.settings.disconnect.description',
  application_settings_disconnect_button: 'application.settings.disconnect.button',
  application_settings_disconnect_help_url_1: 'application.settings.disconnect.help.url_1',
  application_settings_disconnect_help_text: 'application.settings.disconnect.help.text',
  application_settings_disconnect_warning: 'application.settings.disconnect.warning',
  application_settings_popup_text: 'application.settings.popup.text',
  application_settings_popup_submit: 'application.settings.popup.submit',
  application_settings_popup_titel: 'application.settings.popup.titel',
  application_settings_popup_description: 'application.settings.popup.description',
  application_settings_popup_body: 'application.settings.popup.body',
  application_settings_channel_warning_title: 'application.settings.channel.warning.title',
  application_settings_channel_warning_description:
    'application.settings.channel.warning.description',
  application_settings_disconnect_warning_title: 'application.settings.disconnect.warningTitle',
  application_settings_help_title: 'application.settings.help.title',
  application_settings_help_text: 'application.settings.help.text',
  application_settings_help_url: 'application.settings.help.url',
}

const PHRASES_CHANNEL_KEYS: CHANNEL_KEYS = {
  channelSelect_submit: 'channelSelect.submit',
  channelSelect_titel: 'channelSelect.titel',
  channelSelect_info: 'channelSelect.info',
  channelSelect_title_shopsystem: 'channelSelect.title.shopsystem',
  channelSelect_title_etrusted: 'channelSelect.title.etrusted',
}

const PHRASES_ROUTES_KEYS: ROUTES_KEYS = {
  application_routes_overview: 'application.routes.overview',
  application_routes_trstd_login: 'application.routes.trstd_login',
  application_routes_trustbadge: 'application.routes.trustbadge',
  application_routes_widgets: 'application.routes.widgets',
  application_routes_invites: 'application.routes.invites',
  application_routes_settings: 'application.routes.settings',
  application_routes_channelSelector: 'application.routes.channelSelector',
}

export const PHRASES_DASHBOARD_KEYS: DASHBOARD_KEYS = {
  ...PHRASES_TRSTD_LOGIN_KEYS,
  ...PHRASES_TRUSTBADGE_KEYS,
  ...PHRASES_WIDGETS_KEYS,
  ...PHRASES_INVITES_KEYS,
  ...PHRASES_SETTINGS_KEYS,
  ...PHRASES_CHANNEL_KEYS,
  ...PHRASES_ROUTES_KEYS,
  ...PHRASES_GLOBAL_KEYS,
  ...PHRASES_SHOPIFY_GLOBAL_KEYS,
  ...PHRASES_OVERVIEW_KEYS,
}
