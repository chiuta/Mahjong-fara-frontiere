# Mahjong fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.2.3 · **Lasta ĝisdatigo:** 2026-11-22

**Stato:** stabila; la revizio de 2026-10-27 aplikita (vidu CHANGELOG.md); unuigita loka multludanta ludo estas **planita**, ankoraŭ ne realigita · **Senrete:** kompleta (neniuj retaj petoj)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlaso de mahĝongaj variaĵoj, mahĝonga solitaro kun garantiite solvebla disdonado kaj mahĝongo por 4 ludantoj kontraŭ 3 AI (riichi, Honkongo, Siĉuano) — unusola HTML-dosiero, senrete, sen konto kaj sen reto.

**Rete:** https://chiuta.github.io/Mahjong-fara-frontiere/

![Mahjong fără frontiere: solitaro sur la aranĝo "Rano"](screenshot.en.png)

## Kio ĝi estas

Unudosiera aplikaĵo (`index.html`, ~263 KB) el la serio "sen landlimoj". Ĝi havas kvar langetojn: **Atlaso** (kartoj pri 8 variaĵoj), **Ludi** (la ludoj), **Reguloj kaj tabeloj** (la poentadaj tabeloj generitaj rekte el la kodo de la ludo) kaj **Pri**. La interfaco kaj ĉiuj longaj tekstoj estas en 8 lingvoj (rumana, angla, franca, itala, hispana, portugala, germana kaj hungara).

"Mahjong" estas ĝenerala termino. "Shanghai" estas la komerca nomo de solitara ludo de 1986; ĉi tie la ludo nomiĝas "Mahjong solitaire" (komerce konata kiel "Shanghai"); neniu registrita varmarko aperas en la titoloj.

## Funkcioj (kontrolitaj en la kodo kaj per testoj)

- **Mahĝonga solitaro** kun 8 aranĝoj desegnitaj de la aŭtoro (Flat, Pyramid, Cross, Frog, Dragon, Citadel, Butterfly, Tower; 72–144 steroj). Libera stero = nenio supre KAJ libera maldekstre aŭ dekstre. Floroj kongruas inter si, sezonoj kongruas inter si. La disdonadoj estas generataj **inverse** (el la malplena tabulo), do ili estas solveblaj; helpo (kontrolita aŭ per la generada atestilo, kiam la ceteraj steroj ankoraŭ respektas ĝin, aŭ per solvilo kun malalta nodbuĝeto; alie markita "nekontrolita"), senlima malfaro, miksado de la ceteraj steroj (ankoraŭ solvebla), reprodukebla disdonada numero (seed), zomo, klavaro.
- **Mahĝongo por 4 ludantoj (vi + 3 AI)** en tri variaĵoj: **japana riichi**, **Honkongo** kaj **Siĉuano** (vidu la suban tabelon). Regulmotoro disigita de la interfaco: tiro, forĵeto, pung/chow/kong (kun legaleco kontrolata de la motoro), venko 4 aroj + paro, 7 paroj, 13 orfoj, poentado, remizoj, rotacio de la disdonanto.
- **Riichi:** riichi, ippatsu, dora/ura-dora/aka, furiten (propra, provizora, post riichi), kuikae, chankan, rinshan, ĉesigita remizo pro naŭ finaj, specialaj remizoj (kvar ventoj, kvar kong, kvar riichi), nagashi mangan, pago tenpai, honba kaj riichi-bastonetoj; 42 eroj en la tabelo yaku/yakuman/bonuso; fu kaj han → poentoj.
- **Honkongo:** 136 aŭ 144 steroj, floroj kaj sezonoj kun anstataŭaj steroj, agordebla minimuma faan (0–5), limo (8/10/13), laŭvolaj sep paroj, du pagomanieroj ĉe forĵeto.
- **Siĉuano:** 108 steroj, mankanta koloro, sen chow, multoblaj venkoj ("sanga batalo", laŭvola), kong per aldono nur tuj post la tiro de la kvara stero (regulo MIL), kong-oj pagataj tuj, punoj pro elĉerpita remizo.
- **Didaktika AI** (heŭristika: shanten, ceteraj steroj, defendo; sen LLM). Ĝi **ne trompas**: ĝi decidas nur laŭ publikaj informoj + sia propra mano; testita. Eksplicita escepto: la opcio "Montri la manojn de la AI (nur por lernado)".
- AI-helpo por via movo (markita kiel heŭristiko, ne kiel verdikto), AI-rapideco, daŭro (unu mano / 4 / 8 rotacioj).
- Steroj desegnitaj per propra SVG (cirkloj, bambuo, signoj 一…九, ventoj 東南西北, drakoj 中發白, floroj, sezonoj), kun **aŭtomata detekto** de mankantaj ĉinaj glifoj kaj **latinliteran rezervon** (eblas elekti ĝin ankaŭ permane el la kapo).
- Malhela/hela temo, plena klavara subteno (sagoj, Enter/Space), anoncoj por ekranlegiloj, tuŝceloj ≥ 44 px, `prefers-reduced-motion`, 390 px sen horizontala rulumado.
- Simpla statistiko, loke konservita, nur en via foliumilo; en la langeto **Pri** la butono "Forigi lokan statistikon" forigas ĝin (kun konfirmo).
- **Ŝparvojoj por solitaro** (kun fokuso sur la tabulo): `H` helpo, `U` aŭ `Ctrl+Z` malfaro, `S` miksado, aldone al la sagoj kaj Enter/Space; la listo aperas sub la tabulo, en la 8 lingvoj.
- **La solitara ludo konserviĝas aŭtomate** (post ĉiu movo, malfaro aŭ miksado) kaj eblas daŭrigi ĝin el la langeto **Ludi** per la butono "↻ Daŭrigi konservitan ludon", en la 8 lingvoj. La konservo estas validigata dum legado (ekzistanta aranĝo, kompletaj paroj, kohera historio); difektitaj datumoj estas ignorataj. "Forigi lokan statistikon" ankaŭ forigas la konservitan ludon.

