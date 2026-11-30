export interface IPhraseAuth {
  button: {
    submit: string
  }
  client: string
  credentials: {
    connect: {
      title: string
    }
    help: {
      button: {
        text: string
        url: string
      }
      text: string
      title: string
    }
  }
  error: string
  salesLink: {
    text: string
    url_1: string
  }
  secret: string
  title: string

  supporthelp: {
    text: '[%s]Need help with creating the Client ID and Client Secret?[%s]'
    url_1: 'mailto:members@trustedshops.com'
  }
  integration_guide: {
    text: string
    url: string
  }
}

export interface IInvites {
  product: {
    title: string
    help: {
      text: string
      url_1: string
    }
    description: {
      text: string
      url_1: string
    }
  }
  sendbyos: {
    title: string
    description: string
    information: string
    type: {
      serviceReviews: string
      productReviews: string
    }
    upgradedescription: {
      text: string
      url_1: string
    }
    orderstatus: {
      warning: {
        text: string
        url_1: string
        url_2: string
      }
    }
    success: {
      delay: {
        text: string
        url_1: string
      }
    }
    export: {
      productdata: string
    }
  }
  send: {
    title: string
    description: string
    help: {
      text: string
      url_1: string
    }
    export: {
      title: string
      button: string
      description: string
      step: {
        1: {
          title: string
          option: string
        }
        2: {
          description: {
            url_1: string
            url_2: string
            text: string
          }
          title: string
        }
      }
      help: {
        text: string
        url_1: string
      }
    }
    radioButton: {
      notUse: {
        note: {
          text: string
          url_1: string
        }
        text: string
      }
      use: {
        note: {
          text: string
          url_1: string
        }
        text: string
      }
    }
  }
}
export interface IPhraseGlobal {
  button: {
    cancel: string
    submit: string
    save: string
  }
  copyright: {
    text: string
    url_1: string
  }
  help: {
    link: {
      shopify: string
      shopware5: string
      shopware6: string
      text: string
    }
    text: string
    title: string
  }
  slider: {
    active: string
    inactive: string
  }
  errorMessages: {
    SaveError: string
  }
  successMessages: {
    Save: string
  }
  placeholder: {
    channel: string
    location: string
    productid: string
  }
}

export interface IRoutes {
  authentication: string
  channelSelector: string

  invites: string
  settings: string
  trustbadge: string
  widgets: string
}

export interface IOverview {
  help: {
    text: string
    url: string
  }
  trstd_login: {
    title: string
    description: string
    status: {
      enabled: string
      inactive: string
    }
    button: {
      configure: string
    }
  }
  trustbadge: {
    title: string
    description: string
    status: {
      enabled: string
      inactive: string
    }
    button: {
      configure: string
    }
  }
  widgets: {
    title: string
    description: string
    status: {
      enabled: string
      inactive: string
    }
    button: {
      manage: string
    }
  }
  invites: {
    title: string
    description: string
    status: {
      enabled: string
      inactive: string
    }
    button: {
      manage: string
    }
  }
}

export interface ITrustbadge {
  description: string
  expert: {
    help: {
      text: string
      url_1: string
    }
  }
  placement: {
    desktop: string
    inputDescription: string
    mobile: string
    pixels: string
  }
  popup: {
    submit: string
    cancel?: string
    text: string
    titel: string
  }
  radioButton: {
    expert: string
    standard: string
  }
  subtitel: string
  titel: string
}

export interface IWidgets {
  configuration: string
  create: string
  description: string
  noWidgets?: string
  extension: {
    description: string
    title: string
  }
  popup: {
    submit: string
    text: string
    title: string
  }
  productID: string
  status: {
    integrated: string
    notIntegrated: string
  }
  table: {
    header: {
      '1': string
      '2': string
      '3': string
      '4': string
    }
    title: string
  }
  title: string
}

interface ISettings {
  title: string
  channel: {
    caution: string
    description: string
    title: string
  }
  description: string
  disconnect: {
    button: string
    description: string
    help: {
      text: string
      url_1: string
    }
    title: string
    warning: string
  }
}

