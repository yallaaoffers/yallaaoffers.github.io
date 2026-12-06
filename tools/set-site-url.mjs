/**
 * Sets the public address used in the WhatsApp link preview.
 *
 *   node tools/set-site-url.mjs https://yallaaoffers.github.io/
 *
 * Safe to run more than once. Needs Node.js only (no packages).
 */
import { readFileSync, writeFileSync } from 'node:fs';

const url = process.argv[2];
if (!url || !/^https:\/\/[^\s"]+\/$/.test(url)) {
  console.error('Usage: node tools/set-site-url.mjs https://your-site.example/');
  console.error('The address must start with https:// and end with a slash.');
  process.exit(1);
}

const file = new URL('../index.html', import.meta.url);
const set = (html, attr, name, value) =>
  html.replace(new RegExp(`(<meta ${attr}="${name}" content=")[^"]*(")`), `$1${value}$2`);

let html = readFileSync(file, 'utf8');
html = set(html, 'property', 'og:url', url);
html = set(html, 'property', 'og:image', `${url}assets/og-image.png`);
html = set(html, 'name', 'twitter:image', `${url}assets/og-image.png`);
writeFileSync(file, html);

console.log(`Done. Link preview now points to ${url}`);
