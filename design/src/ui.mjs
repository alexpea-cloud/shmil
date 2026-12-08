// Felles byggeklosser for de statiske designskissene.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { icon } from './icons.mjs';
import { SAKSBEHANDLERE, MEG, STATUS, SAK, dato, dagerTil } from './data.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export { icon };

export function page({ title, body }) {
  const css = fs.readFileSync(path.join(here, 'styles.css'), 'utf8');
  return `<!doctype html>
<html lang="nb">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1920">
<title>${title}</title>
<style>
${css}
</style>
</head>
<body>
${body}
</body>
</html>
`;
}

export const kbd = k => `<kbd>${k}</kbd>`;
export const sep = `<span class="sep">·</span>`;

export function avatar(id, cls = '') {
  const p = SAKSBEHANDLERE[id];
  return `<span class="av ${id === MEG ? 'me' : ''} ${cls}" title="${p.navn}">${p.init}</span>`;
}

// Statusglyfer: formen sier hvor langt saken er, fargen sier om den krever handling av deg.
export function glyph(kind, size = 14) {
  const A = 'var(--accent)', G = 'var(--text-3)';
  const c = inner => `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 14 14" fill="none" aria-hidden="true">${inner}</svg>`;
  switch (kind) {
    case 'ny': return c(`<circle cx="7" cy="7" r="5.25" stroke="${A}" stroke-width="1.5" stroke-dasharray="2.2 2.2"/>`);
    case 'tildelt': return c(`<circle cx="7" cy="7" r="5.25" stroke="${A}" stroke-width="1.5"/>`);
    case 'behandles': return c(`<circle cx="7" cy="7" r="5.25" stroke="${A}" stroke-width="1.5"/><path d="M7 3.6a3.4 3.4 0 0 1 0 6.8z" fill="${A}"/>`);
    case 'svar': return c(`<circle cx="7" cy="7" r="5.25" stroke="${A}" stroke-width="1.5"/><circle cx="7" cy="7" r="2.6" fill="${A}"/>`);
    case 'klar': return c(`<circle cx="7" cy="7" r="5.25" stroke="${A}" stroke-width="1.5"/><path d="M7 3.6a3.4 3.4 0 1 1-3.4 3.4H7z" fill="${A}"/>`);
    case 'venter': return c(`<circle cx="7" cy="7" r="5.25" stroke="${G}" stroke-width="1.5"/><path d="M5.6 4.9v4.2M8.4 4.9v4.2" stroke="${G}" stroke-width="1.5" stroke-linecap="round"/>`);
    case 'oppfolging': return c(`<circle cx="7" cy="7" r="5.25" stroke="${G}" stroke-width="1.5"/><path d="M7 4.3V7l1.9 1.2" stroke="${G}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`);
    case 'delvis': return c(`<circle cx="7" cy="7" r="5.25" stroke="${G}" stroke-width="1.5"/><path d="M7 1.75a5.25 5.25 0 0 1 0 10.5z" fill="${G}"/>`);
    case 'ferdig': return c(`<circle cx="7" cy="7" r="6" fill="var(--green)"/><path d="m4.4 7.1 1.8 1.8 3.5-3.7" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`);
    case 'hake': return c(`<circle cx="7" cy="7" r="6" fill="var(--text-2)"/><path d="m4.4 7.1 1.8 1.8 3.5-3.7" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`);
  }
  throw new Error('Ukjent glyf: ' + kind);
}

/** Svarfrist: «12. des · 5 d». Rav når det er tre dager eller mindre igjen, rød med ikon når fristen er passert. */
export function frist(iso) {
  if (!iso) return `<span class="muted">–</span>`;
  const d = dagerTil(iso);
  const rel = d < 0 ? `${-d} d over` : d === 0 ? 'i dag' : d === 1 ? 'i morgen' : `${d} d`;
  const cls = d < 0 ? 'over' : d <= 3 ? 'snart' : '';
  return `<span class="frist ${cls}">${d < 0 ? icon('circle-alert', { size: 13, stroke: 2 }) : ''}<span>${dato(iso).replace(/ \d{4}$/, '')}</span><span class="rel">· ${rel}</span></span>`;
}

