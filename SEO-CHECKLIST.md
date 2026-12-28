# SEO Checklist & Launch Plan — "text to morse code"

Target keyword (home page): **text to morse code**
Secondary tool keyword (separate page): **morse code audio converter** → `morse-code-audio-converter/`
Keyword cluster (from the 24 Dec 2026 keyword list): sos en code morse, what's morse code for sos, morse code chart, morse code decoder, morse code numbers, translate morse code, morse code abcs, morse code tools, s.o.s. morse code, text to morse code.
Other supporting terms: text to morse code translator, convert text to morse code, text to morse code converter, English to Morse code, Morse code generator, Morse code with sound, Morse code alphabet, text to Morse code decoder.

Companion document: `COMPETITOR-SEO-ANALYSIS.md` (audit of the current top 3 pages and their weak points).

## 1. Done on-page

**Keyword & metadata**
- [x] Title (57 chars): `Text to Morse Code Translator — Audio Generator & Decoder` — primary keyword first.
- [x] Meta description (143 chars): `Convert text to Morse code, generate Morse audio, or upload audio with the Morse code audio converter. Decode Morse, copy, download WAV or TXT.`
- [x] Single bold H1 (Manrope 800, centered) with the exact keyword: **Text to Morse Code Translator** — the old eyebrow, lead paragraph, check-list and right-side poster illustration were removed from the hero.
- [x] Short AI-friendly description under the H1 (`#hero-description`): "Free text to Morse code translator, Morse code decoder and audio generator. Type a message to hear it, flash it, and download WAV or TXT — instantly in your browser."
- [x] Keyword-rich H2s: **Text to Morse code & Morse code decoder.**, **Morse Code Audio Generator.**, **Morse code chart, decoded.**, **How Morse code was invented.**, **Text to Morse Code, explained.**
- [x] Home links to the separate audio-converter page in the top nav, an audio cross-link banner ("Convert audio to text") and the footer; the home audio tool is clearly named **Morse Code Audio Generator** to avoid keyword cannibalisation.
- [x] All 12 target keywords used naturally in headings, guide copy, FAQ questions/answers, table captions and schema — no stuffing (see keyword map below).
- [x] `meta robots: index, follow, max-image-preview:large, max-snippet:-1`.
- [x] Open Graph + Twitter card tags + `og:image` (`og-image.png`, 1200×630).

**Content (original, written for this page)**
- [x] **Morse Code Audio Generator section (`#audio`)**: dedicated tool that converts Morse code (or plain text) into beep audio, with a live waveform preview, Play/Stop, speed 5–40 WPM, tone 350–900 Hz, volume, and WAV download. Includes its own H2, description paragraph and 2 FAQs.
- [x] **History section (`#history`)**: "How Morse code was invented." — a short-answer intro (Samuel F. B. Morse, Alfred Vail, Joseph Henry, 1832 idea, 1837 patent caveat, 24 May 1844 "What hath God wrought", 1865 Paris standard) plus an 8-entry timeline (1832, 1837, 1838, 1844, 1865, 1901–1908, 1912, Today) and a quick-facts list.
- [x] **Quick summary box** at the top of the guide (AI Overviews / featured-snippet friendly): defines text to Morse code, gives the SOS example and lists the tool's main abilities.
- [x] **13-section guide (~1,740 words incl. quick summary)** + **30-question FAQ (~1,720 words)**: definition, how-to, Morse code decoder, timing/WPM/PARIS/Farnsworth/Wordsworth, Morse code numbers strip (0–9), Morse code ABCs strip (A–Z), 8 examples, full chart table, common mistakes, SOS in Morse code + prosigns/ham shorthand, International vs American Morse and non-Latin extensions, Morse code tools list, privacy/accessibility/offline.
- [x] 30-question FAQ with concise answers (covers conversion, decoding, free use, SOS variants, case sensitivity, word gaps, supported characters, audio, WPM math, Farnsworth, flash mode, TXT/WAV downloads, share links + URL parameters, custom symbols, non-English alphabets, International vs American Morse, modern usage, privacy/offline, who/when Morse code was invented, Morse code to audio, WAV download, Morse code chart, Morse code numbers, Morse code ABCs, translate Morse code, Morse code tools, what Morse code sounds like, **how to convert Morse code audio to text**, and **audio converter vs audio generator**).
- [x] 8 popular Morse code examples with exact outputs.
- [x] 54-character interactive codebook (26 letters, 10 digits, 18 punctuation) plus a crawlable 27-row plain table containing all 54 character/code pairs.
- [x] "Last reviewed and updated: December 24, 2026" visible + `dateModified` in schema.
- [x] Internal links with descriptive anchors to the translator, audio converter, codebook, history and guide.

