/**
 * Wraps the browser's native install prompt (Chrome, Edge, Samsung Internet,
 * Android browsers). iOS Safari has no such prompt; see guide.js for that.
 *
 * An inline script in index.html stores an early event in window.__yallaaBIP
 * in case the browser fires it before this module has loaded.
 */
export function createInstallController() {
  let deferred = window.__yallaaBIP || null;
  const subscribers = new Set();

  const emit = (event) => subscribers.forEach((fn) => fn(event));

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferred = e;
    emit('available');
  });

  window.addEventListener('appinstalled', () => {
    deferred = null;
    emit('installed');
  });

  return {
    get canPrompt() {
      return Boolean(deferred);
    },

    /** Shows the native prompt. Resolves to 'accepted', 'dismissed' or 'unavailable'. */
    async prompt() {
      if (!deferred) return 'unavailable';
      const event = deferred;
      deferred = null; // a prompt event can only be used once
      event.prompt();
      try {
        const { outcome } = await event.userChoice;
        return outcome;
      } catch {
        return 'dismissed';
      }
    },

    on(fn) {
      subscribers.add(fn);
      return () => subscribers.delete(fn);
    },
  };
}
