// Skjermbilde 1 – Oppgaveoversikten: «Mine saker», gruppert etter hvem som må gjøre noe nå, med forhåndsvisning.
import { page, icon, kbd, sep, sidebar, glyph, frist, nesteSteg, foresporsel } from '../ui.mjs';
import { SAKER, GRUPPER, SAK, SAKSTYPER, STATUS, NOW, dato, dagerTil } from '../data.mjs';

const apne = SAKER.filter(s => s.gruppe !== 'ferdig');
const tall = {
  dinTur: SAKER.filter(s => s.gruppe === 'meg').length,
  nyeSvar: apne.filter(s => s.ulest).length,
  over: apne.filter(s => s.frist && dagerTil(s.frist) < 0).length,
  uke: apne.filter(s => s.frist && dagerTil(s.frist) >= 0 && dagerTil(s.frist) <= 6).length,
  ferdig: SAKER.filter(s => s.gruppe === 'ferdig').length,
};

// Statuscellen gjentar aldri gruppenavnet: saker som venter på innbygger viser ventefristen i stedet.
const statusCelle = s => s.status === 'venterInnbygger' ? `Ventefrist ${dato(s.vent)}` : STATUS[s.status].navn;

function row(s) {
  const cls = [s.valgt ? 'sel' : '', s.ulest ? 'unread' : '', s.gruppe === 'innbygger' || s.gruppe === 'andre' ? 'wait' : '', s.gruppe === 'tid' ? 'plan' : '', s.gruppe === 'ferdig' ? 'done' : ''].join(' ');
  const sig = s.gruppe === 'ferdig' ? glyph('ferdig', 13)
    : `${s.ulest ? `<span class="dot" title="${s.ulest} ${s.ulest > 1 ? 'uleste svar' : 'ulest svar'}"></span>` : '<span></span>'}${s.prio === 'hoy' ? '<span class="tag prio" title="Høy prioritet">Høy</span>' : ''}`;
  return `
  <div class="q-row ${cls}" role="row">
    <div class="sig">${sig}</div>
    <div class="next trunc">${s.neste}</div>
    <div class="addr">${s.adresse}, ${s.sted} <span>· ${s.soker}</span></div>
    <div class="ty trunc">${SAKSTYPER[s.type].navn}</div>
    <div class="stt trunc">${statusCelle(s)}</div>
    <div>${frist(s.frist)}</div>
    <div class="last"><span class="who">${s.siste[0]}</span><span class="when">· ${s.siste[1]}</span></div>
    <div class="rec r">${dato(s.mottatt)}</div>
  </div>`;
}

function group(g) {
  const rows = SAKER.filter(s => s.gruppe === g.id);
  const n = g.lukket ? g.antall : rows.length;
  return `
  <div class="q-group" role="rowgroup">
    ${icon(g.lukket ? 'chevron-right' : 'chevron-down', { size: 14, cls: 'chev' })}
    ${glyph(g.glyph)}
    <span class="gn">${g.navn}</span><span class="gc">${n}</span>
    ${g.hint ? `<span class="gh">${g.hint}</span>` : ''}
    ${g.id === 'ufordelt' ? `<a class="lnk ga" href="#">Vis og ta en sak</a>` : ''}
  </div>
  ${g.lukket ? '' : rows.map(row).join('')}`;
}

const faser = ['Mottatt', 'Behandling', 'Vedtak', 'Gjennomføring', 'Avsluttet'];

