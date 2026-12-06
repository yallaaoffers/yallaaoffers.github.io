import { t } from './i18n.js';

const SVG_OPEN =
  '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false">';

// Constant, trusted markup only. Nothing user-supplied is ever inserted here.
const ICONS = {
  share: `${SVG_OPEN}<path d="M12 15V3M8 7l4-4 4 4"/><path d="M7 11H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-1"/></svg>`,
  add: `${SVG_OPEN}<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg>`,
  done: `${SVG_OPEN}<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.6 2.6L16 9.7"/></svg>`,
};

const IOS_STEPS = [
  { icon: 'share', key: 'iosStep1' },
  { icon: 'add', key: 'iosStep2' },
  { icon: 'done', key: 'iosStep3' },
];

/** Builds the numbered "Add to Home Screen" steps for iPhone and iPad. */
export function renderIosGuide(container) {
  const items = IOS_STEPS.map((step, index) => {
    const li = document.createElement('li');
    li.className = 'step';

    const number = document.createElement('span');
    number.className = 'step-num';
    number.textContent = String(index + 1);
    number.setAttribute('aria-hidden', 'true');

    const icon = document.createElement('span');
    icon.className = 'step-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = ICONS[step.icon];

    const text = document.createElement('span');
    text.className = 'step-text';
    text.textContent = t(step.key);

    li.append(number, icon, text);
    return li;
  });
  container.replaceChildren(...items);
}
