// Fiktive demodata for designskissene. Alle personer, adresser, avtaler og saker er oppdiktet.
// Samme datasett brukes på tvers av alle arbeidsflater, og alle datoer regnes ut fra I_DAG.

export const I_DAG = '2026-12-07'; // mandag
export const NOW = { klokke: '08:12' };

const MND = ['jan', 'feb', 'mar', 'apr', 'mai', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'des'];
const dag = iso => new Date(iso + 'T12:00:00Z');
/** Ett datoformat overalt: «12. des» (år bare når det ikke er inneværende år). */
export function dato(iso, { aar = false } = {}) {
  const d = dag(iso);
  const y = d.getUTCFullYear();
  return `${d.getUTCDate()}. ${MND[d.getUTCMonth()]}${aar || y !== dag(I_DAG).getUTCFullYear() ? ' ' + y : ''}`;
}
export const dagerTil = iso => Math.round((dag(iso) - dag(I_DAG)) / 86400000);

export const SAKSBEHANDLERE = {
  IS: { navn: 'Ingrid Solberg', init: 'IS', rolle: 'Saksbehandler' },
  JH: { navn: 'Jonas Haugen', init: 'JH', rolle: 'Saksbehandler' },
  ML: { navn: 'Marte Lien', init: 'ML', rolle: 'Kundebehandler' },
  AB: { navn: 'Anders Bakken', init: 'AB', rolle: 'Saksbehandler' },
  TE: { navn: 'Tone Eriksen', init: 'TE', rolle: 'Fagleder' },
};
export const MEG = 'IS';

// Sakstyper er konfigurasjon: hver type har eget skjema, regelsett, maler og gjennomføringsplan.
export const SAKSTYPER = {
  fritak: { navn: 'Fritak', lang: 'Midlertidig fritak fra renovasjonsgebyr' },
  henteavstand: { navn: 'Henteavstand', lang: 'Søknad om endret henteavstand' },
  kompost: { navn: 'Kompostering', lang: 'Søknad om hjemmekompostering' },
  nabodeling: { navn: 'Nabodeling', lang: 'Søknad om deling av beholdere med nabo' },
  beholder: { navn: 'Beholder', lang: 'Endring av beholder' },
  klage: { navn: 'Gebyrklage', lang: 'Klage på renovasjonsgebyr' },
  henvendelse: { navn: 'Henvendelse', lang: 'Generell henvendelse' },
  avvik: { navn: 'Avvik', lang: 'Oppfølging av renovasjonsavvik' },
};

// Fase = hvor i forløpet saken er. Status = konkret tilstand, og sier hvem som må gjøre noe.
export const FASER = ['Mottatt', 'Behandling', 'Vedtak', 'Gjennomføring', 'Avsluttet'];

export const STATUS = {
  ny: { navn: 'Ny', fase: 0, ball: 'ufordelt', glyph: 'ny' },
  tildelt: { navn: 'Tildelt', fase: 0, ball: 'meg', glyph: 'tildelt' },
  vurderes: { navn: 'Til vurdering', fase: 1, ball: 'meg', glyph: 'behandles' },
  svar: { navn: 'Svar mottatt', fase: 1, ball: 'meg', glyph: 'svar' },
  uttalelse: { navn: 'Uttalelse mottatt', fase: 1, ball: 'meg', glyph: 'svar' },
  svarDrift: { navn: 'Svar fra drift', fase: 1, ball: 'meg', glyph: 'svar' },
  venterInnbygger: { navn: 'Venter på innbygger', fase: 1, ball: 'innbygger', glyph: 'venter' },
  venterDrift: { navn: 'Venter på drift', fase: 1, ball: 'andre', glyph: 'venter' },
  klagenemnd: { navn: 'Hos klagenemnda', fase: 1, ball: 'andre', glyph: 'venter' },
  klarVedtak: { navn: 'Klar for vedtak', fase: 2, ball: 'meg', glyph: 'klar' },
  innhenting: { navn: 'Innhenting bestilt', fase: 3, ball: 'tid', glyph: 'oppfolging' },
  fritakLoper: { navn: 'Fritak løper', fase: 3, ball: 'tid', glyph: 'oppfolging' },
  avsluttet: { navn: 'Avsluttet', fase: 4, ball: 'ingen', glyph: 'ferdig' },
};