## Variaĵoj

| Variaĵo | Ludebla? | ⚠ Proksimumoj (mallonge; plena listo en la aplikaĵo) |
|---|---|---|
| Mahĝonga solitaro | jes | propraj aranĝoj; sub 144 steroj oni uzas subaron de paroj; la garantio de solveblo validas por la disdonado kaj miksadoj, ne por ĉiu movo; la helpo estas kontrolata nur per atestilo aŭ kiam la solvilo (kun malalta buĝeto) finiĝas |
| Japana riichi | jes | neniu duobla/triobla ron (prioritato al la plej proksima ludanto), neniu pao, renhou, chankan sur kaŝita kong, uma/oka kaj "subita morto"; renchan sen agari-yame; kazoe yakuman aktiva; neniuj lokaj yaku |
| Honkongo | jes | la tabelo faan → poentoj ("duone pika") kaj la pagomanieroj estas dokumentita elekto; mankas: venko per duobla kong kaj la tuja venko per 7 floroj; unu sola venkinto ĉe forĵeto |
| Siĉuano | jes | neniu interŝanĝo de 3 steroj; la mankanta koloro estas publika; la "florporko" pagas 48 egale dividitajn (la fonto ne diras al kiu); simpligitaj punoj |
| MCR (oficiala ĉina) | nur atlaso | — |
| Tajvana mahĝongo (16 steroj) | nur atlaso | — |
| Usona mahĝongo | nur atlaso | la ĉiujara karto ne estas reprodukata |
| Sanma (3 ludantoj, Japanio) | nur atlaso | — |

## Uzogvidilo

1. Malfermu `index.html` (aŭ la paĝon Live). Elektu la lingvon, la temon kaj, se la steroj aspektas strange, "Simboloj de steroj".
2. Langeto **Atlaso**: legu la kartojn (reguloj mallonge, kio ne estas fidela, fontoj); "▶ Ludi" kondukas vin al la ludo.
3. Langeto **Ludi**: elektu la ludon, agordu la opciojn (aranĝo / daŭro / minimuma faan ktp., laŭvola seed) kaj premu "▶ Komenci".
4. **Solitaro:** premu du identajn liberajn sterojn (aŭ movu la kursoron per sagoj kaj premu Enter). "Helpo" markas paron; "Malfari" iras reen; "Miksi" regeneras la ceterajn poziciojn kiam ne plu estas movoj.
5. **La tablo kun AI:** kiam estas via vico, premu sterojn en via mano por forĵeti ĝin. Por riichi premu "Riichi", poste markitan steron. Kiam AI forĵetas steron, kiu interesas vin, aperas la butonoj Ron / Pung / Chow / Kong / Pasi. "AI-helpo" montras, kion farus la AI. Ĉe la fino de mano vi vidas yaku/faan/fan kaj la poentŝanĝojn.
6. La langeto **Reguloj kaj tabeloj** enhavas la tabelojn yaku, faan kaj fan precize kiel en la kodo, la glosaron kaj la gvidilon pri steroj.

