/** Registers the service worker so the app shell works offline. */
export function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;

  const register = () => {
    navigator.serviceWorker.register('sw.js').catch(() => {
      /* Not fatal: the site still works without offline support. */
    });
  };

  if (document.readyState === 'complete') register();
  else window.addEventListener('load', register, { once: true });
}
