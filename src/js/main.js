import config from '../../config/app.config.js';
import { initI18n, setLang, getLang, onLangChange, t } from './i18n.js';
import { detectDevice } from './device.js';
import { createInstallController } from './install.js';
import { renderIosGuide } from './guide.js';
import { copyText, debounceKey } from './utils.js';
import { registerServiceWorker } from './sw-register.js';

const $ = (selector) => document.querySelector(selector);

const device = detectDevice();
const installer = createInstallController();

let waitedForPrompt = false;
let justInstalled = false;

/** Decides which install panel to show for this visitor. */
function resolveInstallState() {
  if (justInstalled) return { state: 'justInstalled' };
  if (device.isStandalone) return { state: 'standalone' };
  if (installer.canPrompt) return { state: 'prompt' };
  if (device.isIOS) return { state: 'ios' };
  if (!waitedForPrompt) return { state: 'checking' };
  if (device.isAndroid) return { state: 'manual', key: 'manualAndroid' };
  if (device.browser === 'firefox') return { state: 'manual', key: 'unsupported' };
  if (device.browser === 'safari') return { state: 'manual', key: 'manualSafariDesktop' };
  return { state: 'manual', key: 'manualDesktop' };
}

function renderInstall() {
  const { state, key } = resolveInstallState();

  // Already running as an installed app: no need to ask again.
  $('#install-card').hidden = state === 'standalone';

  document.querySelectorAll('[data-panel]').forEach((panel) => {
    panel.hidden = panel.dataset.panel !== state;
  });

  if (state === 'manual') $('#manual-text').textContent = t(key);
  if (state === 'prompt') {
    $('#install-btn-label').textContent = t(device.isDesktop ? 'installBtnDesktop' : 'installBtn');
  }
  if (state === 'ios') renderIosGuide($('#ios-steps'));

  $('#inapp-note').hidden = !(device.isInApp && !device.isStandalone);
}

function renderPromo() {
  const promo = config.promo;
  const box = $('#promo');
  box.hidden = !promo?.enabled;
  if (!promo?.enabled) return;
  $('#promo-code').textContent = promo.code;
  $('#promo-text').textContent = t('promoText', { amount: promo.cashbackAed });
  $('#promo-hint').textContent = t('copyCode');
}

function renderLangToggle() {
  $('#lang-toggle').textContent = t('langToggle');
}

function renderAll() {
  renderLangToggle();
  renderPromo();
  renderInstall();
}

function bindEvents() {
  $('#shop-btn').href = config.storeUrl;

  $('#lang-toggle').addEventListener('click', () => {
    setLang(getLang() === 'ar' ? 'en' : 'ar');
  });

  $('#install-btn').addEventListener('click', async () => {
    await installer.prompt();
    renderInstall();
  });

  $('#promo-code').addEventListener('click', async () => {
    const ok = await copyText(config.promo.code);
    if (!ok) return;
    $('#promo-hint').textContent = t('copied');
    debounceKey('promo', () => ($('#promo-hint').textContent = t('copyCode')), 1800);
  });

  $('#copy-link').addEventListener('click', async () => {
    const ok = await copyText(location.href.split('#')[0]);
    if (!ok) return;
    $('#copy-link-label').textContent = t('linkCopied');
    debounceKey('link', () => ($('#copy-link-label').textContent = t('copyLink')), 2500);
  });

  installer.on((event) => {
    if (event === 'installed') justInstalled = true;
    renderInstall();
  });

  onLangChange(renderAll);
}

function start() {
  initI18n();
  bindEvents();
  renderAll();

  // The native prompt event arrives shortly after load. Until then show nothing
  // (instead of flashing manual instructions that may turn out to be unnecessary).
  setTimeout(() => {
    waitedForPrompt = true;
    renderInstall();
  }, config.installPromptWaitMs);

  registerServiceWorker();
}

start();