export interface IResourses {
  application: {
    routes: IRoutes
    invites: IInvites
    trustbadge: ITrustbadge
    widgets: IWidgets
    settings: ISettings
  }
  channelSelect: {
    submit: string
    titel: string
    info: string
    title: {
      etrusted: string
      shopsystem: string
    }
  }
  authentication: IPhraseAuth
  global: IPhraseGlobal
}

export type GLOBAL_KEYS = {
  global_copyright_text: string
  global_copyright_url_1: string
  global_help_title: string
  global_help_text: string
  global_help_link_text: string
  global_help_link_url_1: string
  global_help_link_shopify: string
  global_help_link_shopware5: string
  global_help_link_shopware6: string
  global_button_submit: string
  global_button_cancel: string
  global_button_save: string
  global_slider_active: string
  global_slider_inactive: string
  global_placeholder_channel: string
  global_placeholder_location: string
  global_placeholder_productid: string
  global_notification_error_save: string
  global_notification_error_exportTimeout: string
  global_notification_error_productIdUnselected: string
  global_notification_success_save: string
  global_notification_cacheclear_save: string
  global_jointcontrollership_text: string
  global_jointcontrollership_url_1: string
}

export type SHOPIFY_GLOBAL_KEYS = {
  shopify_global_help_link_url_1: string
  shopify_app_embed_banner_title: string
  shopify_app_embed_banner_text: string
  shopify_app_embed_banner_button: string
  shopify_app_embed_active_banner_title: string
  shopify_app_embed_active_banner_text: string
  shopify_app_embed_active_banner_link_text: string
  shopify_app_embed_active_banner_link_url: string
}

export type AUTH_KEYS = {
  authentication_salesLink_text: string
  authentication_salesLink_url_1: string
  authentication_title: string
  authentication_credentials_help_title: string
  authentication_credentials_help_text: string
  authentication_credentials_help_button_text: string
  authentication_credentials_help_button_url: string
  authentication_credentials_connect_title: string
  authentication_client: string
  authentication_secret: string
  authentication_error: string
  authentication_button_submit: string
  authentication_supporthelp_text: string
  authentication_supporthelp_url_1: string
  authentication_integration_guide_text: string
  authentication_integration_guide_url: string
  authentication_connect_text: string
  authentication_connect_button: string
  authentication_connect_waiting: string
  authentication_connect_waiting_hint: string
  authentication_connect_window_not_showing: string
  authentication_connect_open_window: string
  authentication_connect_manual: string
  authentication_connect_retry: string
  authentication_connect_finishing_title: string
  authentication_connect_finishing_text: string
  authentication_connect_popup_blocked_title: string
  authentication_connect_popup_blocked_text: string
  authentication_connect_popup_blocked_hint: string
  authentication_connect_closed_title: string
  authentication_connect_closed_text: string
  authentication_connect_closed_hint: string
  authentication_connect_access_denied_title: string
  authentication_connect_access_denied_text: string
  authentication_connect_failed_title: string
  authentication_connect_failed_text: string
  authentication_connect_not_allowed_title: string
  authentication_connect_not_allowed_text: string
  authentication_connect_credentials_rejected_title: string
  authentication_connect_credentials_rejected_text: string
  authentication_connect_disconnected_title: string
  authentication_connect_disconnected_text: string
  authentication_manual_title: string
  authentication_manual_text: string
  authentication_manual_get_credentials: string
  authentication_manual_client_placeholder: string
  authentication_manual_secret_placeholder: string
  authentication_manual_back: string
  authentication_manual_connecting: string
  authentication_manual_empty_error: string
} & GLOBAL_KEYS &
  SHOPIFY_GLOBAL_KEYS

