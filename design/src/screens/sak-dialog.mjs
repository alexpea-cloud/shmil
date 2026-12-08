// Skjermbilde 3 – Åpen sak, arbeidsområdet «Dialog», med KI-forslag i meldingseditoren
// og «Avtale og gebyr» vist ved siden av.
// Regelkontroll (hel strek, haker) og KI (stiplet strek, etiketten «KI-forslag») har hver sin form og blandes aldri.
import { page, icon, glyph, caseShell, avtaleKv, beholderTabell, gebyrForslag, fakturaKv } from '../ui.mjs';
import { SAK, dato } from '../data.mjs';

const cb = (on = true) => `<span class="cb ${on ? 'on' : ''}">${on ? icon('check', { size: 11, stroke: 3 }) : ''}</span>`;
const pick = t => `<span class="pick">${t}${icon('chevron-down', { size: 14 })}</span>`;
const sjekk = icon('triangle-alert', { size: 12, stroke: 2, cls: 'chk-i' });

const thread = `
<div class="thread" data-fit="meldingstråd">
  <div class="col">
    <div class="day">Torsdag 12. nov</div>
    <div class="sys"><span class="tm">14:06</span>Søknad mottatt i MinRenovasjon · kvittering sendt automatisk · journalført</div>

    <div class="day">Tirsdag 17. nov</div>
    <article class="msg out">
      <div class="msg-h"><b>Ingrid Solberg</b><span class="w">·</span><span class="kind">Forespørsel om dokumentasjon</span>
        <span class="dl">10:14 · MinRenovasjon · lest 17. nov 18:40 · SMS-varsel levert · journalført</span></div>
      <div class="msg-b">Hei Kari. For å behandle søknaden trenger vi to ting fra dere: en fullmakt fra Solveig Nordvik, som står som eier av boligen, og en bekreftelse på at hun har fått langtidsplass på sykehjem. Du kan laste opp begge deler her i MinRenovasjon innen 15.&nbsp;desember. Vi behandler søknaden så snart vi har fått dette.</div>
      <div class="reqs">
        <div class="rh"><span class="lbl">Forespørsel</span><span class="muted">1 av 2 mottatt · ventefrist ${dato(SAK.ventefrist)}</span></div>
        <ul>
          <li>${glyph('delvis', 14)}<span>Fullmakt fra eier <span class="got">· mottatt 6. des, ikke vurdert</span></span><span class="a"><button class="btn sm">Godkjenn fullmakten</button><button class="btn sm quiet">Be om ny</button></span></li>
          <li>${glyph('oppfolging', 14)}<span>Bekreftelse på langtidsplass <span class="got">· ikke mottatt</span></span><span class="a"></span></li>
        </ul>
      </div>
    </article>

    <div class="day">Tirsdag 1. des</div>
    <div class="sys"><span class="tm">09:00</span>Påminnelse sendt automatisk · MinRenovasjon og SMS</div>

    <div class="day">I går, søndag 6. des</div>
    <article class="msg in new">
      <div class="msg-h"><b>${SAK.innsender.navn}</b><span class="w">· innsender</span>
        <span class="dl">19:42 · MinRenovasjon · <span class="tag new">ikke besvart</span></span></div>
      <div class="msg-b">
        <p>${SAK.svarTekst[0]}</p>
        <p>${SAK.svarTekst[1]}</p>
      </div>
      <div class="atts">
        <span class="att">${icon('file-text', { size: 13 })}Fullmakt_Solveig_Nordvik.pdf <span class="sz">· 1 side</span></span>
      </div>
    </article>
  </div>
</div>`;

