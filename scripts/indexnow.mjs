#!/usr/bin/env node
/**
 * Submit every URL in sitemap.xml to the IndexNow API (Bing, Yandex, Seznam,
 * Naver and other participating search engines).
 *
 * Usage (after the site is deployed):
 *   node scripts/indexnow.mjs
 *
 * Optional environment variables:
 *   INDEXNOW_ENDPOINT  override the API endpoint (default https://api.indexnow.org/indexnow)
 *   INDEXNOW_DRY_RUN   set to "1" to print the payload without sending it
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const host = 'text-to-morse-code.github.io';
const keyFile = '3e28cd772b4dcbfd0620067dcab3b686.txt';
const key = fs.readFileSync(path.join(root, keyFile), 'utf8').trim();
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((match) => match[1]);

if (!urls.length) {
  console.error('No <loc> URLs found in sitemap.xml');
  process.exit(1);
}

const payload = {
  host,
  key,
  keyLocation: `https://${host}/${keyFile}`,
  urlList: urls
};

if (process.env.INDEXNOW_DRY_RUN === '1') {
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

const endpoint = process.env.INDEXNOW_ENDPOINT || 'https://api.indexnow.org/indexnow';
const response = await fetch(endpoint, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
});
const body = await response.text();
console.log(`IndexNow ${response.status} ${response.statusText} — submitted ${urls.length} URLs`);
if (body) console.log(body.slice(0, 400));
if (!response.ok) process.exit(1);
