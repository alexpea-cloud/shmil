// Rendrer de statiske designskissene i dist/ til PNG-skjermbilder (1920 × 1080, 2x oppløsning).
// Bruk: node design/build.mjs && node design/render.mjs [--scale 1] [filter]
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(here, 'dist');
const args = process.argv.slice(2);
const scaleIdx = args.indexOf('--scale');
const scale = scaleIdx >= 0 ? Number(args[scaleIdx + 1]) : 2;
const outIdx = args.indexOf('--out');
const outDir = outIdx >= 0 ? path.resolve(args[outIdx + 1]) : path.join(here, 'skjermbilder');
const filter = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--scale' && args[i - 1] !== '--out');

fs.mkdirSync(outDir, { recursive: true });
const pages = fs.readdirSync(dist).filter(f => f.endsWith('.html') && (!filter || f.includes(filter))).sort();

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: scale, locale: 'nb-NO' });
for (const file of pages) {
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto(pathToFileURL(path.join(dist, file)).href);
  await page.evaluate(() => document.fonts.ready);
  // Rapporter innhold som stikker ut av rammen, slik at skissene kan kontrolleres uten å åpne bildet.
  const overflow = await page.evaluate(() => {
    const out = [];
    const doc = document.documentElement;
    if (doc.scrollHeight > 1080 || doc.scrollWidth > 1920) out.push(`dokument ${doc.scrollWidth}×${doc.scrollHeight}`);
    for (const el of document.querySelectorAll('[data-fit]')) {
      if (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1)
        out.push(`${el.dataset.fit}: innhold ${el.scrollWidth}×${el.scrollHeight} i ${el.clientWidth}×${el.clientHeight}`);
    }
    return out;
  });
  const png = path.join(outDir, file.replace(/\.html$/, '.png'));
  await page.screenshot({ path: png });
  console.log(`${file} → ${path.relative(process.cwd(), png)}${overflow.length ? '  ⚠ ' + overflow.join('; ') : ''}${errors.length ? '  ✖ ' + errors.join('; ') : ''}`);
  await page.close();
}
await browser.close();