// neste = én setning om neste steg. For saker som venter: hva vi venter på (ventefristen står i statuskolonnen).
// siste = hvem som sist gjorde noe (rolle) og når. Svarfrist = mottatt + 1 måned, kortere servicemål for avvik og henvendelser.
export const SAKER = [
  // ── Din tur ───────────────────────────────────────────────────────
  { nr: '2026/1794', type: 'klage', adresse: 'Nyrudvegen 8', sted: 'Mosjøen', soker: 'Harald Mikalsen', mottatt: '2026-11-01', frist: '2026-12-01',
    status: 'uttalelse', prio: 'hoy', neste: 'Send foreløpig svar – fristen gikk ut 1. des', siste: ['Økonomi', 'fre 14:20'], gruppe: 'meg' },
  { nr: '2026/1902', type: 'avvik', adresse: 'Sjøvegen 41', sted: 'Sandnessjøen', soker: 'Odd-Arne Dahl', mottatt: '2026-12-02', frist: '2026-12-07',
    status: 'svarDrift', prio: 'hoy', neste: 'Bekreft ny hentedag til innbyggeren', siste: ['Drift', 'i dag 07:40'], gruppe: 'meg' },
  { nr: '2026/1911', type: 'henvendelse', adresse: 'Vikavegen 112', sted: 'Sømna', soker: 'Bjørn Tore Aasen', mottatt: '2026-12-04', frist: '2026-12-08',
    status: 'tildelt', neste: 'Ring tilbake om spørsmål til siste faktura', siste: ['Kundesenter', 'fre 15:05'], gruppe: 'meg' },
  { nr: '2026/1856', type: 'henteavstand', adresse: 'Storåsen 27', sted: 'Brønnøysund', soker: 'Line Johansen', mottatt: '2026-11-09', frist: '2026-12-09',
    status: 'svar', ulest: 2, neste: 'Vurder bildene av hentestedet', siste: ['Innbygger', 'lør 11:15'], gruppe: 'meg' },
  { nr: '2026/1838', type: 'kompost', adresse: 'Lilleåsen 5', sted: 'Leirfjord', soker: 'Eirik Storvik', mottatt: '2026-11-10', frist: '2026-12-10',
    status: 'klarVedtak', neste: 'Fatt vedtak – alle vilkår er oppfylt', siste: ['Du', 'fre 11:02'], gruppe: 'meg' },
  { nr: '2026/1873', type: 'fritak', adresse: 'Bjørkåsvegen 14', sted: 'Mosjøen', soker: 'Kari Nordvik', mottatt: '2026-11-12', frist: '2026-12-12',
    status: 'svar', ulest: 1, valgt: true, neste: 'Vurder fullmakten og svar Kari', siste: ['Innbygger', 'i går 19:42'], gruppe: 'meg' },
  { nr: '2026/1861', type: 'nabodeling', adresse: 'Fjordvegen 3 og 5', sted: 'Herøy', soker: 'Anne-Grete Moe', mottatt: '2026-11-14', frist: '2026-12-14',
    status: 'klarVedtak', neste: 'Fatt vedtak – naboen har samtykket', siste: ['Innbygger', 'tor 20:31'], gruppe: 'meg' },
  { nr: '2026/1889', type: 'fritak', adresse: 'Granvegen 22', sted: 'Trofors', soker: 'Per Kristian Almås', mottatt: '2026-11-24', frist: '2026-12-24',
    status: 'vurderes', neste: 'Vurder søknaden – regelkontrollen er ferdig', siste: ['Du', '26. nov'], gruppe: 'meg' },
  { nr: '2026/1915', type: 'beholder', adresse: 'Skogbrynet 9', sted: 'Mosjøen', soker: 'Camilla Nyheim', mottatt: '2026-12-05', frist: '2027-01-05',
    status: 'tildelt', neste: 'Start behandling – ønsker større beholder', siste: ['Fagleder', 'i dag 07:55'], gruppe: 'meg' },

  // ── Venter på innbygger ───────────────────────────────────────────
  { nr: '2026/1869', type: 'beholder', adresse: 'Elvebakken 2 B', sted: 'Mosjøen', soker: 'Amir Al-Hassan', mottatt: '2026-11-16', frist: '2026-12-16',
    status: 'venterInnbygger', neste: 'Valg av beholderstørrelse', vent: '2026-12-09', siste: ['Du', '2. des'], gruppe: 'innbygger' },
  { nr: '2026/1847', type: 'henteavstand', adresse: 'Kvalnesvegen 60', sted: 'Dønna', soker: 'Roger Edvardsen', mottatt: '2026-11-11', frist: '2026-12-11',
    status: 'venterInnbygger', neste: 'Bilder av hentestedet', vent: '2026-12-10', siste: ['Automatisk', '3. des'], gruppe: 'innbygger' },
  { nr: '2026/1878', type: 'kompost', adresse: 'Åsvegen 18', sted: 'Mosjøen', soker: 'Silje Rønning', mottatt: '2026-11-18', frist: '2026-12-18',
    status: 'venterInnbygger', neste: 'Egenerklæring om kompostering', vent: '2026-12-11', siste: ['Du', '27. nov'], gruppe: 'innbygger' },
  { nr: '2026/1880', type: 'klage', adresse: 'Hamnesvegen 15', sted: 'Vevelstad', soker: 'Torill Hansen', mottatt: '2026-11-18', frist: '2026-12-18',
    status: 'venterInnbygger', neste: 'Utdyping av klagen', vent: '2026-12-11', siste: ['Du', '2. des'], gruppe: 'innbygger' },
  { nr: '2026/1882', type: 'fritak', adresse: 'Nordvikvegen 7', sted: 'Vega', soker: 'Inger Marie Wika', mottatt: '2026-11-20', frist: '2026-12-20',
    status: 'venterInnbygger', neste: 'Dokumentasjon på fraflytting', vent: '2026-12-14', siste: ['Du', '30. nov'], gruppe: 'innbygger' },

  // ── Venter på andre ───────────────────────────────────────────────
  { nr: '2026/1865', type: 'henteavstand', adresse: 'Bergvegen 31', sted: 'Hattfjelldal', soker: 'Ole Sørensen', mottatt: '2026-11-15', frist: '2026-12-15',
    status: 'venterDrift', neste: 'Drift befarer hentestedet tor 10. des', siste: ['Du', '1. des'], gruppe: 'andre' },
  { nr: '2026/1812', type: 'klage', adresse: 'Havnegata 12', sted: 'Brønnøysund', soker: 'Stein Mortensen', mottatt: '2026-11-04', frist: null,
    status: 'klagenemnd', neste: 'Klagenemnda behandler saken i møte 17. des', siste: ['Du', '25. nov'], gruppe: 'andre' },

  // ── Planlagt (etter vedtak) ───────────────────────────────────────
  { nr: '2026/1701', type: 'fritak', adresse: 'Solbakken 4', sted: 'Sandnessjøen', soker: 'Gunnar Lund', mottatt: '2026-10-02', frist: null,
    status: 'innhenting', neste: 'Drift henter inn beholderne i uke 50', siste: ['Du', '30. nov'], gruppe: 'tid' },
  { nr: '2026/0942', type: 'fritak', adresse: 'Moavegen 19', sted: 'Mosjøen', soker: 'Astrid Jakobsen', mottatt: '2026-06-08', frist: null,
    status: 'fritakLoper', neste: 'Fritaket utløper 31. jan – varsel sendes 31. des', siste: ['Du', '22. jun'], gruppe: 'tid' },
  { nr: '2026/1755', type: 'kompost', adresse: 'Tverråvegen 11', sted: 'Leirfjord', soker: 'Knut Bakkejord', mottatt: '2026-10-13', frist: null,
    status: 'innhenting', neste: 'Matavfallsbeholderen hentes inn i uke 2', siste: ['Du', '19. nov'], gruppe: 'tid' },

  // ── Ferdig i dag ──────────────────────────────────────────────────
  { nr: '2026/1844', type: 'beholder', adresse: 'Kirkegata 30', sted: 'Mosjøen', soker: 'Hanne Lund', mottatt: '2026-11-10', frist: null,
    status: 'avsluttet', neste: 'Vedtak sendt – større beholder innvilget', siste: ['Du', 'i dag 08:03'], gruppe: 'ferdig' },
];

