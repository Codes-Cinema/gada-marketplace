// The three Gada mobile apps, all on Google Play and the App Store.
// Riders and agents can only register in Gada Ride: there is no rider or agent
// sign-up on the website.
export const GADA_APPS = {
  marketplace: {
    name: 'Gada Marketplace',
    icon: '/images/apps/gada-marketplace.png',
    for: 'For customers',
    text: 'Order food, medicine and groceries, and track your deliveries.',
    android: 'https://play.google.com/store/apps/details?id=com.gadaclient',
    ios: 'https://apps.apple.com/ng/app/gada-marketplace/id6578457399',
  },
  ride: {
    name: 'Gada Ride',
    icon: '/images/apps/gada-ride.png',
    for: 'For riders and agents. Register only in this app.',
    text: 'Riders and agents register only in this app, not on the website.',
    android: 'https://play.google.com/store/apps/details?id=com.gadamobilepilot',
    ios: 'https://apps.apple.com/ng/app/gada-ride/id6578456807',
  },
  vendor: {
    name: 'Gada Vendor',
    icon: '/images/apps/gada-vendor.png',
    for: 'For stores',
    text: 'Manage your store, menu and orders from your phone.',
    android: 'https://play.google.com/store/apps/details?id=com.gadatech.vendor',
    ios: 'https://apps.apple.com/ng/app/gada-vendor/id6850875448',
  },
};

export const GADA_APP_LIST = [GADA_APPS.marketplace, GADA_APPS.ride, GADA_APPS.vendor];
