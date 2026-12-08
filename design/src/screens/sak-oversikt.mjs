// Skjermbilde 2 – Åpen sak, arbeidsområdet «Oversikt».
// Fase, status og neste steg står bare i saksløpet til venstre. Adresse, eiendom og avtalenummer står bare i toppstripen.
// Oversikten viser ingen KI: den har søknaden, regelkontrollen, avtalen og det siste som har skjedd.
import { page, icon, caseShell, avtaleKv, beholderTabell, gebyrForslag, fakturaKv, planVedInnvilgelse } from '../ui.mjs';
import { SAK, dato } from '../data.mjs';

const regelIkon = {
  ok: icon('check', { size: 15, stroke: 2.25, cls: 'ok' }),
  vurder: icon('circle-alert', { size: 15, stroke: 2, cls: 'vu' }),
  mangler: icon('circle-minus', { size: 15, stroke: 2, cls: 'ma' }),
};
const regel = r => `
      <li class="${r.s}">${regelIkon[r.s]}<span class="t">${r.t}</span><span class="res">${r.r}</span><span class="src">${r.kilde}</span>
        ${r.d ? `<span class="why">${r.d}${r.s === 'vurder' ? ` <a class="lnk u" href="#">Åpne fullmakten</a>` : ''}</span>` : ''}</li>`;

const saken = `
<section data-fit="kolonne Saken">
  <h2>Saken</h2>

  <div class="blk">
    <div class="lbl">Søknaden</div>
    <dl class="kv wide">
      <dt>Gjelder</dt><dd>Fritak fordi boligen er fraflyttet</dd>
      <dt>Fritaksperiode</dt><dd>${dato(SAK.periode.fra, { aar: true })} – ${dato(SAK.periode.til)}</dd>
      <dt>Begrunnelse</dt><dd>Abonnenten har fått langtidsplass på sykehjem. Boligen står tom og er ikke utleid.</dd>
      <dt>Sendt inn</dt><dd>Skjema i MinRenovasjon</dd>
    </dl>
  </div>

  <div class="blk">
    <div class="lbl">Regelkontroll <span class="r">Regelbasert, uten KI · kjørt 6. des 19:42</span></div>
    <ul class="checks">${SAK.regler.map(regel).join('')}
    </ul>
  </div>

  <div class="blk">
    <div class="lbl">Gjennomføring ved innvilgelse</div>
    ${planVedInnvilgelse}
  </div>
</section>`;

const avtale = `
<section data-fit="kolonne Avtale og gebyr">
  <h2>Avtale og gebyr</h2>

  <div class="blk">
    <div class="lbl">Avtale</div>
    ${avtaleKv}
  </div>

  <div class="blk">
    <div class="lbl">Beholdere</div>
    ${beholderTabell}
  </div>

  <div class="blk">
    <div class="lbl">Gebyr ved innvilgelse</div>
    ${gebyrForslag}
  </div>

  <div class="blk">
    <div class="lbl">Faktura</div>
    ${fakturaKv}
  </div>
</section>`;

const dialogOgDok = `
<section data-fit="kolonne Dialog og dokumenter">
  <h2>Dialog og dokumenter</h2>

  <div class="blk">
    <div class="lbl">Siste i dialogen</div>
    <div class="mini">
      <div class="h"><b>${SAK.innsender.navn}</b><span class="w">· innsender</span><span class="tag new">Ny</span><span class="tm">i går 19:42</span></div>
      <p>${SAK.svarTekst[0]}</p>
      <p>${SAK.svarTekst[1]}</p>
    </div>
    <div class="mini">
      <div class="h"><b>Ingrid Solberg</b><span class="w">· forespørsel</span><span class="tm">17. nov</span></div>
      <p class="c2">Hei Kari. For å behandle søknaden trenger vi to ting fra dere: en fullmakt fra Solveig Nordvik, som står som eier av boligen, og en bekreftelse på at hun har fått langtidsplass på sykehjem.</p>
    </div>
  </div>

  <div class="blk">
    <div class="lbl">Dokumenter</div>
    <ul class="docs">
      <li>${icon('file-text', { size: 15 })}<span class="trunc">Fullmakt_Solveig_Nordvik.pdf <span class="tag new">Ny</span></span><span class="k">Fra innbygger</span><span class="dt">6. des</span></li>
      <li>${icon('file-output', { size: 15 })}<span class="trunc">Forespørsel om dokumentasjon</span><span class="k">Utgående · journalført</span><span class="dt">17. nov</span></li>
      <li>${icon('file-check', { size: 15 })}<span class="trunc">Kvittering for mottatt søknad</span><span class="k">Utgående · automatisk</span><span class="dt">12. nov</span></li>
      <li>${icon('file-input', { size: 15 })}<span class="trunc">Søknad om midlertidig fritak</span><span class="k">Søknad · journalført</span><span class="dt">12. nov</span></li>
    </ul>
  </div>

  <div class="blk">
    <div class="lbl">Tidligere saker på eiendommen</div>
    <ul class="docs">
      <li>${icon('folder', { size: 15 })}<span class="trunc"><a class="u" href="#">2023/0877</a> Henvendelse om hentedag</span><span class="k">Avsluttet</span><span class="dt">mar 2023</span></li>
      <li>${icon('folder', { size: 15 })}<span class="trunc"><a class="u" href="#">2019/0412</a> Endring av beholder</span><span class="k">Avsluttet</span><span class="dt">mai 2019</span></li>
    </ul>
  </div>

  <div class="blk">
    <div class="note">
      <div class="h">${icon('lock', { size: 12 })}<b>Internt notat</b><span>· Ingrid Solberg · 17. nov</span></div>
      Ringte Kari. Moren fikk langtidsplass 28.&nbsp;september. Kommunens vedtak er ikke kommet skriftlig ennå – ba henne sende det så snart det foreligger.
    </div>
  </div>
</section>`;

export default page({
  title: `Sak ${SAK.nr} – Oversikt – eRenovasjon`,
  body: caseShell({ fane: 'Oversikt', nyDialog: true, body: `<div class="ov">${saken}${avtale}${dialogOgDok}</div>` }),
});
