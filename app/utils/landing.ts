/** In-page anchors linked from the header navigation, in display order (the rules page link sits before `faq`). */
export const LANDING_NAV = ['how-it-works', 'meepy', 'tonight', 'pricing', 'faq'] as const

// TODO: replace with the real App Store / Play Store URLs once the apps are published.
export const STORE_LINKS = { ios: '#', android: '#' } as const

/**
 * Download QR code as rows of 21 modules (`1` = dark), copied from the design.
 * TODO: it is a placeholder that does not scan: replace it with a code for the store link once the apps are
 * published (it is only shown when `storesEnabled` is on).
 */
export const DOWNLOAD_QR = [
  '111111101010011111111',
  '110010100101001010011',
  '111111100011001111101',
  '101110100000001011101',
  '101110101100011011111',
  '100101101010011100101',
  '111111100101001111111',
  '110001100011000110001',
  '000000000000000000000',
  '000110001100011000110',
  '100101001010010100101',
  '010010100101001010010',
  '110001100011000110001',
  '000000000000000000000',
  '111111101100011000110',
  '100101101010010100101',
  '111110100101001010010',
  '111111100011000110001',
  '101110100000000000000',
  '100110101100011000110',
  '111111101010010100101',
] as const
