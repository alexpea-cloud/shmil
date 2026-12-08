# Saksbehandlingsflate for eRenovasjon – fase 1: designretning

Tre skjermbilder av ett sammenhengende konsept, med research, informasjonsarkitektur og begrunnelser.
Dette er statiske designskisser. Den klikkbare prototypen (fase 2) er ikke påbegynt.

| | Skjermbilde | Fil (3840 × 2160, PC-format 1920 × 1080 i dobbel oppløsning) |
|---|---|---|
| 1 | Oppgaveoversikten | [skjermbilder/01-oppgaveoversikt.png](skjermbilder/01-oppgaveoversikt.png) |
| 2 | Hovedvisningen for en sak | [skjermbilder/02-sak-oversikt.png](skjermbilder/02-sak-oversikt.png) |
| 3 | Dialog med innbygger, med KI-assistanse | [skjermbilder/03-sak-dialog.png](skjermbilder/03-sak-dialog.png) |

Alle tre viser samme sak (2026/1873, midlertidig fritak, Bjørkåsvegen 14 i Mosjøen) og samme arbeidsdag.
Personer, adresser, avtaler og beløp er oppdiktet.

## 1. Research

### Hva som faktisk er undersøkt

**Lest i fulltekst** (leverandørenes egne hjelpesider, dokumentasjon og designartikler – rundt 210 sider):

| Område | Kilder (antall sider) |
|---|---|
| Arbeidskø og saksside | Linear (17), Attio (11), Pipedrive (10) |
| Innboks og kundedialog | Intercom (16), Front (14), Help Scout (10) |
| Helpdesk | Zendesk (23), HubSpot Service Hub (12), Jira Service Management (15) |
| Store saksplattformer | Dynamics 365 Customer Service (21), Salesforce Service Cloud (16), ServiceNow (11) |
| KI og tverrgående UX | Shape of AI (8), Ministry of Justice Design System (8), Nielsen Norman Group (5), Microsoft HAX (2), samt KI-sidene til Intercom, Zendesk og Linear |
| Norsk kontekst | SHMILs renovasjonsforskrift på Lovdata (FOR-2022-11-09-2179, hele), Norkarts omtale av Komtek eRenovasjon (hele) |

**Bare sett som søkeutdrag, ikke lest:** SHMILs retningslinjer til forskriften og prislisten for 2026, Aksel (NAV), Designsystemet (Digdir) og Skatteetatens designsystem, Digdir og KS om KI, dokumentasjon for SvarUt og Noark 5, IBM Carbon, GOV.UK Design System og Google PAIR. Det som bygger på disse, er merket som antakelser under.

**Ikke undersøkt:**
- Norkarts prototype «Søk og sak» – bevisst, etter avtale.
- Ingen av produktene er prøvd i bruk. Jeg har lest hvordan leverandørene selv beskriver grensesnittene, ikke klikket i dem, og bildene i hjelpesidene er ikke studert.
- Sider som var sperret eller ga feil: blant annet Salesforce Lightning Design System, ServiceNow Horizon og enkelte Linear- og Zendesk-sider.

**Kontroll:** Et utvalg på 87 påstander fra researchen ble etterprøvd mot kildesidene av en uavhengig kontrollør. 37 holdt fullt ut, 42 delvis (riktig kjerne, upresise detaljer), 4 kunne ikke sjekkes og 4 holdt ikke. Prinsippene under bygger på det som holdt.

### Hva jeg tok med, fra hvem og hvorfor