**Structured data (JSON-LD)**
- [x] `WebApplication` × 2 — "Text to Morse Code Translator" and "Morse Code Audio Generator", each with free offer, feature list, accessibility, language and dateModified (no fake ratings/reviews).
- [x] Main `WebApplication` `alternateName` is an array: `"Morse."` plus 20 alternate names (Text to Morse Code, Text to Morse, Text Morse Code, Text Morse, Morse Code Translator, Morse Translator, Morse Code Converter, Morse Converter, Morse Code Encoder, Morse Encoder, Morse Code Generator, Morse Generator, Text Morse Code Translator, Text Morse Code Converter, Text Morse Code Encoder, Text Morse Code Generator, Text to Morse Converter, Text to Morse Encoder, Text to Morse Generator, Text Morse Translator).
- [x] `HowTo` × 2 — "How to convert text to Morse code" and "How to generate Morse code audio", 4 steps each matching the visible instructions.
- [x] `FAQPage` — 30 questions; visible Q&A verified to match schema text exactly.

**UX, accessibility & trust**
- [x] Mobile-first responsive layout tested from 320px to 1440px with no horizontal overflow.
- [x] Accessible names for every control, labelled inputs/sliders, `aria-pressed` mode toggle, focus-visible styles, reduced-motion support, flash-light photosensitivity warning.
- [x] Lab Lighthouse (local gzip server, 24 Dec 2026, final clean-URL build; GA4 skipped locally):
  - Home page: Mobile **81**, Desktop **98** — Accessibility 100, Best Practices 100, SEO 100
  - Morse Code Audio Converter page: Mobile **93** — Accessibility 100, Best Practices 100, SEO 100
  - About Us page: Mobile **81**, Desktop **100** — Accessibility 100, Best Practices 100, SEO 100
  - Privacy Policy: Mobile **89** — Accessibility 100, Best Practices 100, SEO 100
  - (Performance / Accessibility / Best Practices / SEO; lab performance fluctuates between runs, mobile uses simulated slow 4G + 4× CPU.)
- [x] No sign-up, no uploads. Message, audio and WAV files stay in the browser. GA4 (`G-6T2DVHLLBP`) is enabled on production; ads are optional and off until AdSense IDs are added; none of the tools are gated behind ads.