const peek = `
<aside class="peek" aria-label="Forhåndsvisning av valgt sak">
  <div class="peek-bar">
    <span>Sak ${SAK.nr}</span>
    <span class="grow"></span>
    <button class="btn" style="margin-right:2px">Åpne sak ${kbd('↵')}</button>
    <button class="btn quiet icon" aria-label="Lukk forhåndsvisning">${icon('x', { size: 16 })}</button>
  </div>
  <div class="peek-body" data-fit="forhåndsvisning">
    <h2 class="peek-title">${SAK.adresse}, ${SAK.sted}</h2>
    <div class="peek-sub">${SAK.tittel}</div>
    <div class="peek-sub">${SAK.innsender.navn} for ${SAK.eier.navn} (abonnent)</div>
    <div class="peek-sub muted">${SAK.eiendom}${sep}Avtale ${SAK.avtale.nr}</div>
    <ol class="phases" aria-label="Fase 2 av 5: Behandling">${faser.map((f, i) => `<li class="${i < 1 ? 'd' : i === 1 ? 'c' : ''}">${f}</li>`).join('')}</ol>

    <div class="sect">${nesteSteg({ tittel: false })}</div>

    <div class="sect">
      <div class="lbl">Siste melding <span class="r new">ulest</span></div>
      <div class="quote">
        <div class="from"><b>${SAK.innsender.navn}</b><span>MinRenovasjon · i går 19:42</span></div>
        <p>${SAK.svarTekst[0]}</p>
        <p>${SAK.svarTekst[1]}</p>
        <div class="atts">
          <span class="att">${icon('file-text', { size: 13 })}Fullmakt_Solveig_Nordvik.pdf</span>
        </div>
      </div>
    </div>

    <div class="sect">
      <div class="lbl">Forespørsel 17. nov <span class="r">1 av 2 mottatt</span></div>
      ${foresporsel}
    </div>

    <div class="sect">
      <div class="lbl">Saken kort</div>
      <dl class="kv">
        <dt>Fritaksperiode</dt><dd>${dato(SAK.periode.fra, { aar: true })} – ${dato(SAK.periode.til)}</dd>
        <dt>Begrunnelse</dt><dd>Eier på sykehjem, boligen står tom</dd>
        <dt>Regelkontroll</dt><dd>3 oppfylt · 1 til vurdering · 1 mangler</dd>
        <dt>Abonnement</dt><dd>${SAK.avtale.type}</dd>
        <dt>Gebyrendring</dt><dd>${SAK.gebyr.endring} ved innvilgelse <span class="x">· forslag</span></dd>
      </dl>
    </div>

    <div class="sect">
      <div class="lbl">Tidligere i saken</div>
      <ol class="log">
        <li><span class="d">1. des</span><span>Påminnelse sendt automatisk</span></li>
        <li><span class="d">17. nov</span><span>Du ba om fullmakt og bekreftelse på langtidsplass</span></li>
        <li><span class="d">13. nov</span><span>Tildelt deg av Tone Eriksen</span></li>
        <li><span class="d">12. nov</span><span>Søknad mottatt i MinRenovasjon</span></li>
      </ol>
    </div>
  </div>
  <div class="peek-foot">
    <button class="btn quiet">${icon('user-round', { size: 14 })}Tildel</button>
    <button class="btn quiet">${icon('alarm-clock', { size: 14 })}Utsett</button>
    <button class="btn quiet">${icon('sticky-note', { size: 14 })}Internt notat</button>
    <span class="grow"></span>
    <button class="btn quiet icon" aria-label="Flere handlinger, blant annet Endre status">${icon('ellipsis', { size: 16 })}</button>
  </div>
</aside>`;

export default page({
  title: 'Mine saker – eRenovasjon',
  body: `
<div class="app queue">
  ${sidebar('mine')}
  <main class="main">
    <header class="q-head">
      <h1 class="q-title">Mine saker</h1>
      <div class="q-sum">
        <a href="#"><b>${tall.dinTur}</b> din tur</a>${sep}
        <a href="#"><b>${tall.nyeSvar}</b> med nye svar</a>${sep}
        <a class="over" href="#"><b>${tall.over}</b> over frist</a>${sep}
        <a href="#"><b>${tall.uke}</b> har svarfrist denne uken</a>${sep}
        <a class="ok" href="#"><b>${tall.ferdig}</b> ferdig i dag</a>
      </div>
      <span class="grow"></span>
      <button class="btn quiet">${icon('list-filter', { size: 15 })}Filter</button>
      <button class="btn quiet">${icon('sliders-horizontal', { size: 15 })}Visning</button>
      <button class="btn" style="margin-left:6px">${icon('plus', { size: 15 })}Ny sak</button>
    </header>
    <div class="cols" role="row">
      <div></div><div>Neste steg</div><div>Adresse · innsender</div><div>Sakstype</div><div>Status</div>
      <div><span class="sort">Svarfrist${icon('arrow-up', { size: 12, stroke: 2.25 })}</span></div><div>Siste aktivitet</div><div class="r">Mottatt</div>
    </div>
    <div class="q-list" data-fit="saksliste">
      ${GRUPPER.map(group).join('')}
    </div>
    <footer class="q-foot">
      <span class="k">${kbd('J')}${kbd('K')} flytt</span>
      <span class="k">${kbd('↵')} åpne</span>
      <span class="k">${kbd('S')} svar</span>
      <span class="k">${kbd('T')} tildel</span>
      <span class="k">${kbd('?')} alle snarveier</span>
      <span class="grow"></span>
      <span>Oppdatert ${NOW.klokke}</span>
    </footer>
  </main>
  ${peek}
</div>`,
});