| Prinsipp i konseptet | Hentet fra | Hvorfor |
|---|---|---|
| **Tilstand på to nivåer, pluss hvem som må handle.** Fem faste faser, konkret status inni, og én part som «har ballen». | Linear og Zendesk (faste statuskategorier med egne statuser inni), Intercom og Front (samme), ServiceNow (egen «action status» ved siden av tilstanden) | Dette er det gjennomgående mønsteret, og det løser kravet om å skille fase fra status. |
| **Køen er gruppert etter hvem som må gjøre noe.** Bare «Din tur» teller som arbeid. | Linear (Mine saker i «fokusrekkefølge»), Help Scout (bare aktive telles), Front (Åpen / Senere / Ferdig), Attio («Action needed») | Saksbehandleren skal se hva som skal gjøres nå, ikke lese statuser og oversette selv. |
| **Venting er en dato og en regel.** Saken kommer tilbake av seg selv. | Help Scout og Front (utsettelse som oppheves når kunden svarer), Linear (utsatt til tid eller ny aktivitet), Zendesk (Pending blir Open når innsender svarer) | Gjør «Venter på innbygger» trygt, og er grunnlaget for at systemet ikke foreslår å be om det samme to ganger. |
| **Én fristindikator per rad, tre nivåer.** | Linear (ett SLA-ikon som eskalerer), Zendesk og Intercom (frist-merke med få farger) | Farge brukes bare der den betyr noe. |
| **Forhåndsvisning ved siden av lista, og tastatur.** | Linear (forhåndsvisning med mellomrom, J/K), Intercom (tabell med forhåndsvisning), Help Scout (snarveier kan slås av) | Mange saker med lite navigasjon. |
| **Én linje identitet og én blokk for «neste steg».** Ikke stablet topp. | Pipedrive («Focus» over historikken), MoJ (identity bar, én primærknapp), Attio (maks seks nøkkelfelt). Advarsel fra Dynamics og ServiceNow, der header, kommandolinje, prosesslinje og faner stables. | Svarer direkte på bekymringen om at toppområdet spiser skjermen. |
| **Forløpet ligger i en smal, fast kolonne og er ikke bundet til status.** | Salesforce Path og Dynamics prosessflyt (smal stripe med detaljer ved behov). Advarsel: Path er bundet til ett statusfelt og kan ikke vise venting. | Fremdrift vises som utfall, ikke som tekniske hendelser. |
| **Sendeknappen sier hva som skjer etterpå.** | Zendesk («Submit as …»), HubSpot (send + status), Front («Send & snooze»), Help Scout (status i editorens bunnlinje) | Sending og statusendring er én handling for saksbehandleren. |
| **KI inne i meldingsarbeidet, ikke som eget sted.** Forslag settes inn, redigeres eller forkastes. Kildene vises. | Zendesk auto assist (forslag i editoren, godkjenn / rediger / avvis), Intercom, Help Scout og Front (utkast med kilder, gjennomgang før sending), Attio («cannot send emails without approval»), Shape of AI, NN/g, Microsoft HAX | KI skal hjelpe i arbeidet uten å dominere, og ingenting sendes uten saksbehandleren. |
| **Regelkontroll og KI ser ulike ut.** | Ingen kilde har et ferdig mønster. Nærmest: Linear (foreslå eller auto-bruk per felt), Shape of AI (merking og forbehold hver for seg) | Kravet er deres. Løsningen er min: regler er alltid en hakeliste med kilde per regel, KI er alltid tekst bak stiplet strek med etiketten «KI-forslag» og «Kontroller selv». |
| **Nøytral flate, farge bare for handling, frist og fullført.** | Linear (redesign 2024 og 2026: dempet ramme, færre ikoner og streker), MoJ. Carbon (status = form + farge + tekst) er bare sett som utdrag. | Unngår dashbord-preget og gjør det lett å se hva som krever noe. |

### Norsk kontekst som demoen bygger på

Lest i forskriften: fritak kan søkes når boligen er fraflyttet, gebyret reduseres for de månedene i året boligen står ubebodd, skriftlig søknad skal sendes i forkant av ønsket fritaksperiode, og fritaket opphører når boligen tas i bruk eller selges (§ 16). Det gis ikke rabatt for hjemmekompostering (§ 7). Naboer kan søke om felles dunker (§ 6). Abonnent er eieren av eiendommen (§ 2). Klager på SHMILs vedtak avgjøres i klagenemnd valgt av representantskapet (§ 16).

Antakelser dere må rette:
- **Gebyrendringen.** Jeg har lest «redusert gebyr for de månedene boligen står ubebodd» som at årsgebyret reduseres med en tolvdel per måned. Hvis en fast del skal stå igjen, endres tallene, ikke oppsettet.
- **Minstetid på seks måneder.** Står ikke i § 16. Jeg har bare sett den i et søkeutdrag, og i regelkontrollen er den derfor merket «Retningslinjer», ikke «§ 16».
- **Beløp og abonnementsnavn** (fra søkeutdrag av prislisten), beholderstørrelser, tømmefrekvens, fakturaterminer og gjennomføringsplanen etter vedtak.
- **Hva som godtas som dokumentasjon.** Forskriften sier det ikke. Derfor ber KI-forslaget saksbehandleren kontrollere akkurat den setningen.
- **Svarfrist.** Satt til én måned etter mottak for søknader og klager, etter forvaltningsloven § 11 a om foreløpig svar. Avvik og henvendelser har fått kortere servicemål i demodataene.

## 2. Informasjonsarkitektur og navigasjon

**Tre nivåer:** kø → sak → arbeidsområde.