// Grupperingen svarer på «hvem må gjøre noe nå?».
export const GRUPPER = [
  { id: 'meg', navn: 'Din tur', glyph: 'behandles', hint: 'over frist og nærmeste svarfrist først' },
  { id: 'ufordelt', navn: 'Ufordelte i teamet', glyph: 'ny', lukket: true, antall: 3, hint: 'eldste mottatt 4. des' },
  { id: 'innbygger', navn: 'Venter på innbygger', glyph: 'venter', hint: 'påminnes automatisk etter 14 dager · tilbake til «Din tur» når ventefristen går ut' },
  { id: 'andre', navn: 'Venter på andre', glyph: 'venter', hint: 'drift, klagenemnd' },
  { id: 'tid', navn: 'Planlagt', glyph: 'oppfolging', hint: 'kommer tilbake til «Din tur» på dato' },
  { id: 'ferdig', navn: 'Ferdig i dag', glyph: 'ferdig', hint: '' },
];

// ── Hovedsaken som vises i alle tre skjermbilder ─────────────────────────
export const SAK = {
  nr: '2026/1873',
  type: 'fritak',
  tittel: 'Midlertidig fritak fra renovasjonsgebyr',
  adresse: 'Bjørkåsvegen 14',
  postnr: '8657',
  sted: 'Mosjøen',
  kommune: 'Vefsn',
  gnr: 104, bnr: 382,
  eiendom: 'gnr. 104 / bnr. 382',
  avtale: { nr: '104382-01', type: 'Husholdning, lite abonnement 140 l', siden: '1. mar 2009' },
  eier: { navn: 'Solveig Nordvik', rolle: 'Abonnent (eier)', fodt: 1938 },
  innsender: { navn: 'Kari Nordvik', fornavn: 'Kari', rolle: 'Innsender, datter av eier', tlf: '909 12 345', epost: 'kari.nordvik@example.com' },
  behandler: 'IS',
  mottatt: '2026-11-12',
  svarfrist: '2026-12-12',
  ventefrist: '2026-12-15',
  status: 'svar',
  periode: { fra: '2026-12-01', til: '2027-05-31' },
  nySvarfrist: '2026-12-22', // foreslått ny svarfrist når svaret sendes som foreløpig svar
  nesteSteg: 'Vurder fullmakten og svar Kari',
  hvorfor: 'Forespørselen fra 17.&nbsp;nov står åpen – ikke be om dokumentasjonen på nytt.',
  svarTekst: [
    'Hei! Legger ved fullmakt fra mor. Vedtaket om langtidsplass har vi ikke fått skriftlig ennå – holder det med en bekreftelse fra Parkgården sykehjem?',
    'Og kan fritaket gjelde fra 1. oktober, da hun flyttet? Lurer også på hva som skjer med dunkene.',
  ],
  // Regelkontroll: maskinelle kontroller mot matrikkel, avtale og søknad. Ingen KI.
  // kilde = hvor vilkåret kommer fra. s = ok | vurder (saksbehandler må ta stilling) | mangler (venter på innbygger).
  regler: [
    { t: 'Innsender har rett til å søke', kilde: '§ 2', r: 'Til vurdering', d: 'Kari Nordvik er ikke abonnent. Fullmakt fra Solveig Nordvik kom 6.&nbsp;des.', s: 'vurder' },
    { t: 'Boligen er fraflyttet', kilde: '§ 16', r: 'Mangler', d: 'Bekreftelse på langtidsplass er etterspurt. Ventefrist 15.&nbsp;des.', s: 'mangler' },
    { t: 'Søkt før fritaksperioden starter', kilde: '§ 16', r: '19 dager før', s: 'ok' },
    { t: 'Boligen er ikke solgt eller tatt i bruk', kilde: '§ 16', r: 'Ingen eierskifte', s: 'ok' },
    { t: 'Perioden er minst 6 måneder', kilde: 'Retningslinjer', r: '6 måneder', s: 'ok' },
  ],
  // Beholdere og gebyrlinjer på avtalen (fiktive tall).
  beholdere: [
    { fraksjon: 'Restavfall', str: '140 l', hent: 'hver 4. uke' },
    { fraksjon: 'Matavfall', str: '140 l', hent: 'hver 2. uke' },
    { fraksjon: 'Papir og papp', str: '240 l', hent: 'hver 4. uke' },
    { fraksjon: 'Glass og metall', str: '140 l', hent: 'hver 8. uke' },
  ],
  // § 16: redusert gebyr for de månedene i året boligen står ubebodd. 6 318 kr/år = 526,50 kr per måned.
  gebyr: {
    aar: '6 318 kr',
    reduksjon: [
      { ar: '2026', mnd: 'desember', n: '1 måned', belop: '−526,50 kr' },
      { ar: '2027', mnd: 'januar–mai', n: '5 måneder', belop: '−2 632,50 kr' },
    ],
    sum: '−3 159,00 kr',
    endring: '−3 159 kr',
    faktura: '20. okt 2026 <span class="x">· 1 053 kr · betalt</span>',
  },
  // Gjennomføringsplan hvis søknaden innvilges (mal for sakstypen Fritak).
  plan: [
    { nar: 'Ved vedtak', hva: 'Gebyret reduseres, desember krediteres', hvem: 'Automatisk' },
    { nar: 'Innen 14 dager', hva: 'Beholderne hentes inn', hvem: 'Drift' },
    { nar: '1. mai 2027', hva: 'Innbygger varsles om at fritaket utløper', hvem: 'Automatisk' },
    { nar: 'Uke 22 2027', hva: 'Beholderne settes ut igjen', hvem: 'Drift' },
    { nar: '1. jun 2027', hva: 'Gebyret løper som før', hvem: 'Automatisk' },
  ],
};
