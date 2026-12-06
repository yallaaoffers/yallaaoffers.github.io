# Yallaa Offers: install page and home screen app

A small, self-contained web app (PWA). You share one link on WhatsApp. People can shop right away,
or add Yallaa Offers to their home screen. The home screen icon then opens your Noon store.

No servers, databases, API keys, accounts, build tools or paid services. Plain HTML, CSS and
JavaScript, hosted as static files.

## How it works

1. **`index.html`** is the link you share. It shows the logo, the promo code, a **Shop** button, and an
   **Add to Home Screen** section that adapts to the visitor's device.
2. **`launch.html`** is what the home screen icon opens. It shows the logo briefly, then opens your Noon store.
3. **`sw.js`** (service worker) caches this site's own files so it opens instantly and works offline.
   It never touches Noon pages.

## Folder structure

```
yallaa-offers/
├── index.html               Install page (the link you share)
├── launch.html              Opened by the home screen icon; redirects to Noon
├── offline.html             Shown if there is no internet and nothing is cached
├── manifest.webmanifest     App name, colors, icons, start page
├── sw.js                    Service worker (offline support)
├── config/app.config.js     Store link, promo code, timings (the file you edit)
├── src/
│   ├── js/                  main.js (install page), redirect.js (launch page),
│   │                        i18n.js, device.js, install.js, guide.js, utils.js, sw-register.js
│   ├── locales/             en.js, ar.js (all English and Arabic text)
│   └── css/                 base.css, install.css, launch.css
├── assets/                  icons/ (all icon sizes) and og-image.png (WhatsApp preview)
└── tools/set-site-url.mjs   Sets the link-preview address after deployment
```

## Everyday changes

| I want to change… | Edit |
|---|---|
| Store link, promo code, cashback amount, turn the promo off | `config/app.config.js` |
| Any wording, English or Arabic | `src/locales/en.js` and `src/locales/ar.js` |
| Colors | the `:root` block at the top of `src/css/base.css` |
| App name or home screen label | `manifest.webmanifest` |

If you change the store link, also update the plain link inside `<noscript>` at the bottom of `index.html`
(used only by browsers with JavaScript turned off).

After you change files that people may already have cached, open `sw.js` and change
`const VERSION = 'v1'` to `'v2'` (then `'v3'` and so on). That makes everyone's phone pick up the update.

## Deploy for free (GitHub Pages)

1. Create a free account at github.com. Your username becomes part of the web address.
2. Click **New repository**. Name it exactly `YOURUSERNAME.github.io` (for example `yallaaoffers.github.io`),
   set it to **Public**, and create it.
3. Click **uploading an existing file** and drag in **everything inside** the `yallaa-offers` folder
   (including the `.nojekyll` file and the `assets`, `config`, `src` and `tools` folders). Click **Commit changes**.
4. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**,
   folder **/(root)**, and Save.
5. After a minute or two your site is live at `https://YOURUSERNAME.github.io/`.
6. Set the link preview address (see below), then upload the updated `index.html` again.

Other free options work the same way (upload the folder as is): Cloudflare Pages (`*.pages.dev`) and
Netlify (`*.netlify.app`). Everything uses relative paths, so it also works from a sub-folder address.

### Link preview for WhatsApp

WhatsApp needs the full web address inside `index.html`. Replace the `YOUR-SITE.example` address in the
three lines `og:url`, `og:image` and `twitter:image`, or run (needs Node.js):

```
node tools/set-site-url.mjs https://YOURUSERNAME.github.io/
```

WhatsApp remembers previews for a while. If you change the image later, test with a fresh link
(for example add `?v=2` to the end).

## Try it on your computer first

Browsers only run service workers from a web address, so double-clicking `index.html` is not enough.
In the project folder run:

```
python3 -m http.server 8080
```

Then open `http://localhost:8080`. (Add `?stay=1` to `launch.html` to view it without redirecting.)

## Test checklist (use real phones)

- **Android Chrome:** the "Add to Home Screen" button appears and shows the native prompt; the icon lands on the
  home screen; tapping it shows the logo, then opens the store.
- **iPhone Safari:** the 3-step guide shows; the icon appears with the logo; tapping it opens the store.
- **iPhone, link opened from WhatsApp:** the guide's "Copy page link" button lets people continue in Safari.
- **Desktop Chrome/Edge:** "Install on this computer" works; the app opens in its own window.
- **Offline:** turn on airplane mode and open the installed icon. You should see the offline message,
  not a blank error.
- **Arabic:** tap the language button; text switches and the layout flips right-to-left.
- **Shop button** and **promo code copy** both work.

## Good to know

- **Installing is always the visitor's choice.** No website can place an icon on a phone silently.
  That is why the Shop button comes first and the install section is optional.
- **The icon opens a launch page that redirects to Noon.** Noon pages cannot be embedded inside this app,
  so the store opens in the phone's browser view. If the visitor has the Noon app, their phone may open it there.
- **No push notifications and no analytics.** Both depend on outside services, so they are left out to keep the
  project fully self-contained. Your Noon affiliate dashboard shows clicks and orders. A self-hosted visit counter
  can be added later as a separate backend.
- **Affiliate wording:** the page says it is an independent affiliate store, not an official Noon app.
  Please check Noon's affiliate terms about using the name "Noon" ("Powered by Noon") and keep your
  logo as it is (it does not use Noon's logo).