**Saksmodellen**
- **Fase:** Mottatt › Behandling › Vedtak › Gjennomføring › Avsluttet. Sier hvor i forløpet saken er.
- **Status:** konkret tilstand, for eksempel «Svar mottatt» eller «Venter på innbygger». Settes automatisk av det som faktisk skjer (forespørsel sendt, svar mottatt, vedtak fattet), og kan alltid overstyres for hånd.
- **Hvem har ballen:** saksbehandler, innbygger, andre (drift, klagenemnd) eller kalenderen (et planlagt steg).
- **To frister:** svarfrist (når SHMIL skylder svar) og ventefrist (hvor lenge vi venter på andre). Går ventefristen ut etter svarfristen, settes svaret opp som foreløpig svar med ny svarfrist. Det er dette skjermbilde 3 viser.
- **Forespørsel** er et eget objekt med hva det er bedt om, ventefrist og tilstand per punkt. Derfor vet systemet at dokumentasjon allerede er etterspurt.
- **Neste steg** regnes ut av regler, ett om gangen: ulest svar går foran alt, åpen forespørsel innenfor frist gir «venter» uten knapp, og så videre til «Fatt vedtak» og «Avslutt».
- **Gjennomføring** etter vedtak er en datert plan (gebyret reduseres, beholderne hentes inn, innbygger varsles før utløp, beholderne settes ut, gebyret løper som før). Steg som krever saksbehandleren, bringer saken tilbake i «Din tur» på sin dato.

**Navigasjon**
- **Global:** arbeidskøer (Mine saker, Ufordelte, Alle åpne), kolleger, lagrede visninger, oppslag (avtaler, eiendommer, abonnenter) og søk med Ctrl+K. Samme punkter i samme rekkefølge blir en smal skinne når en sak er åpen.
- **I saken:** én identitetslinje (44 px), den faste kolonnen **Saksløp** (280 px) og faner for arbeidsområdene: Oversikt, Vurdering og vedtak, Dialog, Avtale og gebyr, Dokumenter, Historikk. Fast ramme over innholdet er 84 px.
- **Hver opplysning har ett hjem:** adresse, eiendom, avtalenummer, prioritet, svarfrist og saksbehandler står i identitetslinjen. Status, neste steg, fase og parter står i Saksløp. Arbeidsflaten gjentar ingen av delene.
- **«Ved siden av»:** ett sidepanel om gangen (avtale og gebyr, søknad, regelverk, dokumenter, tidligere dialog). Det velges i panelets egen overskrift, så fanelinjen bare har arbeidsområder.
- **Mellom saker:** «6 av 9» med pil opp og ned følger rekkefølgen i køen. Etter sending tilbys neste sak.
- **Tastatur:** J/K flytter, Enter åpner, S svarer, T tildeler, ? viser alle. Enkelttaster kan slås av eller endres (WCAG 2.1.4).
- **Mindre skjermer:** under 1536 px blir Saksløp en smal skinne med neste steg på én linje under fanene, og forhåndsvisning og sidepanel legger seg over innholdet. Oversikten går fra tre til to kolonner. Dette er beskrevet, ikke tegnet: skissene er laget for 1920 × 1080.

## 3. Skjermbildene

**1 Oppgaveoversikten.** Én liste, gruppert etter hvem som må gjøre noe: Din tur, Ufordelte i teamet, Venter på innbygger, Venter på andre, Planlagt og Ferdig i dag. Første kolonne er neste steg som en setning. Statuskolonnen gjentar aldri gruppenavnet: for saker som venter på innbygger, viser den ventefristen. Forhåndsvisningen til høyre viser nok til å svare eller prioritere uten å åpne saken.

**2 Saken – Oversikt.** Saksløp til venstre svarer på hvor saken står, hva som er neste steg og hvem saken gjelder. Arbeidsflaten har tre kolonner: saken (søknad, regelkontroll, gjennomføring ved innvilgelse), avtale og gebyr (avtale, beholdere, gebyrendring, faktura) og dialog og dokumenter. Det er ingen KI på denne flaten.

**3 Saken – Dialog.** Tråden viser meldinger, automatiske hendelser som grå enkeltlinjer, leveringsstatus per melding og forespørselen med tilstand per punkt. Editoren ligger under tråden. Øverst i editoren står to regler (ikke be om dokumentasjonen på nytt, svaret må være foreløpig svar). Under ligger KI-forslaget, merket som ikke satt inn, med kilder og én setning saksbehandleren må kontrollere selv. Avtale og gebyr vises ved siden av.

## 4. Sentrale designvalg

**Der jeg utfordrer utgangspunktet**

