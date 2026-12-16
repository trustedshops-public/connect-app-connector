## [1.29.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.28.0...1.29.0) (2026-12-16)


### Features

* TPSCON-4333 list selectable order statuses right after checkout ([d0aec13](https://github.com/trustedshops-public/connect-app-connector/commit/d0aec13af4273da56b877c8a602389a202df4584))

## [1.28.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.27.0...1.28.0) (2026-12-10)


### Features

* TPSCON-4793 offer every widget position to the Trusted Checkout widget ([9b2c3fc](https://github.com/trustedshops-public/connect-app-connector/commit/9b2c3fcc9c8e4378180a0584c1d89438e5bc3efe))
* TPSCON-4793 show checkout confirmation first in the position dropdown ([265633a](https://github.com/trustedshops-public/connect-app-connector/commit/265633a940c05ca9f0bcc3ea86fcf450f8d97e5b))

## [1.27.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.26.0...1.27.0) (2026-12-09)


### Features

* check the connect status only once the popup has closed ([ed11cfe](https://github.com/trustedshops-public/connect-app-connector/commit/ed11cfe9b9ef1ac819b3a41788acab0caa6910df))
* connect the shop with Trusted Shops from the login page ([3b14d26](https://github.com/trustedshops-public/connect-app-connector/commit/3b14d2610219b2201175e4f9a85f6d50f21d97fc))
* connect through the backend's SSO client sessions ([7c1231e](https://github.com/trustedshops-public/connect-app-connector/commit/7c1231eb534421c64614b7d27b34e4eafa182865))
* follow the One-Click Connect copy from Figma ([b293e82](https://github.com/trustedshops-public/connect-app-connector/commit/b293e8205450d2a57b500c8fc2a0553b6e5f5c74))
* follow the One-Click Connect journey on the connect page ([4175d4c](https://github.com/trustedshops-public/connect-app-connector/commit/4175d4c6942473d9a7c57c49a118e6ea6edb14b8))
* link the manual credentials form to the plugin connections page ([b8142ac](https://github.com/trustedshops-public/connect-app-connector/commit/b8142acac65d1783be759c5429d43aecd1eba6da))
* redeem through connect-middleware's /sso-clients routes ([9538d3c](https://github.com/trustedshops-public/connect-app-connector/commit/9538d3cb549419748e194fd3d068242d776ea1e0))
* send the shop's address and stop waiting when the popup cancels ([e8437ad](https://github.com/trustedshops-public/connect-app-connector/commit/e8437adee60c4bc81ac915104ebb0d1c566d0f65))
* take the shop's address from the admin that embeds the app ([1da26cb](https://github.com/trustedshops-public/connect-app-connector/commit/1da26cbea8a43f794436982b949311a624f41593))


### Bug Fixes

* go straight to the manual form and keep the credentials out of autofill ([7a36b01](https://github.com/trustedshops-public/connect-app-connector/commit/7a36b010946d66675d4b700905b960b45c638229))
* only hand one-click credentials to the page that asked ([297f53c](https://github.com/trustedshops-public/connect-app-connector/commit/297f53c103d205b30012220077793ffeccf398af))
* restore the UX team's translations the Phrase sync overwrote ([c87fa1e](https://github.com/trustedshops-public/connect-app-connector/commit/c87fa1eefa426c65020c81123baec283644d5ee9)), closes [#311](https://github.com/trustedshops-public/connect-app-connector/issues/311)
* send the connect request's state as connect_state ([c526e92](https://github.com/trustedshops-public/connect-app-connector/commit/c526e927fd3e8e3f24eb2cb071ee8fda02b95343))
* show which credential field is empty instead of doing nothing ([4360040](https://github.com/trustedshops-public/connect-app-connector/commit/4360040a3eec3c2c4597f74fbe9d3bd5aa7a4d28))

## [1.26.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.25.1...1.26.0) (2026-11-23)


### Features

* tell WooCommerce merchants how to add the [#trstd](https://github.com/trustedshops-public/connect-app-connector/issues/trstd) login on classic themes ([df618b2](https://github.com/trustedshops-public/connect-app-connector/commit/df618b2159705d4c8c7ea9a2a3eac747f2fef209))

## [1.25.1](https://github.com/trustedshops-public/connect-app-connector/compare/1.25.0...1.25.1) (2026-09-29)


### Bug Fixes

* bind the trstd login placement to the channel being edited ([0dd8a12](https://github.com/trustedshops-public/connect-app-connector/commit/0dd8a122834ddb6ddfaccb11771e8cc4d78472bd))
* save trstd login placement to the configuration and per channel ([e1d8ba7](https://github.com/trustedshops-public/connect-app-connector/commit/e1d8ba7a84536979c48dd6ac8c8a43764576371b))
* TPSCON-4650 [JSON-LD in HTML] never save structured markup as enabled while the Trustbadge is off ([96bf0f5](https://github.com/trustedshops-public/connect-app-connector/commit/96bf0f5f63a0db616cb8342a6b4bc4a34010e98c))

## [1.25.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.24.0...1.25.0) (2026-09-21)


### Features

* [JSON-LD in HTML] Shopify - Frontend: render JSON-LD into server-side HTML ([5dd8a08](https://github.com/trustedshops-public/connect-app-connector/commit/5dd8a08aa743c612932fa305ca80a5ca5e0e9d44))
* TPSCON-4532 [JSON-LD in HTML] Shopify - app embed banner interaction states ([8be7684](https://github.com/trustedshops-public/connect-app-connector/commit/8be7684ff8496a112bb8eceafd596f1d366d77e5))
* TPSCON-4532 [JSON-LD in HTML] Shopify - app embed banner shadow ([14f4822](https://github.com/trustedshops-public/connect-app-connector/commit/14f48227d36f73df9a0782db3575f553a387be7c))
* TPSCON-4532 [JSON-LD in HTML] Shopify - app embed banners: new design, copy and activated state ([10d0683](https://github.com/trustedshops-public/connect-app-connector/commit/10d06835f0392cc42f8bbead707791b335110b55))
* TPSCON-4532 [JSON-LD in HTML] Shopify - Design: app embed activation state ([37a1cb6](https://github.com/trustedshops-public/connect-app-connector/commit/37a1cb6f43aa13f287ad53eca17acf9f381b0dbf))


### Bug Fixes

* added loader on save placement ([1438960](https://github.com/trustedshops-public/connect-app-connector/commit/14389609d844a337bc10ba7020a8bbd2b477a70e))
* app embed banner for shop level ([9a8edd5](https://github.com/trustedshops-public/connect-app-connector/commit/9a8edd5349a35bcf1ad9966fe1c5b5cd5d0fe084))

## [1.24.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.23.0...1.24.0) (2026-08-27)


### Features

* Redesign of Notification Toast ([1184d7e](https://github.com/trustedshops-public/connect-app-connector/commit/1184d7e8da4fcff24472901c51849e4ec55bfebe))

## [1.23.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.22.0...1.23.0) (2026-08-19)


### Features

* Relaease Json LD activation Modal changes ([6b07b23](https://github.com/trustedshops-public/connect-app-connector/commit/6b07b2336aaa583a99c57b23b322eb5164562cf8))

## [1.22.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.21.8...1.22.0) (2026-08-04)


### Features

* Add structured data markup (JSON-LD) toggle to Trustbadge tab ([11f432a](https://github.com/trustedshops-public/connect-app-connector/commit/11f432a805d8653cd3245458880210c94c34d20a))
* Improve structured data markup section based on design updates ([886a157](https://github.com/trustedshops-public/connect-app-connector/commit/886a157c8b7e682ec736e5e5970973f9ab92d2d0))
* Include structured markup state in configuration calls ([d35273d](https://github.com/trustedshops-public/connect-app-connector/commit/d35273dd7fc2156f0d2e4fecdcbe4b62f1b050b0))
* redesign improvements ([26d5c67](https://github.com/trustedshops-public/connect-app-connector/commit/26d5c676c7e2e9b1b483377be59882ebceb10403))
* Show loader while structured markup save awaits shop system response ([ea02c88](https://github.com/trustedshops-public/connect-app-connector/commit/ea02c88d4cb7d52f8c885ff956e2ea63a1c1999a))


### Bug Fixes

* Remove static fallback texts from structured markup section ([a188914](https://github.com/trustedshops-public/connect-app-connector/commit/a188914e1f6d30407b8ea9e2612dafab5ef346b0))

## [1.21.8](https://github.com/trustedshops-public/connect-app-connector/compare/1.21.7...1.21.8) (2026-06-25)


### Bug Fixes

* Split also for - ([d122f85](https://github.com/trustedshops-public/connect-app-connector/commit/d122f85faa9357b502ef1a745972a312155bd031))

## [1.21.7](https://github.com/trustedshops-public/connect-app-connector/compare/1.21.6...1.21.7) (2026-06-25)


### Bug Fixes

* push small change to invoke release Tag for prod with phrase changes ([c627c83](https://github.com/trustedshops-public/connect-app-connector/commit/c627c83666c8da33f88c0157c34ad8e97d7782bd))

## [1.21.6](https://github.com/trustedshops-public/connect-app-connector/compare/1.21.5...1.21.6) (2026-06-25)


### Bug Fixes

* Append locale to sales link URL instead of a_aid query param ([7bc82a0](https://github.com/trustedshops-public/connect-app-connector/commit/7bc82a0776567743004f76b01ea8180829dfd20d))
* correction from - to _ on locale split ([316e98a](https://github.com/trustedshops-public/connect-app-connector/commit/316e98a1399534a556d85a0e216ff0f63dd97c41))

## [1.21.5](https://github.com/trustedshops-public/connect-app-connector/compare/1.21.4...1.21.5) (2026-06-24)


### Bug Fixes

* added delay to prevent showing the trustsignals before finalising channel mapping ([184a079](https://github.com/trustedshops-public/connect-app-connector/commit/184a0792d23988adf794d46fa462e98be46aae22))
* added delay to solve concurrency issues ([399c854](https://github.com/trustedshops-public/connect-app-connector/commit/399c8542b3f0c27f58d1bc1ccd68cca948fd4b95))
* make loader visible on top of modal ([66ed761](https://github.com/trustedshops-public/connect-app-connector/commit/66ed7615b7aa3cc0739d02ce5ec6aaf7a04c3450))
* remove timeout ([437f787](https://github.com/trustedshops-public/connect-app-connector/commit/437f787355487382f2cf01441cd4c6678c9c1100))
* remove unnecesary delay ([12e1b53](https://github.com/trustedshops-public/connect-app-connector/commit/12e1b534904c02ff5f99d60875115e499c29ae26))

## [1.21.4](https://github.com/trustedshops-public/connect-app-connector/compare/1.21.3...1.21.4) (2026-06-23)


### Bug Fixes

* Wait for channel mapping defaults to finish before Go Live trustbadge save ([eca9a56](https://github.com/trustedshops-public/connect-app-connector/commit/eca9a56d4b1536333293729144dee677d2d7196a))

## [1.21.3](https://github.com/trustedshops-public/connect-app-connector/compare/1.21.2...1.21.3) (2026-06-22)


### Bug Fixes

* Conditionally render review invites overview card based on system support ([c261b7d](https://github.com/trustedshops-public/connect-app-connector/commit/c261b7da9b04d66ad9d2cb2ca1032d523cf79067))
* Trusted login error mapped to general error ([c52fa1d](https://github.com/trustedshops-public/connect-app-connector/commit/c52fa1d7c3568c968fa04e49e748b9302dd3f0de))

## [1.21.2](https://github.com/trustedshops-public/connect-app-connector/compare/1.21.1...1.21.2) (2026-05-28)


### Bug Fixes

* Update styles and structure in Tag and ChannelSelectModal components, Optimise Trustbadge code regex ([9675936](https://github.com/trustedshops-public/connect-app-connector/commit/9675936442fe5f611dca42dc3b2499e4f505692f))

## [1.21.1](https://github.com/trustedshops-public/connect-app-connector/compare/1.21.0...1.21.1) (2026-05-20)


### Bug Fixes

* Updated translations from Phrase ([#252](https://github.com/trustedshops-public/connect-app-connector/issues/252)) ([9c0d1da](https://github.com/trustedshops-public/connect-app-connector/commit/9c0d1dab1b66f9bc53ad3a811339b90a652fbe92))

## [1.21.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.20.1...1.21.0) (2026-05-05)


### Features

* add checkout confirmation widget position ([61fb29c](https://github.com/trustedshops-public/connect-app-connector/commit/61fb29c0e5f8c80d0757e1063110d7c610823841))
* add support for Shoper-specific login action phrase ([efaf774](https://github.com/trustedshops-public/connect-app-connector/commit/efaf774c0b341a9a730068950fd9c4d05a73f34c))
* release trustedcheckout shopware changes ([5d017af](https://github.com/trustedshops-public/connect-app-connector/commit/5d017af23dd7ca612beeb7f9307281401c3d8b89))
* TPSCON-4313 Adapt connect-layer-app to accept new position for confirmation page (shopware) ([dec303f](https://github.com/trustedshops-public/connect-app-connector/commit/dec303fffb07fb5217ac3e2c6bc783a14962731a))


### Bug Fixes

* update availableForType for checkout confirmation widget ([aba2d81](https://github.com/trustedshops-public/connect-app-connector/commit/aba2d81f1fad62d7f7f5019a9cbf12588af97c5a))

## [1.20.1](https://github.com/trustedshops-public/connect-app-connector/compare/1.20.0...1.20.1) (2026-04-22)


### Bug Fixes

* revert invite settings changes before release ([ce7674b](https://github.com/trustedshops-public/connect-app-connector/commit/ce7674b49fa45716e949a334c7226e720bbfd41f))

## [1.20.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.19.1...1.20.0) (2026-03-23)


### Features

* add new localization keys for dashboard routes ([c2b89ee](https://github.com/trustedshops-public/connect-app-connector/commit/c2b89ee4c1f6540af66a30f6b4c11c83e376e771))
* enhance UI components and add new features ([d755640](https://github.com/trustedshops-public/connect-app-connector/commit/d7556400d892699462367b8ddb046c45059411ea))


### Bug Fixes

* standardize property naming for support login across modules ([c410b31](https://github.com/trustedshops-public/connect-app-connector/commit/c410b31bdf3563c08c3b1eed0ddb6dd5a8a357c4))
* update localization for settings label in dashboard ([68f8e88](https://github.com/trustedshops-public/connect-app-connector/commit/68f8e88cca1720d3ea7805cbf212a27291f7b4dc))
* update widget description localization for dynamic system name ([799f04c](https://github.com/trustedshops-public/connect-app-connector/commit/799f04c756f369ed7ae2df30720fa6fd808bad1d))

## [1.19.1](https://github.com/trustedshops-public/connect-app-connector/compare/1.19.0...1.19.1) (2026-01-05)


### Bug Fixes

* update ChannelSelectModal to improve overflow handling with max height ([b666096](https://github.com/trustedshops-public/connect-app-connector/commit/b66609658e7fb16a02fae8dff942bd996b0afdbc))

## [1.19.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.18.0...1.19.0) (2025-12-16)


### Features

* TPSCON-3904 Trusted Checkout ([ba951b8](https://github.com/trustedshops-public/connect-app-connector/commit/ba951b8e88f8c04da2b5610b7549e3d2aa760128))

## [1.18.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.17.0...1.18.0) (2025-10-09)


### Features

* TPSCON-3353 Keyboard navigation in the Connector Layer fix ([d2bcd6a](https://github.com/trustedshops-public/connect-app-connector/commit/d2bcd6a78f53be2814170308e08e283f99ccfdf5))

## [1.17.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.16.0...1.17.0) (2025-10-09)


### Features

* TPSCON-3353 Keyboard navigation in the Connector Layer ([ba3f7ec](https://github.com/trustedshops-public/connect-app-connector/commit/ba3f7ec50739977e505e00496f29920ce25a553c))
* TPSCON-3353 Keyboard navigation in the Connector Layer ([86394dd](https://github.com/trustedshops-public/connect-app-connector/commit/86394ddefdc71aba00fd9ceb1f3cdf38d47ac859))

## [1.16.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.15.0...1.16.0) (2025-09-08)


### Features

* TPSCON-3619 Parameterize automated test triggers for QA and PROD ([#176](https://github.com/trustedshops-public/connect-app-connector/issues/176)) ([7e70211](https://github.com/trustedshops-public/connect-app-connector/commit/7e70211ca14a347ce021bb5ce20aacec84b3e5be))

## [1.15.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.14.0...1.15.0) (2025-09-08)


### Features

* Update config file to display pipeline URL ([#175](https://github.com/trustedshops-public/connect-app-connector/issues/175)) ([eddd407](https://github.com/trustedshops-public/connect-app-connector/commit/eddd407bd222d83a4a6e0d24e7a3d58a2c543dcc))

## [1.14.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.13.0...1.14.0) (2025-08-12)


### Features

* TPSCON-3550 Shopware App UI always displayed in English ([c95f1c4](https://github.com/trustedshops-public/connect-app-connector/commit/c95f1c4c520cf0452165fed4e85c007270f7b164))

## [1.13.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.12.0...1.13.0) (2025-06-27)


### Features

* TPSCON-3453 Change Integration Guide URL to a specific Shopify context ([d2aee10](https://github.com/trustedshops-public/connect-app-connector/commit/d2aee1035ee74dd48cac271f32fabdbd369c8440))

## [1.12.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.11.5...1.12.0) (2025-05-26)


### Features

* TPSCON-3255 Adapt illustrations in the Connector Layer ([d684c08](https://github.com/trustedshops-public/connect-app-connector/commit/d684c084bb2f9b6f9cef77fc4df4d50e30804c2c))
* TPSCON-3255 Adapt illustrations in the Connector Layer ([80d2264](https://github.com/trustedshops-public/connect-app-connector/commit/80d22646c903d5b4877d636ca995d285261ffaa4))
* TPSCON-3255 missing color adaption ([7fca21e](https://github.com/trustedshops-public/connect-app-connector/commit/7fca21ee9954aee9707bcaa2a0220bc587d32110))
* TPSCON-3255 missing color adaption ([db3c6bb](https://github.com/trustedshops-public/connect-app-connector/commit/db3c6bb776c66d66c9db3ec06d2c1fb54f1d2894))

## [1.11.5](https://github.com/trustedshops-public/connect-app-connector/compare/1.11.4...1.11.5) (2025-03-13)


### Bug Fixes

* TPSCON-3076 Missing Channel Payload ([78272fd](https://github.com/trustedshops-public/connect-app-connector/commit/78272fdfd5f6b7c3da356078a2e5da23ffac58e5))
* TPSCON-3076 Missing Selected Channels Payload ([66f087c](https://github.com/trustedshops-public/connect-app-connector/commit/66f087c584d8fe1487837fa42554bcf7fdb72855))

## [1.11.4](https://github.com/trustedshops-public/connect-app-connector/compare/1.11.3...1.11.4) (2025-03-04)


### Bug Fixes

* TPSCON-2367 Sonarcloud issue ([5500d6a](https://github.com/trustedshops-public/connect-app-connector/commit/5500d6a2f02055020709029a16b749dbca17c62d))
* TPSCON-2367 Sonarcloud issue fix ([0f76976](https://github.com/trustedshops-public/connect-app-connector/commit/0f76976ccc93a1ed247e13752d444318c010211d))
* TPSCON-2367 Sonarcloud issue fix ([e83e3cb](https://github.com/trustedshops-public/connect-app-connector/commit/e83e3cbc70468de904ad8d6177a8cc14624b2c51))
* TPSCON-2973 Save Trustbadge Config after Channel Mapping for all channels mapped ([7327183](https://github.com/trustedshops-public/connect-app-connector/commit/73271833c21c5aec47a15475a50a2b8b7d1f9222))
* TPSCON-3076 NewGen Dashboard: No information tracked for new customers ([b5990da](https://github.com/trustedshops-public/connect-app-connector/commit/b5990dac72d0baa17766344f7fcdcfba64a730c0))

## [1.11.3](https://github.com/trustedshops-public/connect-app-connector/compare/1.11.2...1.11.3) (2025-02-13)


### Bug Fixes

* TPSCON-3080 Product Reviews deactivation after installing Shoper Plugin FIX ([8cbf414](https://github.com/trustedshops-public/connect-app-connector/commit/8cbf4144f91ab61a5af9372014b66af369e8152c))

## [1.11.2](https://github.com/trustedshops-public/connect-app-connector/compare/1.11.1...1.11.2) (2025-02-11)


### Bug Fixes

* TPSCON-3080 Product Reviews deactivation after installing Shoper Plugin ([4ee01e5](https://github.com/trustedshops-public/connect-app-connector/commit/4ee01e5fd8ff9cbac4233cfed78969c8c60c97b8))

## [1.11.1](https://github.com/trustedshops-public/connect-app-connector/compare/1.11.0...1.11.1) (2024-10-28)


### Bug Fixes

* Translations reinitialise semantic release ([9340a0f](https://github.com/trustedshops-public/connect-app-connector/commit/9340a0fd2210a4fd06c85eb3d885369abbf0516b))
* Update translations for the consent for Send Review invites based on order status ([449059c](https://github.com/trustedshops-public/connect-app-connector/commit/449059c0cbd530f333782ed3150d05eeed805773))

## [1.11.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.10.5...1.11.0) (2024-07-22)


### Features

* Configuration Data ([685c1ba](https://github.com/trustedshops-public/connect-app-connector/commit/685c1ba2d2d9e88328292e8ba9eaf0a1aa56fa51))
* Qa env fix ([10fc028](https://github.com/trustedshops-public/connect-app-connector/commit/10fc0289f5966e34f205752ed5777db1c3f0ed4c))

## [1.10.5](https://github.com/trustedshops-public/connect-app-connector/compare/1.10.4...1.10.5) (2024-04-12)


### Bug Fixes

* id null toString fix ([2f3d5c3](https://github.com/trustedshops-public/connect-app-connector/commit/2f3d5c3766e93609a100f29e291c515e15643f8d))
* Replace backslashes and colons from channel selectors for automated tests ([d567fc6](https://github.com/trustedshops-public/connect-app-connector/commit/d567fc69dc692336994428dfb526ac44a620c7b0))
* Replace backslashes and colons from channel selectors for automated tests ([3fba218](https://github.com/trustedshops-public/connect-app-connector/commit/3fba218c2adc4a68127d22c1a94a6b506522ca12))

## [1.10.4](https://github.com/trustedshops-public/connect-app-connector/compare/1.10.3...1.10.4) (2024-04-04)


### Bug Fixes

* Static text replaced with the right translation key ([a8ee5e0](https://github.com/trustedshops-public/connect-app-connector/commit/a8ee5e0dc2570af0d2ebae43744c789a0bfce68e))

## [1.10.3](https://github.com/trustedshops-public/connect-app-connector/compare/1.10.2...1.10.3) (2024-02-06)


### Bug Fixes

* test ids improvement ([ccd0614](https://github.com/trustedshops-public/connect-app-connector/commit/ccd0614a70cadc5b68795885516449986013d5b7))

## [1.10.2](https://github.com/trustedshops-public/connect-app-connector/compare/1.10.1...1.10.2) (2024-02-01)


### Bug Fixes

* logs for magento ([60e63fe](https://github.com/trustedshops-public/connect-app-connector/commit/60e63fe39c193330c1bead51d5ef77fed56c0744))
* magento fix for available order statuses ([c863b80](https://github.com/trustedshops-public/connect-app-connector/commit/c863b8088894fc18446e2cd97db659d733c42af8))
* revert test id selector of channels ([06f3598](https://github.com/trustedshops-public/connect-app-connector/commit/06f3598b4b78e6a2621949f4316d5356b8aded30))
* revert test id selector of channels ([ea94db4](https://github.com/trustedshops-public/connect-app-connector/commit/ea94db4c393739e7c1bdc56071af10b8b95f694d))
* test id selector of channels ([6a6937f](https://github.com/trustedshops-public/connect-app-connector/commit/6a6937f999f311dad0e653d98ab416f37980bbdc))
* test id selector of channels ([d221744](https://github.com/trustedshops-public/connect-app-connector/commit/d2217441ddbc5b409b91f643050b2ec3ee4286a1))
* test id selector of channels ([fe6d3c3](https://github.com/trustedshops-public/connect-app-connector/commit/fe6d3c3f463baefaf3045a8b714ebd9b5954392a))
* test id selector of channels ([2c4c077](https://github.com/trustedshops-public/connect-app-connector/commit/2c4c0772338e676aceaa4aebe2614a8f4362c57d))
* test id selector of channels ([3c9471b](https://github.com/trustedshops-public/connect-app-connector/commit/3c9471bd4ebd510695f43089cfe25dfc50d9a0ec))

## [1.10.1](https://github.com/trustedshops-public/connect-app-connector/compare/1.10.0...1.10.1) (2024-01-18)


### Bug Fixes

* converting IDs to string of available order statuses ([8ce6675](https://github.com/trustedshops-public/connect-app-connector/commit/8ce667543d56e11548e2270ad86e0f9e8dbda4e9))
* tab ids correction ([ddec20d](https://github.com/trustedshops-public/connect-app-connector/commit/ddec20d845d8deee8f7e633cdc9f765200630f40))

## [1.10.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.9.0...1.10.0) (2024-01-17)


### Features

* removed logging for prod ([f50694a](https://github.com/trustedshops-public/connect-app-connector/commit/f50694ad0efa7d03beb11f0076d6db83d67ca4ce))


### Bug Fixes

* debugging prestashop ([89b80c3](https://github.com/trustedshops-public/connect-app-connector/commit/89b80c3363382220898da5ebf927353737f338da))
* debugging prestashop issue ([ce13397](https://github.com/trustedshops-public/connect-app-connector/commit/ce133972325586bc9510fa31fc83a9ab01ab2822))
* **deps:** update dependency axios to v1.6.0 [security] ([75cfe28](https://github.com/trustedshops-public/connect-app-connector/commit/75cfe287058f2ae77cab44b490a7b96f6c7dfc44))
* downgrade python ([414ac9d](https://github.com/trustedshops-public/connect-app-connector/commit/414ac9dbd3e2fc62a18a7c53718efc1c83bef9d0))
* order status ids to string ([784afd4](https://github.com/trustedshops-public/connect-app-connector/commit/784afd4398be336a652dd8bd17f0c9299d9bd423))
* revert changes of test ([34d6bcf](https://github.com/trustedshops-public/connect-app-connector/commit/34d6bcf57938e448c828e7112b2d3f2c1dcc3dbc))
* tab ids to numbers ([cad9c93](https://github.com/trustedshops-public/connect-app-connector/commit/cad9c9385a9adbf3fdcc03532a514ab1e7385306))
* test failing ([2a00b18](https://github.com/trustedshops-public/connect-app-connector/commit/2a00b18b8b0b02af7aae7fec71bfebf0df675d01))
* test failing improvement ([ff1b9eb](https://github.com/trustedshops-public/connect-app-connector/commit/ff1b9ebdb92674c91d9eb98264776b98ed585e37))
* ui fixes lightspeed framework too narrow ([7c734e9](https://github.com/trustedshops-public/connect-app-connector/commit/7c734e9fd3322b2e8562410365a3a00a768e93b3))

## [1.9.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.8.0...1.9.0) (2023-12-05)


### Features

* loader fix ([8aad884](https://github.com/trustedshops-public/connect-app-connector/commit/8aad884d968df1f1527f19569d05a9082189865e))
* loading issue fix ([3dbcc80](https://github.com/trustedshops-public/connect-app-connector/commit/3dbcc808a9eb9281bbedd19339f16b0fcd57554d))
* loading issue fix ([db3b078](https://github.com/trustedshops-public/connect-app-connector/commit/db3b078a1c446704b1664a8858838ff9badd3277))

## [1.8.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.7.0...1.8.0) (2023-12-04)


### Features

* loading twice issue ([1e1421b](https://github.com/trustedshops-public/connect-app-connector/commit/1e1421b8d965a1c5bbfdfa9be3ddde5f07673a56))
* loading twice issue fix ([81ba3c6](https://github.com/trustedshops-public/connect-app-connector/commit/81ba3c640c80f8cbd8f9ee6163a345edf62db980))

## [1.7.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.6.0...1.7.0) (2023-12-02)


### Features

* event duplication fix ([ed5bc83](https://github.com/trustedshops-public/connect-app-connector/commit/ed5bc838681bb6a8fbdd2e51dcb6249f4929d08a))

## [1.6.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.5.0...1.6.0) (2023-12-01)


### Features

* order dropdown adaptions ([e36708d](https://github.com/trustedshops-public/connect-app-connector/commit/e36708d7793a85cd0d3233640d922481b4d70f81))
* order dropdown fix ([f012540](https://github.com/trustedshops-public/connect-app-connector/commit/f01254045ebbf14fb35e305cc42e30ba9cc0931d))
* order dropdown improvements ([578a511](https://github.com/trustedshops-public/connect-app-connector/commit/578a5110162143805cca80e112f430c306e72fd6))


### Bug Fixes

* initial order status ([#85](https://github.com/trustedshops-public/connect-app-connector/issues/85)) ([f850c61](https://github.com/trustedshops-public/connect-app-connector/commit/f850c616e7248db8e4874ecbc1c560e2db382eb2))
* Updated translations from Phrase ([#86](https://github.com/trustedshops-public/connect-app-connector/issues/86)) ([45b85e7](https://github.com/trustedshops-public/connect-app-connector/commit/45b85e7d99424d5c1ef8e60dd498100ec2c89006))

## [1.5.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.4.0...1.5.0) (2023-11-23)


### Features

* Joint Controllership Agreement ([#59](https://github.com/trustedshops-public/connect-app-connector/issues/59)) ([f2b061d](https://github.com/trustedshops-public/connect-app-connector/commit/f2b061d297e1f98040d051de7ada2a0a976ddd67))
* lazy loading ([b7b03d9](https://github.com/trustedshops-public/connect-app-connector/commit/b7b03d9d6de4a5d6979c3c7b6c52ffa6e1c836d4))


### Bug Fixes

* add actionfor product id ([#73](https://github.com/trustedshops-public/connect-app-connector/issues/73)) ([54a9176](https://github.com/trustedshops-public/connect-app-connector/commit/54a9176995ee0827249970273e33237be234ead8))
* allowsEstimatedDeliveryDate inpact on v2 ([#80](https://github.com/trustedshops-public/connect-app-connector/issues/80)) ([816b0cf](https://github.com/trustedshops-public/connect-app-connector/commit/816b0cf1352c6b3a23c8d74c8de19152a775b2e9))
* Deactivate Invite-Settings with the wrong payload ([#83](https://github.com/trustedshops-public/connect-app-connector/issues/83)) ([7f9e246](https://github.com/trustedshops-public/connect-app-connector/commit/7f9e2467258ed31aaf2501ca275ce0c11defc411))
* resolve sonar cloud issues ([c8470d6](https://github.com/trustedshops-public/connect-app-connector/commit/c8470d634de983ba62f47acc44f23bceed8d12cf))
* reviews label width issue ([#78](https://github.com/trustedshops-public/connect-app-connector/issues/78)) ([f1962c5](https://github.com/trustedshops-public/connect-app-connector/commit/f1962c58c4078ec771198806253139327d52bdbb))
* Updated translations from Phrase ([#72](https://github.com/trustedshops-public/connect-app-connector/issues/72)) ([7018bbe](https://github.com/trustedshops-public/connect-app-connector/commit/7018bbe74e0c5358c80497e2ae458419c19b037c))

## [1.4.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.3.0...1.4.0) (2023-10-10)


### Features

* remove lazy imports ([b50e5f2](https://github.com/trustedshops-public/connect-app-connector/commit/b50e5f2b91eaf577660500dfe8394af826b74f1f))
* remove lazy imports ([611ddbd](https://github.com/trustedshops-public/connect-app-connector/commit/611ddbdbe925b0d1deda1185b8a24ecfbe11ebb8))
* remove lazy imports ([1d5ddf3](https://github.com/trustedshops-public/connect-app-connector/commit/1d5ddf3e3ddaedf4f21122f468d5c327e1cb5115))


### Bug Fixes

* remove fragment ([b1e8657](https://github.com/trustedshops-public/connect-app-connector/commit/b1e865781be5575418d0af89a56329ce9238e676))
* remove fragment ([21b27a7](https://github.com/trustedshops-public/connect-app-connector/commit/21b27a78892027cba8285715556d1ae7b875da29))
* remove lazy from  trustBadgeTab ([5883b75](https://github.com/trustedshops-public/connect-app-connector/commit/5883b7575cba0788d49aaa7ed6b3e7fa181f3760))
* remove lazy from  trustBadgeTab ([9ad5359](https://github.com/trustedshops-public/connect-app-connector/commit/9ad53595a808db614d2371e27957f38e0be38a24))
* remove lazy() from dashboard ([33b0f2a](https://github.com/trustedshops-public/connect-app-connector/commit/33b0f2ada9a6c0318323d91f9c268d87abfed9ff))
* remove lazy() from dashboard ([2585d35](https://github.com/trustedshops-public/connect-app-connector/commit/2585d35a65ec6ee45fe1c27033b8bea0a0f96938))
* remove unused imports ([7b0ea23](https://github.com/trustedshops-public/connect-app-connector/commit/7b0ea23a5ac9cb69007acfa0080af4c55466b4b2))
* remove unused lazy ([763d505](https://github.com/trustedshops-public/connect-app-connector/commit/763d5050f4730ef6afe707293a6d16422d418dec))
* remove unused lazy ([ccb45f5](https://github.com/trustedshops-public/connect-app-connector/commit/ccb45f5d73755ecbc269add351c65b7c2b54cfb2))

## [1.3.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.2.0...1.3.0) (2023-09-27)


### Features

* add orser statuses for TEST ([ca890e2](https://github.com/trustedshops-public/connect-app-connector/commit/ca890e2e599ec2e4783afb71185fdeea109c2c24))
* console error ([f1e48a6](https://github.com/trustedshops-public/connect-app-connector/commit/f1e48a68490b881678c70c884fea028282096cf1))
* finished version ([099f8d9](https://github.com/trustedshops-public/connect-app-connector/commit/099f8d9c97564f883dfe7cea8943533f4e127d18))
* speed improvement ([34c1e43](https://github.com/trustedshops-public/connect-app-connector/commit/34c1e438630d715e7d17d5f5213a799c9b6c9b90))


### Bug Fixes

* add capitalizeFirstLetter func ([c8591a2](https://github.com/trustedshops-public/connect-app-connector/commit/c8591a2d10fb1c4a723b3b39657710d013f76504))
* fix sonarCloud err ([fea8b6c](https://github.com/trustedshops-public/connect-app-connector/commit/fea8b6c4894d2c4d980f2f3c4c37f4101aa2817b))
* refactor handlePatchInviteSettings ([10e2d56](https://github.com/trustedshops-public/connect-app-connector/commit/10e2d566b9fd9d7214a74978ec2a31cd36614895))
* remove lodash import ([4bd98ab](https://github.com/trustedshops-public/connect-app-connector/commit/4bd98ab1dc2667e0c3a365ae43dec6a3055753b8))
* remove unused type ([e19794a](https://github.com/trustedshops-public/connect-app-connector/commit/e19794af8ba866589eef486591de085f05e4b62b))
* review invites UI and func fixes ([624efc6](https://github.com/trustedshops-public/connect-app-connector/commit/624efc64cd3f3d952f16ae3af4d2f209421db334))
* sonarCloud bug ([824bc24](https://github.com/trustedshops-public/connect-app-connector/commit/824bc2434a5ff6065215c79fa8e44512a8d76947))
* sonarCloud issue ([3814a87](https://github.com/trustedshops-public/connect-app-connector/commit/3814a877949939b6a804956ff9bea970cd1a4c81))
* sonarCloud second err ([66a2bd1](https://github.com/trustedshops-public/connect-app-connector/commit/66a2bd1502f616e5d2b5c40a8576172c85ee4087))

## [1.2.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.1.0...1.2.0) (2023-09-07)


### Features

* add delay function ([5fd4a73](https://github.com/trustedshops-public/connect-app-connector/commit/5fd4a73e703bb9fb5bbfeb71f2e0c0d796df7d44))
* add delay function ([af374e4](https://github.com/trustedshops-public/connect-app-connector/commit/af374e4c5e295d6c5acfecd836ea228ba9e10e1a))

## [1.1.0](https://github.com/trustedshops-public/connect-app-connector/compare/1.0.0...1.1.0) (2023-07-24)


### Features

* add color mode to Trustbadge ([52f9d2d](https://github.com/trustedshops-public/connect-app-connector/commit/52f9d2d7949975d37429355fc38c0c75c71f9b73))


### Bug Fixes

* nameOfSystem regex ([9b33f9e](https://github.com/trustedshops-public/connect-app-connector/commit/9b33f9eb380b5ae4bf3eaf19cbfd69ffe02fd576))

## 1.0.0 (2023-06-09)


### Features

* Trigger release ([8de0e61](https://github.com/trustedshops-public/connect-app-connector/commit/8de0e6159e02746ac7f367b293aa11a2a941cf9f))


### Reverts

* **tests:** Set processes count back to 1 ([190a820](https://github.com/trustedshops-public/connect-app-connector/commit/190a820be8e65c157f02f5a3eab1adb00bde048a))