**Performance & technical**
- [x] Tool pages are self-contained HTML documents: CSS, JS and fonts embedded. Local previews make **zero third-party requests** (GA4/ads skipped locally); on production only GA4 loads until AdSense is enabled. Only `site-config.js` and `site-tracking.js` are extra local same-origin files.
- [x] `content-visibility: auto` on below-the-fold sections for faster first render.
- [x] 5 embedded WOFF2 font files (Manrope variable, Instrument Serif regular + italic, DM Mono 400/500), total ~97 KB; works from `file://` too.
- [x] Semantic landmarks (`header`, `nav`, `main`, `footer`), one H1, ordered H2/H3s, `<table>` with `caption`/`th scope`.
- [x] Lazy/robust JS: no libraries, event delegation where helpful, no console errors across tested viewports.
- [x] `robots.txt` (allows crawling; lists both `sitemap.xml` and `sitemap_index.xml`).
- [x] `sitemap_index.xml` — standard sitemap index pointing to `sitemap.xml` (for tools/users who submit a sitemap index URL).
- [x] `sitemap.xml` — six clean URLs (trailing slash, no `.html`): `/`, `/morse-code-audio-converter/`, `/about-us/`, `/privacy-policy/`, `/terms-and-conditions/`, `/disclaimer/`.
- [x] Clean URL structure: every subpage is a directory `index.html` with a self-referencing trailing-slash canonical; internal links use relative clean URLs; header/footer logo always loads `/`; old root `.html` URLs are lightweight redirect stubs (`noindex`, canonical + meta refresh + JS preserving query/hash); `/index.html` is normalised to `/` client-side.
- [x] `llms.txt` — rewritten AI reference with description, alternate names, key facts, all page URLs, how-to steps, limitations, contact and link to `llms-full.txt`.
- [x] `llms-full.txt` — complete plain-text reference: overview, chart (all 54 codes), 8 examples, 30 FAQ answers, About section, how-to steps and policy summary.
- [x] Google Search Console verification meta tag (`google-site-verification: SHiXDtI53SYYm8fTX3sc0krsWfOMtBkuvkVCVTslmsc`) in the `<head>` of all 6 pages.
- [x] Single Google Analytics implementation only: GA4 `gtag.js` (`G-6T2DVHLLBP`). GTM/`gtm.js` removed everywhere to avoid duplicate pageviews.
- [x] Automated tests on this machine: **84 home functional + 89 feature + 41 audio-generator + 45 home SEO/visual + 40 audio-converter page + 17 audio-converter SEO/visual + 74 site-extras (clean URLs, redirect stubs, About + legal pages, alternate names, llms, IndexNow, single-GA4/GSC/ads wiring) checks — all passing.**

### Morse Code Audio Converter page (`morse-code-audio-converter/`)

- [x] Live URL: `https://text-to-morse-code.github.io/morse-code-audio-converter/`
- [x] Title (57 chars): `Morse Code Audio Converter — Upload Audio, Get Plain Text`
- [x] Meta description (156 chars): `Upload a Morse code audio file and convert it to plain text instantly. Free Morse code audio decoder for WAV, MP3, OGG and M4A — files stay in your browser.`
- [x] One bold H1 (Manrope 800, centered): **Morse Code Audio Converter**.
- [x] H2s: "Convert Morse code audio to text in four steps.", "From beeps to letters, decoded.", "Get a cleaner decode.", "Morse code audio converter FAQ."
- [x] Tool: upload/drop an audio file (WAV, MP3, OGG, M4A, FLAC, AAC, WebM; max 25 MB / 5 min), automatic tone detection, dot/dash + gap clustering (supports standard and Farnsworth timing), plain-text output, detected Morse code, estimated WPM, dot length, waveform preview with amber detected tones and a playback progress marker, native audio player, sample audio (SOS), copy, TXT download.
- [x] Autoplay + typing reveal: after upload the audio plays automatically and the decoded text and Morse code are typed out in sync with each beep (per-symbol and per-character timestamps). Pause, replay and seeking with the native player update the reveal; when playback ends the full result is shown. Caret blinks while typing (static under `prefers-reduced-motion`), and if the browser blocks autoplay the full result is shown with a "press play to start" status.
- [x] Content: 4 how-to steps, 3 how-it-works cards, 6 decoding tips, 8-question FAQ, links back to the home translator, audio generator, chart, history and guide.
- [x] Schema: `WebApplication` (Morse Code Audio Converter), `HowTo` (How to convert Morse code audio to text), `BreadcrumbList` (home → audio converter), `FAQPage` (8 Q&As; visible text matches schema).
- [x] Self-contained page with embedded fonts, canonical, OG/Twitter tags, zero third-party requests; added to `sitemap.xml`.
- [x] Tested with generated WAV files: standard 18 WPM, slow 8 WPM, fast 35 WPM, Farnsworth spacing, noise, numbers, punctuation, "EEE"/"TTT"/"E T", drag & drop, non-audio file rejection and silent-file errors.
- [x] Tested autoplay + typing sync: upload starts playback automatically, text/Morse are partially revealed mid-playback, pause freezes the reveal, seek jumps to that point, replay restarts from the beginning, and playback end shows the full decoded result.