const LOGO = `<span class="logo" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.2 7.6h9.6M2.2 7.6a4.8 4.8 0 0 1 9.4-1.4M2.2 7.6a4.8 4.8 0 0 0 8.6 2.9" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/></svg></span>`;

// Global navigasjon. Samme punkter i samme rekkefølge som i skinnen (rail) under.
const NAV = [
  { id: 'mine', ic: 'inbox', t: 'Mine saker', n: 19 },
  { id: 'ufordelt', ic: 'circle-dashed', t: 'Ufordelte', n: 3, dot: true },
  { id: 'alle', ic: 'layers', t: 'Alle åpne saker', n: 74 },
];
const OPPSLAG = [
  { id: 'avtaler', ic: 'file-text', t: 'Avtaler' },
  { id: 'eiendom', ic: 'house', t: 'Eiendommer' },
  { id: 'abonnenter', ic: 'contact', t: 'Abonnenter' },
];

export function sidebar(active = 'mine') {
  const item = ({ id, ic, t, n, dot, av }) =>
    `<a class="nav-i ${active === id ? 'on' : ''}" href="#">${av || icon(ic, { size: 16 })}<span class="t">${t}</span>${dot ? '<span class="dot" title="Nye siden sist"></span>' : ''}${n != null ? `<span class="n">${n}</span>` : ''}</a>`;
  return `
<nav class="side" aria-label="Hovednavigasjon">
  <div class="side-top">
    ${LOGO}
    <div class="grow"><div class="prod">eRenovasjon</div><div class="org">Saksbehandling</div></div>
    <button class="btn quiet icon" aria-label="Skjul sidefelt">${icon('panel-left-close', { size: 16 })}</button>
  </div>
  <button class="side-search" aria-label="Søk">${icon('search', { size: 15 })}<span>Søk</span>${kbd('Ctrl')}${kbd('K')}</button>

  <div class="nav">
    <div class="nav-h lbl">Arbeidskøer</div>
    ${NAV.map(item).join('')}
  </div>
  <div class="nav">
    <div class="nav-h lbl">Kolleger</div>
    ${item({ id: 'jh', t: 'Jonas Haugen', n: 16, av: avatar('JH') })}
    ${item({ id: 'ml', t: 'Marte Lien', n: 21, av: avatar('ML') })}
    ${item({ id: 'ab', t: 'Anders Bakken', n: 15, av: avatar('AB') })}
  </div>
  <div class="nav">
    <div class="nav-h lbl"><span class="grow">Lagrede visninger</span><button class="btn quiet icon sm" aria-label="Ny lagret visning">${icon('plus', { size: 14 })}</button></div>
    ${item({ id: 'klager', ic: 'scale', t: 'Klager', n: 5 })}
    ${item({ id: 'ferdig', ic: 'circle-check', t: 'Nylig avsluttet', n: 64 })}
  </div>
  <div class="nav">
    <div class="nav-h lbl">Oppslag</div>
    ${OPPSLAG.map(item).join('')}
  </div>

  <div class="side-foot">
    <div class="me-row">${avatar('IS', 'lg')}<div class="grow"><div class="nm">Ingrid Solberg</div><div class="rl">Saksbehandler</div></div><button class="btn quiet icon" aria-label="Innstillinger">${icon('settings', { size: 16 })}</button></div>
  </div>
</nav>`;
}

export function rail(active = 'mine') {
  const i = ({ id, ic, t, dot }) => `<a class="rail-i ${active === id ? 'on' : ''}" href="#" aria-label="${t}" title="${t}">${icon(ic, { size: 18 })}${dot ? '<span class="dot"></span>' : ''}</a>`;
  return `
<nav class="rail" aria-label="Hovednavigasjon">
  ${LOGO}
  ${i({ id: 'sok', ic: 'search', t: 'Søk (Ctrl K)' })}
  ${NAV.map(i).join('')}
  ${i({ id: 'visninger', ic: 'bookmark', t: 'Lagrede visninger' })}
  <span class="rail-sep"></span>
  ${OPPSLAG.map(i).join('')}
  <div class="bottom">
    ${i({ id: 'vis', ic: 'panel-left-open', t: 'Vis sidefelt' })}
    ${avatar('IS', 'lg')}
  </div>
</nav>`;
}