## Privateco kaj reto

Nenio forlasas la foliumilon: neniu fetch/XHR, neniu telemetrio, neniuj eksteraj tiparoj aŭ skriptoj (CSP `default-src 'none'`, skripto permesita nur per haŝo). `localStorage` estas uzata (lingvo, temo, opcioj, statistiko, solitara ludo en progreso) en `try/catch`; la aplikaĵo funkcias ankaŭ sen ĝi. La solaj eksteraj ligiloj estas la subtenaj butonoj Buy Me a Coffee en la piedlinio (`rel="noopener"`).

## Limoj kaj avertoj

- **Ĝi ne estas kompleta konkurscela produkto.** Ĉiu variaĵo havas ⚠ proksimumojn (la supra tabelo kaj la kartoj en la aplikaĵo). Regionaj reguloj malsamas: por Honkongo estis realigitaj la tabelo "duone pika" kaj pago ĉe forĵeto kiel opcio; por riichi, "atamahane" (unu sola venkinto ĉe forĵeto); por Siĉuano, neniu interŝanĝo de steroj.
- **La AI estas malforta ĝis meza.** Ĝi ne havas modelojn de kontraŭuloj, ne ludas riichi ofensive/defensive je spertula nivelo kaj ne kalkulas plenajn probablojn. Kontraŭ hazarda bazlinio (60 ludoj por variaĵo, loko de la AI rotaciata): ĝi gajnas ~52,8 % de la manoj ĉe riichi, ~29,1 % ĉe Honkongo (kun hazardaj bazlinioj preskaŭ ĉiuj manoj estas remizoj, kaj remizo ripetas la disdonanton, do la ludoj estas tre longaj; la mezuro estas malforta) kaj ~71,3 % ĉe Siĉuano (egaleco = 25 %). Inter AI la ludoj estas tre agresemaj (~89 % de la riichi-manoj finiĝas per venko).
- Ĉiuj longaj tekstoj (atlaso, glosaro, poentadaj notoj, la tabeloj yaku de riichi/Honkongo/Siĉuano, la nomoj kaj notoj de la 8 solitaraj aranĝoj) kaj la interfaco estas tradukitaj en ĉiujn 8 lingvojn. Lasitaj kiel ili estas: la kampo "src" de la atlasaj folioj (titoloj de Vikipedio, citaĵoj) kaj la japanaj/ĉinaj terminoj (yaku japane, riichi, dora ktp.). La tradukoj en la francan, italan, hispanan, portugalan, germanan kaj hungaran estas aŭtomataj; la mahĝonga terminaro (precipe hu, de) meritas revizion de denaska ludanto.
- Ĉe Honkongo, remizo konservas la disdonanton (kutima regulo): kun alta minimuma faan kaj pasivaj kontraŭuloj la ludo povas daŭri longe; malaltigu la minimuman faan aŭ elektu "unu mano".
- "Unu mano" haltigas la ludon post la unua mano (ne post la rotacio de la disdonanto).
- La tradukoj en la francan, italan, hispanan, portugalan, germanan kaj hungaran estis faritaj sen kontrolo de denaskaj parolantoj.
- Kun tiparoj sen ĉinaj glifoj ĝi aŭtomate ŝanĝiĝas al latinaj literoj; se la detekto malĝustas, uzu la elektilon en la kapo.

## Testoj (ekster la pakaĵo: `scratchpad/new/games_work/Mahjong-fara-frontiere/`)

Resumo; komandoj kaj plenaj rezultoj en la raporto `new/reports/Mahjong-fara-frontiere.md`. La venka mano (4 aroj + paro, 7 paroj, 13 orfoj) komparita kun brute-force referenca realigo sur miloj da manoj; la tabelo de riichi-poentoj (111 ĉeloj) kaj solvitaj ekzemploj el Vikipedio kaj sloperama; la invarianto de la nombro de steroj; ≥300 ludoj AI-kontraŭ-AI por variaĵo sen eraroj; 1000 solitaraj disdonadoj reludataj ĝis la malplena tabulo; kontrolo, ke la AI ne vidas kaŝitajn informojn; kontrolo de la interfaco per Playwright/Chromium (ĉiuj aranĝoj, ĉiuj variaĵoj, 8 lingvoj, 390 px).

## Sendependa revizio (resumo)