### About, legal & policy pages

- [x] `about-us/index.html` → `/about-us/` — 6 sections with at-a-glance stats: story, what we offer (tool cards linking to every tool), principles (privacy, accessibility, free, plain English), editorial standards & accuracy, how the site is funded (GA4 + optional AdSense disclosure, Monkey Typing link), who runs Morse. / contact. `AboutPage` + `BreadcrumbList` JSON-LD with `Organization` mainEntity.
- [x] `privacy-policy/` — 13 sections: overview, who we are, information we collect (tools local, share links, hosting logs, GA4, AdSense, emails), how we use information, GDPR/UK legal bases, cookies/analytics/ads with Google Ads Settings and opt-out links, third parties, retention/international transfers, security, children, rights (GDPR + CPRA), changes, contact.
- [x] `terms-and-conditions/` — 14 sections: acceptance, service, acceptable use, accuracy/no professional advice, user content/share links, IP, third-party links/ads, disclaimers, limitation of liability, indemnification, governing law, changes, general provisions, contact.
- [x] `disclaimer/` — 11 sections: general disclaimer, translation accuracy, audio decoding/generation limitations, no professional/emergency advice, external links, advertising/monetisation disclosure, IP, no guarantees, liability, changes, contact.
- [x] Each legal page has a unique title (≤ 60 chars) and meta description (120–160 chars), self-referencing canonical, OG/Twitter tags with live absolute image, one H1, visible breadcrumb, table of contents matched to H2 IDs, `WebPage` + `BreadcrumbList` JSON-LD, embedded fonts, hidden ad slot, footer links and mobile/desktop layout tested from 320px to 1440px.
- [x] About + legal links appear in the home footer (`footer-legal`), the audio converter footer and the About/legal page footers; all four pages are in `sitemap.xml` and `llms.txt`.
- [x] About + legal pages Lighthouse: Accessibility 100, Best Practices 100, SEO 100; substantial original copy (About ~1,150 words, Privacy ~1,500 words, Terms ~1,200, Disclaimer ~900).

### Analytics, ads and IndexNow (config-driven)