export type OVERVIEW_KEYS = {
  overview_help_text: string
  overview_help_url: string
  overview_trstd_login_title: string
  overview_trstd_login_description: string
  overview_trstd_login_status_enabled: string
  overview_trstd_login_status_inactive: string
  overview_trstd_login_button_configure: string
  overview_trustbadge_title: string
  overview_trustbadge_description: string
  overview_trustbadge_status_enabled: string
  overview_trustbadge_status_inactive: string
  overview_trustbadge_button_configure: string
  overview_widgets_title: string
  overview_widgets_description: string
  overview_widgets_status_enabled: string
  overview_widgets_status_inactive: string
  overview_widgets_button_manage: string
  overview_invites_title: string
  overview_invites_description: string
  overview_invites_status_enabled: string
  overview_invites_status_inactive: string
  overview_invites_button_manage: string
  activation_modal_title: string
  activation_modal_description: string
  activation_modal_button_customize: string
  activation_modal_button_goLive: string
  activation_modal_jsonLd_title: string
  activation_modal_jsonLd_description: string
  activation_modal_jsonLd_hint: string
}

export type ITRSTD_LOGIN_KEYS = {
  application_trstd_login_header_title: string
  application_trstd_login_header_description: string
  application_trstd_login_toggle_label: string
  application_trstd_login_automatic_placement_title: string
  application_trstd_login_automatic_placement_description: string
  application_trstd_login_automatic_placement_mobile: string
  application_trstd_login_automatic_placement_desktop: string
  application_trstd_login_action_required: string
  application_trstd_login_action_required_shoper: string
  application_trstd_login_classic_theme_woocommerce: string
  application_trstd_login_about_title: string
  application_trstd_login_about_description: string
  application_trstd_login_about_learnMore: string
  application_trstd_login_about_learnMore_url: string
  application_trstd_login_popup_title: string
  application_trstd_login_popup_text: string
  application_trstd_login_popup_submit: string
  application_trstd_login_custom_placement_title: string
  application_trstd_login_custom_placement_description: string
  application_trstd_login_custom_placement_desktop_label: string
  application_trstd_login_custom_placement_desktop_placeholder: string
  application_trstd_login_custom_placement_mobile_label: string
  application_trstd_login_custom_placement_mobile_placeholder: string
  application_trstd_login_custom_placement_position_label: string
  application_trstd_login_custom_placement_position_before: string
  application_trstd_login_custom_placement_position_after: string
  application_trstd_login_custom_placement_save: string
}

export type ITRUSTBADGE_KEYS = {
  application_trustbadge_integrationmode: string
  application_trustbadge_radioButton_standard: string
  application_trustbadge_radioButton_expert: string
  application_trustbadge_titel: string
  application_trustbadge_subtitel: string
  application_trustbadge_description: string
  application_trustbadge_placement_desktop: string
  application_trustbadge_placement_inputDescription: string
  application_trustbadge_placement_pixels: string
  application_trustbadge_placement_mobile: string
  application_trustbadge_placement_center: string
  application_trustbadge_placement_left: string
  application_trustbadge_placement_right: string
  application_trustbadge_expert_help_text: string
  application_trustbadge_expert_help_url_1: string
  application_trustbadge_popup_submit: string
  application_trustbadge_popup_titel: string
  application_trustbadge_popup_text: string
  application_trustbadge_displayToggle_label: string
  application_trustbadge_automaticPlacement_title: string
  application_trustbadge_automaticPlacement_description: string
  application_trustbadge_preview_mobile: string
  application_trustbadge_preview_desktop: string
  application_trustbadge_integration_title: string
  application_trustbadge_integration_description: string
  application_trustbadge_radioButtonOptions_standard_value: string
  application_trustbadge_radioButtonOptions_standard_description: string
  application_trustbadge_radioButtonOptions_expert_value: string
  application_trustbadge_radioButtonOptions_expert_description: string
  application_trustbadge_placementSection_desktopLabel: string
  application_trustbadge_placementSection_mobileLabel: string
  application_trustbadge_placementSection_positionLabel: string
  application_trustbadge_placementSection_verticalOffsetLabel: string
  application_trustbadge_placementSection_center: string
  application_trustbadge_placementSection_left: string
  application_trustbadge_placementSection_right: string
  application_trustbadge_about_title: string
  application_trustbadge_about_description: string
  application_trustbadge_about_learnMore: string
  application_trustbadge_about_learnMore_url: string
  application_trustbadge_structuredMarkup_title: string
  application_trustbadge_structuredMarkup_description: string
  application_trustbadge_structuredMarkup_toggle_label: string
  application_trustbadge_structuredMarkup_newFeature: string
  application_trustbadge_structuredMarkup_learnMore: string
  application_trustbadge_structuredMarkup_learnMore_url: string
  application_trustbadge_structuredMarkup_hint_title: string
  application_trustbadge_structuredMarkup_hint_text: string
}

