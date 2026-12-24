# Morse. — Text to Morse Code Translator, Decoder & Audio Converter

A free, multi-page Morse code website built with plain HTML, CSS and JavaScript. No frameworks and no build step. Each tool page is self-contained with embedded fonts and works offline; analytics, ads and IndexNow are wired in and stay off until IDs are configured.

**Live home page:** https://text-to-morse-code.github.io/
**Live Morse Code Audio Converter page:** https://text-to-morse-code.github.io/morse-code-audio-converter.html
**Privacy Policy:** https://text-to-morse-code.github.io/privacy-policy.html
**Terms & Conditions:** https://text-to-morse-code.github.io/terms-and-conditions.html
**Disclaimer:** https://text-to-morse-code.github.io/disclaimer.html

Hosted on GitHub Pages (branch `main` / root). Pages can also be opened directly in a browser.

## Tools

**Home page (`index.html`)**
- **Text to Morse code translator** — live conversion for A–Z, 0–9 and 18 punctuation marks, with copy, TXT download, WAV download, share links and URL parameters.
- **Morse code decoder** — switch to Morse → Text mode and translate dots and dashes back into readable text.
- **Morse code audio generator** — paste Morse code or plain text, preview the waveform, play real beeps, adjust speed (5–40 WPM), tone (350–900 Hz) and volume, and download a WAV file.
- **Flash light mode** — watch the signal on a flashing on-screen lamp.
- **Morse code chart** — 54 interactive tiles plus a plain 27-row table with all 54 character/code pairs.
- **History timeline** — how and when Morse code was invented (1832–today).
- **Guide + 30-question FAQ** — timing, WPM/PARIS, Farnsworth, numbers, ABCs, SOS variants, prosigns, common mistakes, privacy, audio converter vs generator and more. Includes a dofollow editorial link to the Monkey Typing speed test.

**Morse Code Audio Converter page (`morse-code-audio-converter.html`)**
- Upload a Morse code audio file (WAV, MP3, OGG, M4A, FLAC, AAC, WebM — up to 25 MB / 5 minutes) and convert the beeps into plain text.
- The audio plays automatically and the decoded plain text and Morse code are revealed in typing style, synced with each beep (pause, replay or seek to reveal the text at any point).
- Automatic tone/gap detection, dot-length estimation, estimated WPM, waveform preview with detected tones highlighted in amber plus a playback progress marker, copy and TXT download.
- Includes a "Try sample audio (SOS)" button, tips, how-it-works cards, 8 FAQs and full schema (WebApplication, HowTo, BreadcrumbList, FAQPage).

## Analytics, ads and IndexNow

- **`site-config.js`** — single place for your IDs: `ga4MeasurementId`, `adsensePublisherId`, `adsenseAutoAds` and optional manual `adsenseSlots`.
- **`site-tracking.js`** — loads GA4 and/or AdSense only when a valid ID is present. With empty IDs nothing third-party is requested. Manual ad containers (`.ad-slot[data-ad-slot]`) stay hidden until both a publisher ID and slot ID exist.
- **`ADS-SETUP.md`** — step-by-step guide for GA4, AdSense approval, `ads.txt`, ad slots, consent (EEA/UK) and verification.
- **IndexNow** — key file `3e28cd772b4dcbfd0620067dcab3b686.txt`, sender `scripts/indexnow.mjs`, and GitHub Action `.github/workflows/indexnow.yml` which submits every sitemap URL after pushes to `main`.

## Files

| File | Purpose |
|---|---|
| `index.html` | Home page: translator, decoder, audio generator, chart, history, guide and FAQ |
| `morse-code-audio-converter.html` | Separate page: upload Morse code audio → plain text |
| `privacy-policy.html` | Privacy Policy (data, cookies, GA4, AdSense, rights) |
| `terms-and-conditions.html` | Terms & Conditions |
| `disclaimer.html` | Disclaimer (accuracy, audio limits, no emergency advice, ads disclosure) |
| `site-config.js` | GA4 / AdSense IDs and ad slot configuration (empty = off) |
| `site-tracking.js` | Conditionally loads GA4 and AdSense, mounts ad slots |
| `ADS-SETUP.md` | Setup instructions for GA4, AdSense, ads.txt and IndexNow |
| `llms.txt` | Concise site description, alternate names, URLs and facts for AI assistants |
| `llms-full.txt` | Complete plain-text reference: chart, examples, 30 FAQ answers and policies |
| `3e28cd772b4dcbfd0620067dcab3b686.txt` | IndexNow key file |
| `scripts/indexnow.mjs` | Submits sitemap URLs to the IndexNow API |
| `.github/workflows/indexnow.yml` | Automatic IndexNow ping after pushes to `main` |
| `og-image.png` | 1200×630 social share image |
| `robots.txt` | Crawler rules |
| `sitemap.xml` | Sitemap with all five pages |
| `SEO-CHECKLIST.md` | On-page SEO checklist, keyword map and launch plan |
| `COMPETITOR-SEO-ANALYSIS.md` | Audit of the top 3 ranking pages and their weak points |

## Run locally

Open `index.html`, `morse-code-audio-converter.html` or any legal page in a modern browser. Fonts are embedded so pages work offline; `site-config.js` and `site-tracking.js` sit alongside them.

## Live SEO setup

- Canonical URLs: home, audio converter, privacy policy, terms and disclaimer under `https://text-to-morse-code.github.io/`.
- `og:url`, `og:image`, `twitter:image`, `sitemap.xml` (5 URLs), `robots.txt` and JSON-LD URLs use the live GitHub Pages URLs.
- Main `WebApplication` JSON-LD includes 20 alternate names (Text to Morse, Morse Code Converter, Morse Encoder, etc.) plus the short brand name.
- Legal pages each have a unique title, meta description, canonical, OG/Twitter tags, `WebPage` + `BreadcrumbList` JSON-LD, visible breadcrumbs and table of contents.
- Next: submit `https://text-to-morse-code.github.io/sitemap.xml` in Google Search Console and Bing Webmaster Tools (IndexNow notifies Bing on every push), then follow the plan in `SEO-CHECKLIST.md`.

## Keywords covered

`text to morse code`, `morse code audio converter`, `convert morse code audio to text`, `morse code decoder`, `morse code chart`, `morse code numbers`, `morse code abcs`, `translate morse code`, `morse code tools`, `sos in morse code`, `what's morse code for sos`, `s.o.s. morse code`, `sos en code morse`.
