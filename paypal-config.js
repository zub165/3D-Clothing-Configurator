// Web access paywall for 3D Clothing Configurator.
// Keys/codes must stay in sync with lib/web/web_paywall.dart.
window.PAYWALL_CONFIG = {
  appName: '3D Clothing Configurator',
  paypalMeUrl: 'https://paypal.me/innovatorgeneration/4.99',
  amount: '4.99',
  priceLabel: '$4.99 USD — one-time, this browser',
  contactEmail: 'zub165@yahoo.com',
  emailSubject: '3D Clothing Configurator web access',
  // shared_preferences on web stores keys as "flutter.<key>" with a JSON value.
  storageKey: 'flutter.clothing_configurator_web_paid_v1',
  appPath: '/3D-Clothing-Configurator/app/',
  unlockCodes: ['SHIRT3D-WEB-2026', 'C3D-WEB-UNLOCK', 'C3D-ADMIN-786'],
  adminHashes: {
    'zub165@yahoo.com': '6ef937c819981c8764d467d258588b94bd7fc9ff64a9ed590ae19609647e9c3a',
    'admin': 'f138f07253dd1e82e4cf1ee90788004d0c7c7a7b3cb7207379d8468c1ab3d4f8'
  }
};