export type IWIDGETS_KEYS = {
  application_widgets_title: string
  application_widgets_description: string
  application_widgets_table_title: string
  application_widgets_table_header_1: string
  application_widgets_table_header_2: string
  application_widgets_table_header_3: string
  application_widgets_table_header_4: string
  application_widgets_noWidgets: string
  application_widgets_create: string
  application_widgets_reload: string
  application_widgets_configuration: string
  application_widgets_productID: string
  application_widgets_status_integrated: string
  application_widgets_status_notIntegrated: string
  application_widgets_extension_title: string
  application_widgets_extension_description: string
  application_widgets_popup_submit_url_1: string
  application_widgets_popup_submit_text: string
  application_widgets_popup_title: string
  application_widgets_popup_text: string
  application_widgets_position_homepage: string
  application_widgets_position_productpage: string
  application_widgets_position_leftRightMargin: string
  application_widgets_position_productdescription: string
  application_widgets_position_header: string
  application_widgets_position_footer: string
  application_widgets_position_productlistings: string
  application_widgets_position_productname: string
  application_widgets_position_custom: string
  application_widgets_position_checkout_confirmation: string
  application_widgets_name_MiniStars: string
  application_widgets_name_FullReviewList: string
  application_widgets_name_ReviewCarousel: string
  application_widgets_name_TrustedStars: string
  application_widgets_name_CustomerVoice: string
  application_widgets_name_TrustedCheckout: string
  application_widgets_contentType_productReviews: string
  application_widgets_contentType_serviceReviews: string
  application_widgets_contentType_trustedCheckout: string
  application_widgets_about_title: string
  application_widgets_about_description: string
  application_widgets_about_learnMore: string
  application_widgets_about_learnMore_url: string
}

