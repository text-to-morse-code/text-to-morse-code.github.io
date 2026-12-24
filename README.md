# Morse. — Text to Morse Code Translator, Decoder & Audio Converter

A free, multi-page Morse code website built with plain HTML, CSS and JavaScript. No frameworks and no build step. Each page is self-contained with embedded fonts; clean directory URLs (`/about-us/`, `/morse-code-audio-converter/` …) are used throughout, and old `.html` URLs redirect automatically.

**Live home page:** https://text-to-morse-code.github.io/
**Live Morse Code Audio Converter page:** https://text-to-morse-code.github.io/morse-code-audio-converter/
**About Us:** https://text-to-morse-code.github.io/about-us/
**Privacy Policy:** https://text-to-morse-code.github.io/privacy-policy/
**Terms & Conditions:** https://text-to-morse-code.github.io/terms-and-conditions/
**Disclaimer:** https://text-to-morse-code.github.io/disclaimer/

Hosted on GitHub Pages (branch `main` / root).

## Tools

**Home page (`index.html`)**
- **Text to Morse code translator** — live conversion for A–Z, 0–9 and 18 punctuation marks, with copy, TXT download, WAV download, share links and URL parameters.
- **Morse code decoder** — switch to Morse → Text mode and translate dots and dashes back into readable text.
- **Morse code audio generator** — paste Morse code or plain text, preview the waveform, play real beeps, adjust speed (5–40 WPM), tone (350–900 Hz) and volume, and download a WAV file.
- **Flash light mode** — watch the signal on a flashing on-screen lamp.
- **Morse code chart** — 54 interactive tiles plus a plain 27-row table with all 54 character/code pairs.
- **History timeline** — how and when Morse code was invented (1832–today).
- **Guide + 30-question FAQ** — timing, WPM/PARIS, Farnsworth, numbers, ABCs, SOS variants, prosigns, common mistakes, privacy, audio converter vs generator and more. Includes a dofollow editorial link to the Monkey Typing speed test woven into the existing WPM paragraph.

**Morse Code Audio Converter page (`morse-code-audio-converter/index.html`)**
- Upload a Morse code audio file (WAV, MP3, OGG, M4A, FLAC, AAC, WebM — up to 25 MB / 5 minutes) and convert the beeps into plain text.
- The audio plays automatically and the decoded plain text and Morse code are revealed in typing style, synced with each beep (pause, replay or seek to reveal the text at any point).
- Automatic tone/gap detection, dot-length estimation, estimated WPM, waveform preview with detected tones highlighted in amber plus a playback progress marker, copy and TXT download.
- Includes a "Try sample audio (SOS)" button, tips, how-it-works cards, 8 FAQs and full schema (WebApplication, HowTo, BreadcrumbList, FAQPage).

## Clean URLs

- Home stays at `/`; `/index.html` is normalised client-side to `/` and the canonical always points to `/`.
- Every subpage lives at `/<slug>/` with its own `index.html` and self-referencing trailing-slash canonical.
- Internal links are relative clean URLs (`../`, `../about-us/`, `../#tool`); the header/footer logo always loads the clean root `/`.
- Old root `.html` files (`morse-code-audio-converter.html`, `about-us.html`, `privacy-policy.html`, `terms-and-conditions.html`, `disclaimer.html`) are lightweight redirect stubs with `noindex`, canonical to the clean URL, a meta refresh and a JS redirect that preserves `?query` and `#hash`.

## Analytics, ads and IndexNow

- **`site-config.js`** — single place for IDs: `ga4MeasurementId` (**`G-6T2DVHLLBP`**), `gtmContainerId` (**`GTM-55L2NL8Z`**), `adsensePublisherId` (empty until AdSense approval), `adsenseAutoAds`, optional manual `adsenseSlots`, and `forceTracking` (false by default; localhost / `127.0.0.1` / `file://` never send hits).
- **`site-tracking.js`** — loads Google Tag Manager (`gtm.js?id=GTM-55L2NL8Z` + `gtm.start` dataLayer event) and GA4 (`gtag.js?id=G-6T2DVHLLBP` + config) only when valid IDs are present, loads AdSense only when a valid `ca-pub-…` ID is present, mounts manual ad units only for configured slots, exposes `window.morseTrack()`, and never breaks the tools if scripts are blocked. All 6 pages also include the GTM `<noscript>` fallback.
- **Google Search Console verification** — `<meta name="google-site-verification" content="SHiXDtI53SYYm8fTX3sc0krsWfOMtBkuvkVCVTslmsc">` is in the `<head>` of all 6 pages.
- **`ADS-SETUP.md`** — step-by-step guide for GA4 verification, AdSense approval, `ads.txt`, ad slots, consent (EEA/UK) and IndexNow.
- **IndexNow** — key file `3e28cd772b4dcbfd0620067dcab3b686.txt`, sender `scripts/indexnow.mjs` (reads all 6 sitemap URLs), and GitHub Action `.github/workflows/indexnow.yml` which submits every sitemap URL after relevant pushes to `main`.

