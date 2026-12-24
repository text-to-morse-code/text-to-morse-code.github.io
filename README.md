# Morse. — Text to Morse Code Translator, Decoder & Audio Converter

A free, single-page Morse code website built with plain HTML, CSS and JavaScript. No frameworks, no build step, no ads, no trackers and no third-party requests.

**Live home page:** https://text-to-morse-code.github.io/
**Live Morse Code Audio Converter page:** https://text-to-morse-code.github.io/morse-code-audio-converter.html

Hosted on GitHub Pages (branch `main` / root). Both pages can also be opened directly in a browser.

## Tools

**Home page (`index.html`)**
- **Text to Morse code translator** — live conversion for A–Z, 0–9 and 18 punctuation marks, with copy, TXT download, WAV download, share links and URL parameters.
- **Morse code decoder** — switch to Morse → Text mode and translate dots and dashes back into readable text.
- **Morse code audio generator** — paste Morse code or plain text, preview the waveform, play real beeps, adjust speed (5–40 WPM), tone (350–900 Hz) and volume, and download a WAV file.
- **Flash light mode** — watch the signal on a flashing on-screen lamp.
- **Morse code chart** — 54 interactive tiles plus a plain 27-row table with all 54 character/code pairs.
- **History timeline** — how and when Morse code was invented (1832–today).
- **Guide + 30-question FAQ** — timing, WPM/PARIS, Farnsworth, numbers, ABCs, SOS variants, prosigns, common mistakes, privacy, audio converter vs generator and more.

**Morse Code Audio Converter page (`morse-code-audio-converter.html`)**
- Upload a Morse code audio file (WAV, MP3, OGG, M4A, FLAC, AAC, WebM — up to 25 MB / 5 minutes) and convert the beeps into plain text.
- The audio plays automatically and the decoded plain text and Morse code are revealed in typing style, synced with each beep (pause, replay or seek to reveal the text at any point).
- Automatic tone/gap detection, dot-length estimation, estimated WPM, waveform preview with detected tones highlighted in amber plus a playback progress marker, copy and TXT download.
- Includes a "Try sample audio (SOS)" button, tips, how-it-works cards, 8 FAQs and full schema (WebApplication, HowTo, BreadcrumbList, FAQPage).

## Files

| File | Purpose |
|---|---|
| `index.html` | Home page: translator, decoder, audio generator, chart, history, guide and FAQ |
| `morse-code-audio-converter.html` | Separate page: upload Morse code audio → plain text |
| `og-image.png` | 1200×630 social share image |
| `robots.txt` | Crawler rules |
| `sitemap.xml` | Sitemap template (replace `YOUR-DOMAIN.com`) |
| `llms.txt` | Short description and key facts for AI assistants |
| `SEO-CHECKLIST.md` | On-page SEO checklist, keyword map and 7-day launch plan |
| `COMPETITOR-SEO-ANALYSIS.md` | Audit of the top 3 ranking pages and their weak points |

## Run locally

Open `index.html` or `morse-code-audio-converter.html` in any modern browser. Everything (including fonts) is embedded, so both pages work offline.

## Live SEO setup

- Canonical URLs: `https://text-to-morse-code.github.io/` and `https://text-to-morse-code.github.io/morse-code-audio-converter.html`
- `og:url`, `og:image`, `twitter:image`, `sitemap.xml` (both pages), `robots.txt` and JSON-LD URLs are set to the live GitHub Pages URLs.
- Next: submit `https://text-to-morse-code.github.io/sitemap.xml` in Google Search Console and Bing Webmaster Tools, then follow the 7-day plan in `SEO-CHECKLIST.md`.

## Keywords covered

`text to morse code`, `morse code audio converter`, `convert morse code audio to text`, `morse code decoder`, `morse code chart`, `morse code numbers`, `morse code abcs`, `translate morse code`, `morse code tools`, `sos in morse code`, `what's morse code for sos`, `s.o.s. morse code`, `sos en code morse`.