export type INVITES_KEYS = {
  application_invites_product_title: string
  application_invites_product_description_url_1: string
  application_invites_product_description_text: string
  application_invites_product_help_text: string
  application_invites_product_help_url_1: string
  application_invites_send_title: string
  application_invites_send_description: string
  application_invites_send_descriptionIntro: string
  application_invites_send_radioButton_standard_text: string
  application_invites_send_radioButton_standard_note_text: string
  application_invites_send_radioButton_deliverydate_text: string
  application_invites_send_radioButton_deliverydate_note_text: string
  application_invites_send_radioButton_orderstatus_text: string
  application_invites_send_radioButton_orderstatus_note_text: string
  application_invites_send_radioButton_orderstatus_note_check_text: string
  application_invites_send_radioButton_orderstatus_warning_text: string
  application_invites_send_radioButton_orderstatus_warning_url_1: string
  application_invites_send_radioButton_orderstatus_warning_url_2: string
  application_invites_send_radioButton_use_text: string
  application_invites_send_radioButton_use_note_url_1: string
  application_invites_send_radioButton_use_note_text: string
  application_invites_send_radioButton_notUse_text: string
  application_invites_send_radioButton_notUse_note_url_1: string
  application_invites_send_radioButton_notUse_note_text: string
  application_invites_send_help_url_1: string
  application_invites_send_help_text: string
  application_invites_send_export_title: string
  application_invites_send_export_description: string
  application_invites_send_export_step_1_title: string
  application_invites_send_export_step_1_option: string
  application_invites_send_export_button: string
  application_invites_send_export_step_2_title: string
  application_invites_send_export_step_2_description_text: string
  application_invites_send_export_step_2_description_url_1: string
  application_invites_send_export_step_2_description_url_2: string
  application_invites_send_export_help_url_1: string
  application_invites_send_export_help_text: string
  application_invites_sendbyos_title: string
  application_invites_sendbyos_description: string
  application_invites_sendbyos_information: string
  application_invites_sendbyos_type_serviceReviews: string
  application_invites_sendbyos_type_productReviews: string
  application_invites_sendbyos_upgradedescription_text: string
  application_invites_sendbyos_upgradedescription_url_1: string
  application_invites_sendbyos_orderstatus_warning_text: string
  application_invites_sendbyos_orderstatus_warning_url_1: string
  application_invites_sendbyos_orderstatus_warning_url_2: string
  application_invites_sendbyos_success_delay_text: string
  application_invites_sendbyos_success_delay_url_1: string
  application_invites_sendbyos_export_productdata: string
  application_invites_v3_title: string
  application_invites_v3_description: string
  application_invites_v3_rightTime_title: string
  application_invites_v3_rightTime_description: string
  application_invites_v3_rightTime_serviceReviews: string
  application_invites_v3_rightTime_productReviews: string
  application_invites_v3_rightTime_placeholder: string
  application_invites_v3_rightTime_productUpgrade_text: string
  application_invites_v3_rightTime_productUpgrade_url: string
  application_invites_v3_previousOrders_title: string
  application_invites_v3_previousOrders_description: string
  application_invites_v3_previousOrders_step1_title: string
  application_invites_v3_previousOrders_step1_exportLabel: string
  application_invites_v3_previousOrders_step1_days: string
  application_invites_v3_previousOrders_step2_title: string
  application_invites_v3_previousOrders_step2_description: string
  application_invites_v3_previousOrders_step2_buttonLabel: string
  application_invites_v3_previousOrders_step2_url: string
  application_invites_v3_rightTime_help_text: string
  application_invites_v3_rightTime_help_url: string
}

export type SETTINGS_KEYS = {
  application_settings_title: string
  application_settings_description: string
  application_settings_channel_title: string
  application_settings_channel_description: string
  application_settings_channel_caution: string
  application_settings_disconnect_title: string
  application_settings_disconnect_description: string
  application_settings_disconnect_button: string
  application_settings_disconnect_help_url_1: string
  application_settings_disconnect_help_text: string
  application_settings_disconnect_warning: string
  application_settings_popup_text: string
  application_settings_popup_submit: string
  application_settings_popup_titel: string
  application_settings_popup_description: string
  application_settings_popup_body: string
  application_settings_channel_warning_title: string
  application_settings_channel_warning_description: string
  application_settings_disconnect_warning_title: string
  application_settings_help_title: string
  application_settings_help_text: string
  application_settings_help_url: string
}

export type CHANNEL_KEYS = {
  channelSelect_submit: string
  channelSelect_titel: string
  channelSelect_info: string
  channelSelect_title_shopsystem: string
  channelSelect_title_etrusted: string
}

export type ROUTES_KEYS = {
  application_routes_overview: string
  application_routes_trstd_login: string
  application_routes_trustbadge: string
  application_routes_widgets: string
  application_routes_invites: string
  application_routes_settings: string
  application_routes_channelSelector: string
}

export type DASHBOARD_KEYS = ROUTES_KEYS &
  CHANNEL_KEYS &
  SETTINGS_KEYS &
  INVITES_KEYS &
  IWIDGETS_KEYS &
  ITRSTD_LOGIN_KEYS &
  ITRUSTBADGE_KEYS &
  GLOBAL_KEYS &
  SHOPIFY_GLOBAL_KEYS &
  OVERVIEW_KEYS

export type SelectedTab =
  | ''
  | 'channelSelector'
  | 'initialConfiguration'
  | 'trstdLogin'
  | 'invites'
  | 'settings'
  | 'trustbadge'
  | 'widgets'