Aparta revizio (kodo kaj testoj skribitaj sendepende de la aŭtoro de la motoro) korektis: kaŝita/aldonita kong proponita tuj post pung/chow (sen tirita stero); ĉe Honkongo, "grandaj ventoj"/"kvar kvadoj" faritaj nur el honoroj estis poentataj 10 anstataŭ 13 faan; la solitara "Helpo" povis frostigi la interfacon dum kelkaj sekundoj (nun malgranda totala buĝeto); difektitaj datumoj de `localStorage` povis malebligi la komencon de la ludo; ĉe Siĉuano, "ŝtelita" kong-stero (chankan) restis perdita el la mano; la rumana etikedo "sângele curge" → "bătălia de sânge". Ankoraŭ nekontrolita: bildigo en Firefox/Safari sen ĉinaj tiparoj (testita nur en Chromium, kun kaj sen CJK-tiparoj) kaj la tradukoj fr/it/es/pt/de sen denaskaj parolantoj.

## Fontoj

Reguloj konsultitaj por realigo kaj kontrolo (artikoloj de Vikipedio, sen kopio de teksto): "Mahjong", "Mahjong solitaire", "Japanese mahjong", "Japanese mahjong yaku", "Japanese mahjong scoring rules" (la poenta tabelo kaj solvitaj ekzemploj), "Hong Kong mahjong", "Sichuan mahjong", "Mahjong Competition Rules", "Taiwanese mahjong", "American mahjong"; la ekzemplo de kalkulo de fu (90 fu) el sloperama.com. Vikipedio povas enhavi erarojn aŭ regionajn diferencojn; la atlasaj kartoj diras, kiu variaĵo estis elektita.

## Loka ruligo

Malfermu `index.html` en foliumilo (sen servilo, sen instalado). Por rekonstrui el fontoj: `node build_site.js` en la labora dosierujo (la skripto faras neniun reton vokon).

## Licenco

MIT — vidu la dosieron `LICENSE`.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Angla resumo

"Mahĝongo sen landlimoj" estas unudosiera, senreta HTML-aplikaĵo: atlaso de ok mahĝongaj variaĵoj, mahĝonga solitaro kun ok memdesegnitaj aranĝoj kaj inverse konstruitaj (garantiite solveblaj) disdonadoj, kaj kvarloka mahĝongo kontraŭ tri heŭristikaj AI en tri ludeblaj variaĵoj — japana riichi, Honkongo kaj Siĉuano. MCR, tajvana, usona kaj tri-ludanta (sanma) estas nur en la atlaso. La steroj estas desegnitaj kiel SVG kun aŭtomata latinlitera rezervo kiam mankas ĉinaj glifoj. La interfaco estas en la rumana, angla, franca, itala, hispana, portugala, germana kaj hungara; ankaŭ ĉiuj longaj tekstoj (atlaso, glosaro, poentadaj notoj) estas tradukitaj. La AI ne trompas (ĝi vidas nur publikajn informojn kaj sian propran manon; eksplicita lernopcio "montri la manojn de la AI" estas la sola escepto). Ĉiu proksimumo de reguloj estas markita ⚠ en la aplikaĵo kaj en la supra tabelo. Neniu reta aliro, neniu spurado; strikta CSP. Licenco: MIT (vidu LICENSE).

## Novaj funkcioj (v1.1.0)

- **Reta solitara duelo** ("Reta duelo (sama tabulo)"): ambaŭ ludantoj ricevas la saman tabulon (sama seed kaj aranĝo) kaj solvas paralele; ĉiu vidas la progreson de la alia, kaj fine la rezultoj komparatas. En duelo, helpoj, nova ludo kaj daŭrigo estas malŝaltitaj, kaj la loka konservo ne estas tuŝata. Ĝi ne estas kvarludanta mahĝongo: tio estas ĉio, kion solitaro honeste permesas. La ligo fariĝas rekte inter la du foliumiloj (WebRTC), sen servilo de ni: vi interŝanĝas du tekstojn (offer/answer), kiel tekston aŭ QR-kodon, per ajna kanalo laŭ via elekto. Implicite neniu STUN-servilo estas kontaktata; oni povas permane enigi unu en la ligfenestro, nur se vi volas. Se la ligo falas, la aplikaĵo montras tion kaj povas daŭrigi la ludon el la movoprotokolo.
- **Voĉlegado de la atlasaj kartoj** (butono "Aŭskulti", FFF.tts).
- Komuna ilaro (core, label, bundle, qr, p2p, tts).
- La novaj tekstoj estas en ĉiuj lingvoj de la aplikaĵo (inkluzive hu/de kie ekzistas i18n-sistemo); la aŭtomataj tradukoj ne estas kontrolitaj de denaskaj parolantoj.
- Testoj: `tests/fff-r8.test.mjs` (reto blokita, du kuntekstoj konektitaj tra la reala dialogo, axe 0 malobservoj ĉe 1280 kaj 360 px).

