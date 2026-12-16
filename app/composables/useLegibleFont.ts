/**
 * Loads Atkinson Hyperlegible Next, the body font of the V2 web pages (`font-legible`).
 * The default layout only loads Outfit and DM Sans.
 */
export function useLegibleFont() {
  useHead({
    link: [
      {
        key: 'font-legible',
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;500;600;700&display=swap',
      },
    ],
  })
}
