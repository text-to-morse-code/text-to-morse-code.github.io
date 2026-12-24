# Analytics, Ads and IndexNow setup

Everything is wired and waiting for your real IDs. **No third-party script loads while its ID is empty**, so the site stays fast and the automated tests keep passing until you add IDs.

## 1. Google Analytics 4 (GA4) — configured

GA4 is already live with measurement ID **`G-6T2DVHLLBP`** in `site-config.js`:

```js
ga4MeasurementId: "G-6T2DVHLLBP",
forceTracking: false,
```

- Every page (home `/`, `/morse-code-audio-converter/`, `/about-us/`, `/privacy-policy/`, `/terms-and-conditions/`, `/disclaimer/`) loads `site-config.js` and `site-tracking.js`, so GA4 turns on everywhere at once on the production domain.
- **Local previews are excluded:** `localhost`, `127.0.0.1` and `file://` never send hits unless you set `forceTracking: true` temporarily.
- **Verify:** open https://text-to-morse-code.github.io/ in a normal browser, then check GA4 → **Reports → Realtime** (you should see one active user and page views for `/`, `/morse-code-audio-converter/`, `/about-us/` etc.). You can also use the Google Tag Assistant extension.
- To change the property later, update `ga4MeasurementId` and redeploy.

Optional event tracking is available through `window.morseTrack(name, params)` in `site-tracking.js` if you want to add custom conversion events later.

## 1b. Google Tag Manager (configured)

GTM container **`GTM-55L2NL8Z`** is configured in `site-config.js` (`gtmContainerId`) and loaded by `site-tracking.js` on the production domain only:

- `site-tracking.js` pushes `{ 'gtm.start': Date.now(), event: 'gtm.js' }` to `dataLayer` and injects `https://www.googletagmanager.com/gtm.js?id=GTM-55L2NL8Z`.
- Every page also has the standard GTM `<noscript>` iframe (`ns.html?id=GTM-55L2NL8Z`) right after `<body>`.
- **Avoid double pageviews:** this site loads GA4 directly with `G-6T2DVHLLBP`. If you also add a Google Analytics 4 tag for the same measurement ID inside the GTM container, each page view can be counted twice. Use GTM for other tags (or remove the direct GA4 ID from `site-config.js` if you prefer to load GA4 only through GTM).
- Local previews skip GTM along with GA4/AdSense unless `forceTracking: true`.

## 1c. Google Search Console verification

The verification meta tag is already in the `<head>` of all six pages:

```html
<meta name="google-site-verification" content="SHiXDtI53SYYm8fTX3sc0krsWfOMtBkuvkVCVTslmsc">
```

In Google Search Console add a **URL-prefix** property for `https://text-to-morse-code.github.io/` (the HTML tag method is already satisfied after deploy), then submit `https://text-to-morse-code.github.io/sitemap.xml`.

## 2. Google AdSense (ads)

1. Apply at [Google AdSense](https://adsense.google.com/) using `https://text-to-morse-code.github.io/`.
2. Once approved, open **AdSense → Account → Settings → Account information** and copy your **Publisher ID** (looks like `ca-pub-1234567890123456`).
3. Open `site-config.js` and set:

```js
adsensePublisherId: "ca-pub-1234567890123456",
adsenseAutoAds: true, // Auto ads: AdSense places ads automatically
```

4. With Auto ads enabled, the AdSense script is loaded on every page and AdSense can place ads across the site. You can turn Auto ads on or off in the AdSense dashboard as well.
5. **Fixed ad slots (optional):** the pages contain hidden containers for manual display ads:

   | Container key | Where it appears |
   | --- | --- |
   | `homeTop` | Home page, after the Audio Generator |
   | `homeMid` | Home page, between History and Guide |
   | `homeBottom` | Home page, after the Guide / FAQ |
   | `converterTop` | Audio converter, after the upload tool |
   | `converterBottom` | Audio converter, after the FAQ |
   | `legalBottom` | Privacy, Terms and Disclaimer pages, after the content |

   Create a **Display ad** unit in AdSense for each placement, copy its `data-ad-slot` number, and paste it into `adsenseSlots` in `site-config.js`:

   ```js
   adsenseSlots: {
     homeTop: "1234567890",
     homeMid: "",
     homeBottom: "",
     converterTop: "",
     converterBottom: "",
     legalBottom: ""
   }
   ```

   A slot stays hidden (no empty gap, no layout shift) until it has both a publisher ID and a slot ID. Ads are labelled "Advertisement".

6. **`ads.txt` (required by AdSense):** create a file named `ads.txt` in the project root. Replace `pub-1234567890123456` with your publisher ID **without** the `ca-` prefix:

   ```text
   google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0
   ```

   It will be served at `https://text-to-morse-code.github.io/ads.txt`. Verify it in AdSense → **Sites → ads.txt** after deploying.

7. **Consent (EEA, UK and Switzerland):** Google requires a certified Consent Management Platform (CMP) for ads in these regions. Enable a Google-certified CMP (for example, the consent message under AdSense → **Privacy & messaging**) before serving personalised ads there. The Privacy Policy already explains analytics/ad cookies, Google Ads Settings opt-out and consent withdrawal.
8. Verify with Chrome DevTools → Network: `gtm.js?id=GTM-55L2NL8Z` and `gtag/js?id=G-6T2DVHLLBP` load on production; `adsbygoogle.js?client=ca-pub-...` loads only after the AdSense ID is filled in. Ad blockers may hide ad slots, which is expected and does not break the tools.

## 3. IndexNow (instant indexing for Bing, Yandex, Seznam, Naver…)

IndexNow is already configured:

- **Key file:** `3e28cd772b4dcbfd0620067dcab3b686.txt` (served at `https://text-to-morse-code.github.io/3e28cd772b4dcbfd0620067dcab3b686.txt`).
- **Sender script:** `scripts/indexnow.mjs` reads every `<loc>` from `sitemap.xml` (6 clean URLs) and POSTs them to `https://api.indexnow.org/indexnow` with the key and `keyLocation`.
- **GitHub Action:** `.github/workflows/indexnow.yml` runs automatically after pushes to `main` that change `index.html`, any clean-URL page (`*/index.html`) or `sitemap.xml`, waits 75 seconds for GitHub Pages to publish, then submits all sitemap URLs. You can also trigger it manually from the **Actions** tab (`IndexNow` → **Run workflow**).

Manual submission from your machine (after the site is live):

```bash
node scripts/indexnow.mjs
# dry run — prints the payload without sending:
INDEXNOW_DRY_RUN=1 node scripts/indexnow.mjs
```

A successful request returns HTTP `200` or `202`. New or updated URLs from `sitemap.xml` are submitted automatically on every relevant push.

## 4. Search Console reminders

- Google Search Console: add `https://text-to-morse-code.github.io/` (domain or URL-prefix property) and submit `https://text-to-morse-code.github.io/sitemap.xml`.
- Bing Webmaster Tools: add the site and submit the same sitemap (IndexNow also notifies Bing).
- After the clean-URL pages and new markup are live, request indexing for the home page, `/morse-code-audio-converter/`, `/about-us/`, `/privacy-policy/`, `/terms-and-conditions/` and `/disclaimer/`.
