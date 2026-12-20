// Sanity checks for the static page: every app card has a screenshot that exists,
// alt text, an app link on lesps.github.io and a source link on GitHub.
import { readFileSync, existsSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const cards = html.match(/<article class="card"[\s\S]*?<\/article>/g) ?? [];
const errors = [];

if (cards.length === 0) errors.push('no app cards found');

for (const card of cards) {
  const name = card.match(/<h2><a [^>]*>([^<]+)<\/a><\/h2>/)?.[1] ?? '(unnamed card)';
  const src = card.match(/<img src="([^"]+)"/)?.[1];
  if (!src) errors.push(`${name}: no screenshot`);
  else if (!existsSync(new URL(`../${src}`, import.meta.url))) errors.push(`${name}: missing file ${src}`);
  if (!/<img [^>]*alt="[^"]+"/.test(card)) errors.push(`${name}: screenshot has no alt text`);
  if (!/href="https:\/\/lesps\.github\.io\/[^"]+\/"/.test(card)) errors.push(`${name}: no app link`);
  if (!/class="src" href="https:\/\/github\.com\/lesps\/[^"]+"/.test(card)) errors.push(`${name}: no source link`);
  if (!/data-kind="(game|reading|tool)"/.test(card)) errors.push(`${name}: unknown data-kind`);
  const installable = /data-install/.test(card);
  const badged = /class="badge"/.test(card);
  if (installable !== badged) errors.push(`${name}: data-install and the install badge must go together`);
}

if (/data-install/.test(html) && !/id="install"/.test(html)) errors.push('installable apps but no #install section');

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`ok: ${cards.length} app cards`);
