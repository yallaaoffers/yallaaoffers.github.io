/**
 * Entry script for launch.html, the page the installed home screen icon opens.
 * Shows the logo briefly, then sends the visitor to the Noon store.
 *
 * Add ?stay=1 to the URL to see this page without redirecting (useful for testing).
 */
import config from '../../config/app.config.js';
import { initI18n } from './i18n.js';
import { registerServiceWorker } from './sw-register.js';

const $ = (selector) => document.querySelector(selector);

function openStore() {
  // replace() keeps this splash page out of the history, so Back doesn't bounce.
  location.replace(config.storeUrl);
}

function showOffline() {
  $('#launch-loading').hidden = true;
  $('#launch-offline').hidden = false;
  window.addEventListener('online', openStore, { once: true });
}

function start() {
  initI18n();

  const fallback = $('#launch-link');
  fallback.href = config.storeUrl;

  $('#retry-btn').addEventListener('click', () => location.reload());
  registerServiceWorker();

  const stay = new URLSearchParams(location.search).get('stay') === '1';
  if (stay) return;

  if (navigator.onLine === false) {
    showOffline();
    return;
  }
  setTimeout(openStore, config.launchDelayMs);
}

start();