## Files

| File | Purpose |
|---|---|
| `index.html` | Home page: translator, decoder, audio generator, chart, history, guide and FAQ (canonical `/`) |
| `morse-code-audio-converter/index.html` | Clean URL `/morse-code-audio-converter/`: upload Morse audio → plain text |
| `about-us/index.html` | Clean URL `/about-us/`: story, tools, principles, editorial standards, contact |
| `privacy-policy/index.html` | Clean URL `/privacy-policy/`: Privacy Policy (data, GA4, AdSense, rights) |
| `terms-and-conditions/index.html` | Clean URL `/terms-and-conditions/`: Terms & Conditions |
| `disclaimer/index.html` | Clean URL `/disclaimer/`: Disclaimer |
| `*.html` (root stubs) | Redirects for the old `.html` URLs to the clean directories |
| `site-config.js` | GA4 / GTM / AdSense IDs, `forceTracking` and ad slot configuration |
| `site-tracking.js` | Conditionally loads GA4 and AdSense, mounts ad slots, skips local previews |
| `ADS-SETUP.md` | Setup instructions for GA4, AdSense, ads.txt and IndexNow |
| `llms.txt` | Concise AI reference: alternate names, clean URLs, facts and policies |
| `llms-full.txt` | Complete plain-text reference: chart, examples, 30 FAQ answers, About and policies |
| `3e28cd772b4dcbfd0620067dcab3b686.txt` | IndexNow key file |
| `scripts/indexnow.mjs` | Submits all sitemap URLs to the IndexNow API |
| `.github/workflows/indexnow.yml` | Automatic IndexNow ping after relevant pushes to `main` |
| `og-image.png` | 1200×630 social share image |
| `robots.txt` | Crawler rules |
| `sitemap.xml` | Sitemap with all six clean URLs |
| `SEO-CHECKLIST.md` | On-page SEO checklist, keyword map and launch plan |
| `COMPETITOR-SEO-ANALYSIS.md` | Audit of the top 3 ranking pages and their weak points |

## Run locally

Open `index.html` directly in a modern browser for the home tool, or serve the folder with any static server (for example `npx serve .` or `python -m http.server 8000`) to test clean-URL navigation such as `/about-us/` and `/morse-code-audio-converter/`. Fonts and tool code are embedded, so the tools keep working offline; analytics and ads are skipped on localhost and `file://`.

## Live SEO setup

- Canonical URLs: `/`, `/morse-code-audio-converter/`, `/about-us/`, `/privacy-policy/`, `/terms-and-conditions/`, `/disclaimer/` — all under `https://text-to-morse-code.github.io/`.
- `og:url`, `og:image`, `twitter:image`, `sitemap.xml` (6 clean URLs), `robots.txt` and JSON-LD URLs use the live GitHub Pages URLs.
- Main `WebApplication` JSON-LD includes 20 alternate names plus `"Morse."`.
- About + legal pages each have a unique title, meta description, canonical, OG/Twitter tags, `AboutPage`/`WebPage` + `BreadcrumbList` JSON-LD, visible breadcrumbs and table of contents.
- Search Console verification meta tag is live on all pages; submit `https://text-to-morse-code.github.io/sitemap.xml` in Google Search Console and Bing Webmaster Tools (IndexNow notifies Bing on every relevant push), then follow the plan in `SEO-CHECKLIST.md`.

## Keywords covered

`text to morse code`, `morse code audio converter`, `convert morse code audio to text`, `morse code decoder`, `morse code chart`, `morse code numbers`, `morse code abcs`, `translate morse code`, `morse code tools`, `sos in morse code`, `what's morse code for sos`, `s.o.s. morse code`, `sos en code morse`.