## Historio / Changelog

### 1.2.8 — 2026-10-23

- Riparo: la Siĉuana reĝimo ne estis ludebla — la poentada funkcio (`evalSichuan`) vokis nedifinitan funkcion (`LT`) kaj ĵetis `ReferenceError` tuj kiam mano estis taksata. Riparita; nova testo de motora simulado (4 AI, 3 reguloj, poentoj konservitaj).

### 1.2.7 — 2026-10-23

- Konservo: ŝlosiloj nun portas la prefikson de la aplikaĵo (`mahjong.*`); ekzistantaj datumoj migras aŭtomate ĉe starto el la malnova(j) ŝlosilo(j) (`mjfb.*`), kaj pli malnovaj rezervkopioj `.fff.json` ankoraŭ importiĝas (fff-kit 1.2.0).
- Dialogoj: la denaskaj skatoloj `alert`/`confirm`/`prompt` estis anstataŭitaj per alireblaj, tradukitaj dialogoj `FFF.dialog` (klavaro, fokuskaptilo, Escape) kun sama konduto (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.

### 1.2.3 — 2026-10-22

forigo de statistiko petas konfirmon en la enlinia dialogo de la ilaro (tradukita en 8 lingvojn) anstataŭ la blokanta `window.confirm()`; videbla klavara fokuso; la versia etikedo estas taŭga tuŝcelo; testo `tests/r9-confirm.test.mjs`. La teknika etikedo nun listigas ĉiujn 8 interfacajn lingvojn.

### 1.2.2 — 2026-10-22
- Glosaro: la terminoj "Wall / Dead wall" kaj "Missing suit" nun estas tradukitaj en ĉiujn lingvojn.

### 2026-10-19 (v1.2.1)
- Ĉiuj longaj tekstoj (atlaso de 8 variaĵoj, glosaro, poentadaj notoj, ĉirkaŭ 90 eroj yaku, la 8 solitaraj aranĝoj) estas tradukitaj en fr, it, es, pt, de, hu; la noto "teksto en la angla" ne plu aperas. Aŭtomataj tradukoj, ne kontrolitaj de denaskaj parolantoj.

### 14 oktobro 2026 (v1.1.0)
- Nova: reta solitara duelo (sama tabulo), voĉlegado de la kartoj, komuna ilaro, testoj.

- 1.0.0 — 2026-10-12: la versio kaj dato de la lasta ĝisdatigo aperas en la aplikaĵo
- **11 oktobro 2026** (rundo 7) — aŭtomata konservo kaj daŭrigo de la solitara ludo (validigita, 7 lingvoj, inkludita en la privatecteksto); testita en la foliumilo (movo → reŝargo → daŭrigo kun sama nombro de steroj; difektita konservo ignorita); 0 eraroj, axe 0 malobservoj ĉe 1280×800 kaj 360×740.
- **11 oktobro 2026** — klavaraj ŝparvojoj por solitaro (H / U aŭ Ctrl+Z / S) kun klarigo sub la tabulo, butono "Forigi lokan statistikon" en Pri (tekstoj en 7 lingvoj); la CSP-haŝo de la skripto rekalkulita; testita (0 eraroj, 0 CSP-malobservoj, axe-core 0 malobservoj ĉe 1280×800 kaj 360×740).
- **11 oktobro 2026** — la mesaĝo ĉe la tablo ne plu diras "You is thinking…" (kiam la formala vico estas via, sed la agon solvas la aliaj, aperas "Atendante la aliajn ludantojn…", en ĉiuj 7 lingvoj); la solitara kalkulilo "Movoj" ne plu restariĝas ĉe miksado (ĝi havas propran kalkulilon, konservatan ĉe miksado, malpliigatan ĉe malfaro).
- Alirebleco: la langetostrio estas en `nav` kun aparta `tablist`, la titoloj de la Atlasaj kartoj estas `h2` (ĝusta ordo de titoloj), la subtena fenestraĵo havas la rolon `complementary`; axe-core: 0 malobservoj ĉe 1280×800 kaj 360×740. La CSP-haŝo de la skripto estis rekalkulita. La aplikaĵo ne havas versionumeron.