const composer = `
<div class="comp-wrap">
  <div class="col comp" data-fit="meldingseditor">
    <div class="comp-top">
      <span class="k">Til</span><b>${SAK.innsender.navn}</b><span class="k">· innsender</span>
      <span class="vsep" style="margin:0 6px"></span>
      <span class="k">Type</span>${pick('Foreløpig svar')}
      <span class="grow"></span>
      <button class="btn quiet">KI-hjelp${icon('chevron-down', { size: 14, cls: 'caret' })}</button>
      <button class="btn quiet">Maler${icon('chevron-down', { size: 14, cls: 'caret' })}</button>
      <button class="btn quiet icon" aria-label="Legg ved fil">${icon('paperclip', { size: 15 })}</button>
    </div>

    <ul class="rules" aria-label="Regelkontroll for denne meldingen">
      <li>${icon('list-checks', { size: 14 })}<span class="src">Regel</span><span><b>Ikke be om dokumentasjonen på nytt.</b> Forespørselen fra 17.&nbsp;nov står åpen til ${dato(SAK.ventefrist).replace(' ', '&nbsp;')}.</span></li>
      <li>${icon('list-checks', { size: 14 })}<span class="src">Regel</span><span><b>Satt opp som foreløpig svar.</b> Ventefristen 15.&nbsp;des går ut etter svarfristen 12.&nbsp;des, så svaret må si når vedtaket kan ventes.</span></li>
    </ul>

    <div class="comp-ed">
      <div class="ph">Skriv svaret, eller bruk forslaget under</div>
      <div class="sugg">
        <div class="sugg-h"><span class="lbl">KI-forslag · ikke satt inn</span><span class="q">Svarer på tre spørsmål fra Kari: bekreftelse fra sykehjemmet · fritak fra 1.&nbsp;okt · dunkene</span></div>
        <div class="sugg-b">
          <p>Hei Kari. Takk for fullmakten, vi har mottatt den. <span class="chk">En skriftlig bekreftelse fra Parkgården sykehjem er nok</span>${sjekk}, så lenge den viser at Solveig har fått langtidsplass og fra hvilken dato. Du kan laste den opp på forespørselen du allerede har fått i MinRenovasjon. Fristen er fortsatt 15.&nbsp;desember. Når vi har fått bekreftelsen, regner vi med å fatte vedtak innen ${dato(SAK.nySvarfrist).replace('des', 'desember').replace(' ', '&nbsp;')}.</p>
          <p>Fritaket kan ikke gjelde fra 1.&nbsp;oktober, fordi søknaden må være sendt før fritaksperioden starter. Det kan gjelde fra 1.&nbsp;desember, slik du søkte om. Blir søknaden innvilget, henter vi inn dunkene og setter dem ut igjen før fritaket utløper. Fritaket opphører hvis boligen blir solgt eller tatt i bruk – gi oss beskjed hvis det skjer.</p>
          <p>Vennlig hilsen Ingrid Solberg, SHMIL</p>
        </div>
        <div class="sugg-src">
          <span>Bygger på</span><a href="#">Melding 6. des</a><a href="#">Forespørsel 17. nov</a><a href="#">Forskriften § 16</a><a href="#">Plan for fritak</a>
          <span class="warn">${sjekk}Kontroller selv: § 16 sier ikke hva som godtas som dokumentasjon</span>
        </div>
        <div class="sugg-a">
          <button class="btn primary">Sett inn og rediger</button>
          <button class="btn">Nytt forslag</button>
          <button class="btn quiet">Forkast</button>
        </div>
      </div>
    </div>

    <div class="sendline">
      <span class="f"><span class="k">Kanal</span>${pick('MinRenovasjon')}</span>
      <span class="f">${cb(true)}SMS-varsel</span>
      <span class="f">${cb(true)}Journalfør</span>
      <span class="f"><span class="k">Ventefrist</span>${pick(dato(SAK.ventefrist))}</span>
      <div class="after" id="send-hvorfor">Etter sending: Venter på innbygger · svarfrist ${dato(SAK.nySvarfrist)}<div class="why">Sett inn eller forkast forslaget først</div></div>
      <button class="btn" aria-disabled="true" aria-describedby="send-hvorfor">${icon('lock', { size: 13 })}Send</button>
    </div>
  </div>
</div>`;

const pane = `
<aside class="pane" aria-label="Vist ved siden av: Avtale og gebyr">
  <div class="pane-h"><span class="k">Ved siden av</span>${pick('Avtale og gebyr')}<span class="grow"></span><button class="btn quiet icon" aria-label="Lukk panelet">${icon('x', { size: 16 })}</button></div>
  <div class="pane-b" data-fit="sidepanel">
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
  </div>
</aside>`;

export default page({
  title: `Sak ${SAK.nr} – Dialog – eRenovasjon`,
  body: caseShell({
    fane: 'Dialog', skriver: true,
    body: `<div class="dlg"><div class="dlg-main">${thread}${composer}</div>${pane}</div>`,
  }),
});
