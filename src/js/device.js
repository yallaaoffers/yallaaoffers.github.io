/**
 * Detects what kind of device and browser is visiting.
 * Detection is best-effort: the install page always offers a fallback
 * so nobody is stuck if a guess is wrong.
 */
export function detectDevice() {
  const ua = navigator.userAgent || '';

  // iPadOS 13+ reports itself as a Mac, so check for touch support too.
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  const isAndroid = /Android/i.test(ua);

  const isStandalone =
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;

  // Browsers embedded inside other apps (Instagram, Facebook, TikTok, etc.)
  // and Android WebViews. These often cannot install anything.
  const isInApp =
    /FBAN|FBAV|Instagram|Snapchat|TikTok|Twitter|Line\/|MicroMessenger|WhatsApp|Telegram/i.test(ua) ||
    (isAndroid && /; wv\)/.test(ua));

  let browser = 'other';
  if (/Edg(e|A|iOS)?\//.test(ua)) browser = 'edge';
  else if (/Firefox|FxiOS/.test(ua)) browser = 'firefox';
  else if (/OPR\/|Opera/.test(ua)) browser = 'opera';
  else if (/Chrome|CriOS|Chromium/.test(ua)) browser = 'chrome';
  else if (/Safari/.test(ua)) browser = 'safari';

  return {
    isIOS,
    isAndroid,
    isDesktop: !isIOS && !isAndroid,
    isStandalone,
    isInApp,
    browser,
  };
}