1. **Fremdriftslinjen flyttes fra toppen til en smal venstrekolonne.** En vannrett linje øverst koster høyde på hver eneste fane. Loddrett tar den nesten ingen plass, den har rom for neste steg, og den står stille når dere bytter arbeidsområde.
2. **Køen sorteres etter hvem som må handle, ikke etter status.** Status står fortsatt på hver rad, men grupperingen svarer på «hva gjør jeg nå».
3. **KI finnes bare der den sparer arbeid, og har ingen egen farge.** Forslaget er en blokk i editoren med stiplet strek og tekstetikett, og stiplet strek brukes ikke til noe annet. Hovedvisningen har ingen KI-oppsummering: i en kort sak ville den bare gjentatt det som alt står på skjermen. I lange saker kan den hentes fram fra «KI-hjelp».
4. **Send er utilgjengelig så lenge et forslag ligger ubehandlet.** Saksbehandleren må ta teksten til seg (sette inn og kunne redigere) eller forkaste den. Det er porten mot at KI-tekst sendes uten godkjenning.
5. **Avtale og gebyr er ett arbeidsområde, ikke to.** Gebyrendringen leses alltid mot avtalen, og samme innhold kan vises ved siden av dialogen under samme navn.
6. **Journalføring og andre systemhendelser er ikke steg i forløpet.** De står som grå linjer i tråden og samles i Historikk. Saksløpet har bare de fem fasene, pluss det som gjenstår i den aktive fasen.
7. **Prioritet vises med en liten etikett, ikke med farge.** Briefen åpner for farge på prioritet. Jeg har latt være, slik at rødt bare betyr over frist.

**Fargene**
- Petrol: handling og «din tur» (knapper, lenker, ulest, til vurdering).
- Rav og rød: svarfrist om tre dager eller mindre, og over frist.
- Grønn: fullført eller oppfylt.
- Alt annet er gråtoner.

**Andre valg**
- Regelkontrollen er en hakeliste med kilde per regel (§ 2, § 16, retningslinjer) og forklaring bare der noe gjenstår.
- Kanal, SMS-varsel og journalføring er uavhengige valg på samme linje som Send, sammen med hva som skjer med saken etterpå.
- Ett dokumentområde for alt: søknad, vedlegg fra innbygger og utgående brev.
- All tekst har kontrast på minst 4,5:1, og kanter på skjemafelt minst 3:1. Status vises alltid med tekst, ikke bare med farge eller form.
- Motivasjon uten pynt: «Din tur» blir kortere, «Ferdig i dag» vokser og telles i overskriften.

**Kontroll av skissene**

Skjermbildene ble gransket av fem uavhengige lesere (kravene i briefen, visuelt håndverk, språk og domene, tilgjengelighet, saksbehandlerens hverdag), og funnene ble etterprøvd mot filene. Av 55 funn ble 23 bekreftet, 29 delvis bekreftet og 3 avvist. Det viktigste som ble rettet:
- Gjentakelser er fjernet. Manglende dokumentasjon sto fem steder på sakssiden, mottatt-datoen fire.
- Regel og KI hadde samme utseende. De har nå hver sin faste form.
- KI-forslaget lovte mer enn saken dekket («fullmakten er registrert») og ga innbyggeren en frist etter sakens egen svarfrist. Forslaget er nå et foreløpig svar.
- Regler uten hjemmel i § 16 er fjernet eller merket med riktig kilde. Gebyrendringen følger ordlyden i § 16.
- Status i køen gjentok fasen («Under behandling»). Den er nå konkret.

Ikke gjort: skjermbilder for smalere skjermer, tekst under ikonene i skinnen, og full utskriving av «5 d» i fristkolonnen.

**Dette bør dere ta stilling til før fase 2**
- Stemmer fasene og statusene med slik dere faktisk jobber, og hvilke sakstyper trenger egne steg?
- Hvilke regler skal regelkontrollen dekke for hver sakstype, hvor kommer de fra, og hva teller som dokumentasjon?
- Hvordan regnes redusert gebyr ved fritak hos dere?
- Skal ufordelte saker vises som en sammenslått gruppe i «Mine saker», eller bare som egen kø?

## Bygge skissene på nytt

```
node design/build.mjs     # lager HTML i design/dist/
node design/render.mjs    # lager PNG i design/skjermbilder/ (krever Playwright med Chromium)
```

Kildene ligger i `design/src/`: demodata (`data.mjs`), felles byggeklosser (`ui.mjs`), stilark (`styles.css`) og ett skjermbilde per fil i `screens/`. Ikonene er fra Lucide (ISC-lisens), skriften er Inter.
