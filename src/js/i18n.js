import config from '../../config/app.config.js';
import en from '../locales/en.js';
import ar from '../locales/ar.js';

const DICTIONARIES = { en, ar };
const SUPPORTED = Object.keys(DICTIONARIES);
const STORAGE_KEY = 'yallaa.lang';
const listeners = new Set();

let current = 'en';

function readSaved() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeSaved(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* storage can be blocked (private mode); the choice just won't persist */
  }
}

export function detectLang() {
  const saved = readSaved();
  if (SUPPORTED.includes(saved)) return saved;
  const browser = (navigator.language || '').toLowerCase();
  if (browser.startsWith('ar')) return 'ar';
  return SUPPORTED.includes(config.defaultLang) ? config.defaultLang : 'en';
}

export const getLang = () => current;

/** Translate a key, replacing {tokens} with values from `vars`. */
export function t(key, vars = {}) {
  const raw = DICTIONARIES[current][key] ?? DICTIONARIES.en[key] ?? key;
  return raw.replace(/\{(\w+)\}/g, (_, name) => (name in vars ? vars[name] : `{${name}}`));
}

export function applyTranslations(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });
  root.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    el.setAttribute('alt', t(el.dataset.i18nAlt));
  });
  if (root === document) document.title = t('pageTitle');
}

export function setLang(lang) {
  if (!SUPPORTED.includes(lang)) return;
  current = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  writeSaved(lang);
  applyTranslations();
  listeners.forEach((fn) => fn(lang));
}

export function onLangChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function initI18n() {
  setLang(detectLang());
}
