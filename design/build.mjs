// Bygger de statiske designskissene (HTML) til dist/. Bruk: node design/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, 'src', 'screens');
const dist = path.join(here, 'dist');
fs.mkdirSync(dist, { recursive: true });

const screens = [
  ['01-oppgaveoversikt', 'oppgaveoversikt.mjs'],
  ['02-sak-oversikt', 'sak-oversikt.mjs'],
  ['03-sak-dialog', 'sak-dialog.mjs'],
];

for (const [name, file] of screens) {
  const p = path.join(src, file);
  if (!fs.existsSync(p)) { console.log(`hopper over ${file} (finnes ikke ennå)`); continue; }
  const mod = await import(pathToFileURL(p).href + `?t=${process.hrtime.bigint()}`);
  fs.writeFileSync(path.join(dist, `${name}.html`), mod.default);
  console.log(`bygget ${name}.html`);
}