- [x] `site-config.js` — **GA4 measurement ID `G-6T2DVHLLBP` is set (single GA source, no GTM)**; `adsensePublisherId` is still empty (waiting on AdSense approval); `adsenseAutoAds` and six optional manual `adsenseSlots` (`homeTop`, `homeMid`, `homeBottom`, `converterTop`, `converterBottom`, `legalBottom`); `forceTracking: false` keeps localhost/127.0.0.1/file:// previews out of analytics.
- [x] `site-tracking.js` — validates IDs, skips all tracking on local previews unless `forceTracking: true`, injects only GA4 `gtag.js` with a valid `G-…` ID (no Google Tag Manager / `gtm.js`), exposes `window.morseTrack()`, injects AdSense Auto ads only with a valid `ca-pub-…` ID, mounts manual `<ins class="adsbygoogle">` units only for configured slot IDs and never breaks the tools if blocked. Privacy Policy and About page disclose GA4 and optional AdSense.
- [x] Ad containers are hidden (`hidden` attribute, no layout gap) until configured; ads are labelled "Advertisement"; page footers and legal copy disclose analytics/ads.
- [x] **GA4 configured:** `G-6T2DVHLLBP` (live on the production domain; localhost/file:// skipped); GTM not loaded.
- [x] **GSC verification:** meta tag `SHiXDtI53SYYm8fTX3sc0krsWfOMtBkuvkVCVTslmsc` on all pages.
- [x] **Still waiting on AdSense:** Publisher ID (`ca-pub-…`) and optional ad unit slot IDs. Add them in `site-config.js` (and create `ads.txt` after AdSense approval) — full steps in `ADS-SETUP.md`.
- [x] IndexNow: key file `3e28cd772b4dcbfd0620067dcab3b686.txt`, `scripts/indexnow.mjs` (reads all 6 clean sitemap URLs, supports dry-run), and GitHub Action `.github/workflows/indexnow.yml` (runs on relevant pushes to `main` + manual dispatch).
- [x] Tracking/ads wiring tested with simulated IDs: GA4 config + custom event, AdSense script URL, only configured slots mounted with correct `data-ad-client`/`data-ad-slot`, no console errors.

### Keyword map (topical, systematic placement on the home page)

| Keyword (from keyword list) | Volume / KD | Where it is used on the page |
|---|---|---|
| **text to morse code** | 2,900 / 21 | Title, H1, tool H2, guide H2, quick summary, FAQ, schema |
| **morse code audio converter** | requested tool | **Separate page** H1 "Morse Code Audio Converter", title, meta, FAQ; home nav, audio cross-link banner, footer, FAQ #21/#29/#30, home meta description |
| **sos en code morse** | 14,800 / 28 | Guide H3 "SOS in Morse code…" (French note), FAQ "What's Morse code for SOS?" |
| **what's morse code for sos** | 14,800 / 28 | FAQ question, guide SOS section |
| **morse code chart** | 9,900 / 17 | Codebook H2 "Morse code chart, decoded.", guide H3, table caption, FAQ #23 |
| **morse code decoder** | 9,900 / 29 | Hero description, tool H2 "Text to Morse code & Morse code decoder.", guide H3, FAQ #2, schema |
| **morse code numbers** | 6,600 / 21 | Guide H3 "Morse code numbers: 0 to 9" + 10-code strip, FAQ #24 |
| **translate morse code** | 6,600 / 26 | Guide H3 "Morse code decoder: how to translate Morse code back to text", FAQ #2/#26 |
| **morse code abcs** | 3,600 / 27 | Guide H3 "Morse code ABCs: the 26 letters" + 26-code strip, FAQ #25 |
| **morse code tools** | 3,600 / 25 | Guide H3 "Morse code tools on this page" + internal links, FAQ #27 |
| **s.o.s. morse code** | 2,900 / 28 | Guide SOS section, FAQ "What's Morse code for SOS?" |

All 12 phrases are verified automatically by the SEO test suite (`all 12 target keywords appear naturally in page content`).

## 2. Live domain setup — DONE

The site is live on GitHub Pages at **https://text-to-morse-code.github.io/** (repository: `text-to-morse-code/text-to-morse-code.github.io`, branch `main` / root).

- [x] `sitemap.xml` → 6 clean URLs (home, audio converter, about, privacy, terms, disclaimer), all with `https://text-to-morse-code.github.io/.../` (no `.html`).
- [x] `robots.txt` → `Sitemap: https://text-to-morse-code.github.io/sitemap.xml`.
- [x] `index.html` `<head>` → `<link rel="canonical" href="https://text-to-morse-code.github.io/">` and `<meta property="og:url" content="https://text-to-morse-code.github.io/">`.
- [x] `og:image` / `twitter:image` → `https://text-to-morse-code.github.io/og-image.png`.
- [x] JSON-LD `WebApplication` URLs → `https://text-to-morse-code.github.io/` and `https://text-to-morse-code.github.io/#audio`.
- [x] `llms.txt` and `README.md` updated with the live URL.
- [ ] Optional: add a `BreadcrumbList` schema (`Home` → `Text to Morse Code Translator`) if you want breadcrumb rich results.
- [ ] Optional: connect a custom domain later (e.g. a `.com`) and update the same URLs.

## 3. Launch-day indexing steps

1. The site is already deployed at `https://text-to-morse-code.github.io/` (HTTPS via GitHub Pages).
2. Google Search Console → add **URL-prefix** property `https://text-to-morse-code.github.io/` (HTML-tag verification is already satisfied by the `google-site-verification` meta tag on all pages) → verify → **Sitemaps** → submit `https://text-to-morse-code.github.io/sitemap.xml` → **URL Inspection** → Request indexing for `/`, `/morse-code-audio-converter/`, `/about-us/` and the legal pages.
3. Bing Webmaster Tools → add the site (or import from Search Console) → submit the sitemap. IndexNow is configured (key file, `scripts/indexnow.mjs`, GitHub Action) and submits all 6 clean sitemap URLs on relevant pushes to `main`.
4. PageSpeed Insights → confirm field/lab scores (test `/`, `/morse-code-audio-converter/`, `/about-us/`, `/privacy-policy/`, `/terms-and-conditions/`, `/disclaimer/`); Search Console → check pages are indexed (`site:text-to-morse-code.github.io`) and that only clean URLs appear (no `/index.html` or legacy `.html` pages).
5. Validate rich results: Google Rich Results Test / Schema Markup Validator for both `WebApplication` nodes, both `HowTo` nodes and `FAQPage`.
6. Share the live URL with a debugger to refresh the OG card (Facebook Sharing Debugger, LinkedIn Post Inspector, X Card Validator).

## 4. 7-day launch plan (ranking support)

- **Day 1:** Verify GSC + Bing for the live URL, submit sitemap, request indexing, validate schema and OG image.
- **Day 2:** Create brand profiles and citations: GitHub repository/page link, X/Twitter, LinkedIn, Product Hunt "upcoming", 3–5 relevant free-tool directories.
- **Day 3–4:** Earn genuine links: Product Hunt launch, Show HN post, helpful answers on relevant Reddit/Quora threads (follow each community's rules), a dev.to/Medium build write-up linking to the tool. **No bought links, PBNs, link exchanges or spam.**
- **Day 5:** Pitch 3–5 relevant newsletters/site owners: "free text-to-Morse translator with audio, flash light, WAV export and upload-to-text audio converter; no sign-up and files stay in the browser."
- **Day 6–7:** Review Search Console queries/impressions/coverage; fix anything reported; update the guide/FAQ based on real queries; reshare once.

## 5. Realistic expectations

- **No one can guarantee position #1 in one week** for a new domain on a competitive keyword like "text to morse code". The top 3 pages currently have established domain authority, backlinks and (in two cases) large tool ecosystems.
- On-page SEO and content are now stronger than those three pages on the factors we control: keyword targeting, metadata length, single H1, FAQ depth (30 vs 8/0/0 plus 8 on the audio page), topic coverage, schema, alternate names, crawlable chart, audio generator + audio converter, legal trust pages, page weight/requests, privacy and accessibility.
- Ranking also depends on domain age/authority, backlinks, crawl timing and user engagement. Realistic SEO movement is typically 4–12+ weeks; long-tail queries can start ranking earlier.
- **Google Ads is the only way to guarantee a top paid position immediately**; it does not replace organic ranking.
- Never use purchased links, doorway pages or auto-generated spam — they risk a manual action that can undo all of this work.

## 6. Optional next phase (after launch)

- Add a small content cluster (separate guide pages) for long-tail terms: "SOS in Morse code", "Morse code alphabet chart", "Morse code translator with sound", "Morse code decoder".
- Add non-Latin alphabets, microphone decoding, pause/repeat and embed snippets only if user demand shows up in Search Console.
- Collect real field data via Chrome UX Report / Search Console Core Web Vitals and optimise the main-thread blockers Lighthouse reports.
