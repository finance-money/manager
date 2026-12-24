/** One place for the app's name and store link, so a rename is a one-line change. */
export const APP = {
  shortName: 'Fimono',
  name: 'Fimono: Money Manager',
  plusName: 'Fimono Plus',
  appStoreId: '6802087186',
  appStoreUrl: 'https://apps.apple.com/app/id6802087186',
  supportEmail: 'capydev.sys@outlook.com',
} as const;

/**
 * The store link with a campaign name, so App Store Connect (Analytics,
 * Campaigns) can tell which page a download came from.
 */
export function appStoreLink(campaign: 'fimono-web' | 'fimono-ph'): string {
  return `https://apps.apple.com/app/apple-store/id${APP.appStoreId}?pt=129038282&ct=${campaign}&mt=8`;
}