// ── Neste steg: én blokk. Begrunnelsen vises ikke mens saksbehandleren skriver – da står regelen i editoren.
export function nesteSteg({ aktiv = false, tittel = true } = {}) {
  return `
<div class="nx">
  <div class="lbl">Neste steg</div>
  ${tittel ? `<div class="nx-t">${SAK.nesteSteg}</div>` : ''}
  ${aktiv
    ? `<div class="nx-now">${icon('pen-line', { size: 14 })}Du skriver svaret nå</div>`
    : `<div class="nx-w">${SAK.hvorfor}</div>
  <div class="nx-a"><button class="btn primary">Svar i dialog ${kbd('S')}</button></div>`}
</div>`;
}

// Forespørselen til innbygger: hva som er bedt om, og hva som har kommet. Brukes i forhåndsvisningen.
export const foresporsel = `
<ul class="req">
  <li>${glyph('delvis', 13)}<span>Fullmakt fra eier</span><span class="s act">til vurdering</span></li>
  <li>${glyph('oppfolging', 13)}<span>Bekreftelse på langtidsplass</span><span class="s">ventefrist ${dato(SAK.ventefrist)}</span></li>
</ul>`;

// ── Avtale og gebyr: samme innhold på Oversikt og som sidepanel i Dialog ─────
// Adresse, gnr./bnr. og avtalenummer står i toppstripen og gjentas ikke her.
export const avtaleKv = `
<dl class="kv wide">
  <dt>Abonnement</dt><dd>${SAK.avtale.type}</dd>
  <dt>Aktiv siden</dt><dd>${SAK.avtale.siden}</dd>
  <dt>Bygning</dt><dd>Enebolig, 1 boenhet</dd>
  <dt>Hentested</dt><dd>Ved veg <span class="x">· rute Mosjøen sør</span></dd>
</dl>`;

export const beholderTabell = `
<table class="tbl">
  <tr><th>Fraksjon</th><th>Beholder</th><th class="num">Tømmes</th></tr>
  ${SAK.beholdere.map(b => `<tr><td>${b.fraksjon}</td><td class="x">${b.str}</td><td class="num x">${b.hent}</td></tr>`).join('')}
</table>`;

// Gebyrendringen følger § 16: gebyret reduseres for de månedene boligen står ubebodd.
export const gebyrForslag = `
<table class="tbl">
  <tr><th>Redusert gebyr</th><th>Måneder</th><th class="num">Beløp</th></tr>
  ${SAK.gebyr.reduksjon.map(l => `<tr><td>${l.ar} <span class="x">· ${l.mnd}</span></td><td class="x">${l.n}</td><td class="num">${l.belop}</td></tr>`).join('')}
  <tr class="sum"><td>Sum</td><td></td><td class="num">${SAK.gebyr.sum}</td></tr>
</table>
<div class="draft">Årsgebyret er ${SAK.gebyr.aar} i dag. Forslag – iverksettes når vedtaket er fattet.</div>`;

export const fakturaKv = `
<dl class="kv wide">
  <dt>Sist fakturert</dt><dd>${SAK.gebyr.faktura}</dd>
  <dt>Utestående</dt><dd>0 kr</dd>
</dl>`;

// Gjennomføringsplanen for sakstypen: daterte steg som bringer saken tilbake i køen når de forfaller.
export const planVedInnvilgelse = `
<ol class="plan">
  ${SAK.plan.map(p => `<li><span class="d">${p.nar}</span><span>${p.hva}</span><span class="w">${p.hvem}</span></li>`).join('')}
</ol>`;

// ── Skall for åpen sak: skinne, toppstripe, saksløp og faner ─────────────────
// Arbeidsområdene. Sidepanelet («ved siden av») velges i panelets egen overskrift, ikke i fanelinjen.
const FANER = ['Oversikt', 'Vurdering og vedtak', 'Dialog', 'Avtale og gebyr', 'Dokumenter', 'Historikk'];

