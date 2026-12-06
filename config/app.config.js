/**
 * Yallaa Offers: the one file you edit for day-to-day changes.
 *
 * Note: manifest.webmanifest (app name, colors, icons) is a separate static
 * file because browsers read it directly. Change it there if you rename the app.
 */
export default Object.freeze({
  // Where the Shop button and the installed home screen icon send people.
  storeUrl: 'https://s.noon.com/mMO8eLsaR00',

  brand: Object.freeze({
    name: 'Yallaa Offers',
    poweredBy: 'Noon',
  }),

  // Promo code shown on the install page (matches your store banner).
  // Set enabled to false when the campaign ends.
  promo: Object.freeze({
    enabled: true,
    code: 'YDEC',
    cashbackAed: 75,
  }),

  // How long the launch screen shows the logo before opening the store.
  launchDelayMs: 900,

  // How long to wait for the browser's native install prompt before
  // showing manual "Add to Home Screen" instructions instead.
  installPromptWaitMs: 1500,

  // Used when the visitor's browser language is not Arabic and they have not
  // chosen a language yet. Allowed values: 'en' or 'ar'.
  defaultLang: 'en',
});