export function caseShell({ fane, nyDialog = false, skriver = false, body }) {
  const st = STATUS[SAK.status];
  const tabs = FANER.map(f => `<a class="tab ${f === fane ? 'on' : ''}" href="#">${f}${f === 'Dialog' && nyDialog ? `<span class="dot"></span><span class="n">1 ny</span>` : ''}</a>`).join('');
  const li = (cls, mk, t, d = '') => `<li class="${cls}"><span class="mk">${mk}</span><span class="t">${t}</span>${d ? `<span class="d">${d}</span>` : ''}</li>`;
  const O = '<i class="o"></i>';
  return `
<div class="app case">
  ${rail('mine')}
  <div class="cw">
    <header class="c-top">
      <a class="back" href="#">${icon('chevron-left', { size: 16 })}Mine saker</a>
      <span class="pos"><button class="btn quiet icon" aria-label="Forrige sak">${icon('chevron-up', { size: 15 })}</button><span>6 av 9</span><button class="btn quiet icon" aria-label="Neste sak">${icon('chevron-down', { size: 15 })}</button></span>
      <div class="id">
        <h1 class="nr">${SAK.nr}</h1>
        <span class="ty">${SAK.tittel}</span>${sep}
        <a class="u" href="#">${SAK.adresse}, ${SAK.sted}</a>${sep}
        <span class="x">${SAK.eiendom}</span>${sep}
        <a class="u x" href="#">Avtale ${SAK.avtale.nr}</a>
      </div>
      <div class="meta">
        <a class="sb" href="#"><span class="k">Prioritet</span>Normal${icon('chevron-down', { size: 14, cls: 'muted' })}</a><span class="sep">·</span>
        <span><span class="k">Svarfrist</span>${frist(SAK.svarfrist)}</span><span class="sep">·</span>
        <a class="sb" href="#"><span class="k">Saksbehandler</span>Ingrid Solberg${icon('chevron-down', { size: 14, cls: 'muted' })}</a>
        <button class="btn quiet icon" style="margin-left:6px" aria-label="Flere handlinger">${icon('ellipsis', { size: 16 })}</button>
      </div>
    </header>
    <div class="c-body">
      <aside class="lop" aria-label="Saksløp" data-fit="saksløp">
        <div class="lbl">Status</div>
        <a class="lop-st" href="#" title="Endre status">${glyph(st.glyph, 16)}<span>${st.navn}</span>${icon('chevron-down', { size: 15, cls: 'caret' })}</a>
        <div class="lop-ball">Din tur siden i går 19:42</div>

        ${nesteSteg({ aktiv: skriver })}

        <div class="lop-sec">
          <div class="lbl">Saksløp</div>
          <ol class="trail">
            ${li('done', glyph('hake', 14), 'Mottatt', dato(SAK.mottatt))}
            ${li('cur', '<i class="c"></i>', 'Behandling', 'fra 13. nov')}
            ${li('stp', glyph('delvis', 12), 'Forespørsel', '1 av 2 mottatt')}
            ${li('stp todo', '', 'Vurdering')}
            ${li('todo', O, 'Vedtak')}
            ${li('todo', O, 'Gjennomføring')}
            ${li('todo', O, 'Avsluttet')}
          </ol>
        </div>

        <div class="lop-sec parts">
          <div class="lbl">Parter</div>
          <div class="p"><b>${SAK.innsender.navn}</b> <span class="role">· innsender</span>
            <div>Datter av abonnenten</div>
            <div>${SAK.innsender.tlf} · ${SAK.innsender.epost}</div></div>
          <div class="p"><b>${SAK.eier.navn}</b> <span class="role">· abonnent</span>
            <div>Eier av boligen · f. ${SAK.eier.fodt}</div></div>
        </div>
        <a class="lop-foot" href="#">${icon('history', { size: 13 })}12 systemhendelser ligger i Historikk</a>
      </aside>

      <main class="work">
        <div class="tabs" role="tablist">${tabs}</div>
        <div class="work-body">${body}</div>
      </main>
    </div>
  </div>
</div>`;
}
