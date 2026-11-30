# Mahjong fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.2.3 · **Applicimo posleđno data:** 22 de novembre 2026

**Statusi:** stabilo; ispitimos katar 2026-10-27 kerdo (dikh CHANGELOG.md); o jekh locali multiplayer si **planuimé**, ma ni kerdo ađi · **Offline:** sa (khanči rețea) 

Čhiba e interfațosqe: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh atlasi e varianturenqo e mahjong-osqe, mahjong solitaire e garantime solvabile dealurenca thaj mahjong pala 4 loke jokarutne pe 3 AI (riichi, Hong Kong, Sichuan) — jekh HTML file, offline, bi contosqo thaj bi rețea.

**Live:** https://chiuta.github.io/Mahjong-fara-frontiere/

![Mahjong fără frontiere: solitaire pe layout „Žaba“](screenshot.en.png)

## So si

Jekh app ando jekh file (`index.html`, ~263 KB) katar e seria „bi granici“. Si lești štar tabs: **Atlas** (kartiya pe 8 variante), **Khel** (e khelimata), **Ričhimata thaj tabele** (e tabele e punktenqe kerde direkt andar o kodo e khelimaskoro) thaj **Pa app**. O interfața thaj sa e lungone texturi si ande 8 čhiba (romani, angla, franciko, italiko, spaniko, portugaliko, nemčko thaj ungro).

„Mahjong“ si jekh generiko lav. „Shanghai“ si o komercialo anav jekhe solitaire khelimaskoro katar 1986; kathe o khelimos vičarela pe „Mahjong solitaire“ (komercialo džanlo sar „Shanghai“); khanči registrime marka na dikhela ando titluri.

## Sikavimata (dikhle ando kodo thaj e testenca)

- **Mahjong solitaire** pe 8 layouts čhinde katar o autori (Flat, Pyramid, Cross, Frog, Dragon, Citadel, Butterfly, Tower; 72–144 plăcuțe). Jekh svobodni plăcuța = khanči pe late THAJ svobodni ando loš ja ando čačo. E luluđa soven jekh averhe, e sezoni soven jekh averhe. E dealuri generisaren **anglal-pale** (katar e čući tabla), so si solvabile; hint (verifikimo vaj e certifikatosa e generaciaqo, te e ačhile plăcuțe ćidine les, vaj e solverosa e cikno budžetosa e nodurenqo; avrijal markime sar „ne verifikimo“), bi limitaqo undo, shuffle e ačhile plăcuțenqo (ačhel solvabilo), dealosko numero ke reprodučisaren (seed), zoom, klaviatura.
- **Mahjong pala 4 loke (tu + 3 AI)** ande trin variante: **riichi japonesko**, **Hong Kong** thaj **Sichuan** (dikh e tabela tele). Motori e ričhimatenqo ćidino katar e interfața: lilel, čhivel, pung/chow/kong (e legalitetosa verifikime katar o motori), mudardo vast 4 seturi + čuti, 7 čuti, 13 orphans, punktenqo kalkulacia, remize, rotacia e dealerosqi.
- **Riichi:** riichi, ippatsu, dora/ura-dora/aka, furiten (peskero, temporaro, palal riichi), kuikae, chankan, rinshan, abortive draw anda nouă terminali, special draws (štar balvala, štar kong, štar riichi), nagashi mangan, tenpai pllata, honba thaj riichi sticks; 42 intrări ande tabela yaku/yakuman/bonus; fu thaj han → punkte.
- **Hong Kong:** 136 vaj 144 plăcuțe, luluđa thaj sezoni e înlocuitorenca plăcuțenca, konfigurabilo minimum faan (0–5), limit (8/10/13), opcionalo efta čuti, dui moduri pllatakre pe discard.
- **Sichuan:** 108 plăcuțe, lipsind suit, bi chow, but mudardimata („bloody battle“, opcionalo), kong prin adaos numai deodată palal lilo e štarto plăcuța (ričhimos MIL), e kong pllatime deodată, penalitățile e remizakre.
- **Didakticalo AI** (euristika: shanten, ačhile plăcuțe, apărare; bi LLM). **Ni phagel** : o hotărăl numai katar e publiko informații + peskero vast; testime. Eksplicito excepția: opția „Sikav e vastura e AI (numai sikljovimaske)“.
- Hint AI pe ćiro hod (markime sar euristika, na sar verdikto), sigo e AI, lungimos (jekh vast / 4 / 8 rotacii).
- E plăcuțe čhinde ande SVG pe mura (kruguri, bambus, karakteri 一…九, balvala 東南西北, dragons 中發白, luluđa, sezoni), e **automatikano dikhipe** e kikle chinezikone glifenqo thaj **fallback e latinikane lilvarenca** (šaj te alosares les thaj manual andar o header).
- Kalo/parno tema, sasti klaviatura (steluće, Enter/Space), anunciuri pala čitači e ekranosqe, zone e atingimaske ≥ 44 px, `prefers-reduced-motion`, 390 px bi horizontalo scroll.
- Simple statistiki, ćidine locali, numai ando ćiro browser; ando tab **Pa app** o buton „Čhin e locale statistiki“ lel len avri (e confirmaciasa).
- **Shortcuts e solitaire-osqe** (e fokusosa pe tabla): `H` hint, `U` vaj `Ctrl+Z` undo, `S` shuffle, avrijal e stelućenqe thaj Enter/Space; o lista ikljol tele e tabla, ande 8 čhiba.
- **O khelimos solitaire ćidela pes automatikano** (palal sako hod, undo vaj shuffle) thaj šaj te kontinuil katar o tab **Khel** e butonosa „↻ Kontinui o ćidino khelimos“, ande 8 čhiba. O save verifikil kana vazdel (ekzistinde layout, sasti čuti, koerentno istoria); e phagle datura nashti. „Čhin e locale statistiki“ čhinel ađi o ćidino khelimos.

## Variante

| Varianta | Šaj te khelel? | ⚠ Aproksimacii (ando cikno; sasto lista ande app) |
|---|---|---|
| Mahjong solitaire | va | peskere layouts; tele 144 plăcuțe lel pes jekh subset e čutienqo; e garancia e solvabilitetosqi si pe deal thaj shuffle, na pe sako hod; o hint si verifikimo numai e certifikatosa vaj kana o solver (e cikno budžetosa) agorisarel |
| Riichi japonesko | va | bi dublo/trublo ron (prioritet e najlaćhe khelutne), bi pao, renhou, chankan pe kong garavdo, uma/oka thaj „sudden death“; renchan bi agari-yame; kazoe yakuman aktivo; bi locale yaku |
| Hong Kong | va | e tabela faan → punkte („ perdal ostro“) thaj e moduri pllatakre si jekh dokumentime alosaripe; ačhon avri: mudardimos e dublo kong thaj o instant mudardimos e 7 luluđenca; jekh mudardo pe discard |
| Sichuan | va | bi shimbo e 3 plăcuțenqo; o lipsind suit si publiko; o „flower pig“ pllatinel 48 ćidine pe jekhe dumutune (o izvori na phenel kasqe); simplificime penalități |
| MCR (oficialo chinezikano) | numai atlas | — |
| Mahjong taiwanesko (16 plăcuțe) | numai atlas | — |
| Mahjong americano | numai atlas | e kartia e berešikani na reproducil pes |
| Sanma (3 khelutne, Japonia) | numai atlas | — |

## Ghid e lekhutnesqo

1. Putar `index.html` (vaj e paġina Live). Alos e čhiba, e tema thaj, te e plăcuțe dikhen cudno, „Simboluri e plăcuțenqe“.
2. Tab **Atlas**: ćitin e kartiya (ričhimata ando cikno, so nane čačimos, izvora); „▶ Khel“ del tut ando khelimos.
3. Tab **Khel**: alos o khelimos, thov e opcii (layout / lungimos / minimum faan etc., opcionalo seed) thaj thav „▶ Start“.
4. **Solitaire:** thav duj jekhe svobodne plăcuțe (vaj mučh o cursori e stelućenca thaj thav Enter). „Hint“ markil jekh čuti; „Undo“ džal palpale; „Shuffle“ regenerila e ačhile pozicii kana nane buteder hodura.
5. **E tabla e AI-enca:** kana si ćiro ratos, thav jekh plăcuța ando vast te čhives la. Ando riichi thav „Riichi“, pale jekh markime plăcuța. Kana jekh AI čhivel jekh plăcuța so interesil tut, ikljon e butonuri Ron / Pung / Chow / Kong / Pass. „Hint AI“ sikavel so kerela o AI. Ando agor e vastesqo dikhes yaku/faan/fan thaj e shimbimata e punktenqe.
6. O tab **Ričhimata thaj tabele** ćidel e tabele yaku, faan thaj fan sar si ando kodo, o glosari thaj o ghid e plăcuțenqo.

## Privacy thaj rețea

Khanči na džal avri andar o browser: bi fetch/XHR, bi telemetria, bi avrutne fonturi vaj scripturi (CSP `default-src 'none'`, script permis numai prin hash). Lel pes `localStorage` (čhiba, tema, opcii, statistiki, o khelimos solitaire ando drom) ando `try/catch`; e app kerel buti vi bi leste. E jekhe avrutne linkura si e butonuri e sprijinosqe Buy Me a Coffee ando footer (`rel="noopener"`).

## Limite thaj avertismenturi

- **Na si jekh sasto produkto e konkursurenqo.** Sako varianta ćidel ⚠ aproksimacii (e tabela opral thaj e kartiya ando app). E regionale ričhimata si averčhande: pala Hong Kong kerdilo e tabela „perdal ostro“ thaj e pllata pe discard sar opcia; pala riichi, „atamahane“ (jekh mudardo pe discard); pala Sichuan, bi shimbo e plăcuțenqo.
- **O AI si slabo-ji-ka-mijlocalo.** Naj les modele e protivnikonqe, na khelel riichi ofensivo/defensivo ando ekspertno nivelo thaj na kalkulil sasti probabilități. Pe jekh random baseline (60 khelimata pe varianta, e AI-sko than rotime): mudarel ~52,8% e vastenqe ando riichi, ~29,1% ando Hong Kong (e random baselinurenca kjer sa e vastura si remize, thaj jekh remiza ripetil e dealer, ađi e khelimata si but lungone; e măsura si slabi) thaj ~71,3% ando Sichuan (paritet = 25%). Maškar e AI e khelimata si but agresive (~89% e riichi vastenqo agorisaren mudardimasa).
- Sa e lungone texturi (atlas, glosari, notesi e punktenqe, e tabele yaku riichi/Hong Kong/Sichuan, e anava thaj notesi e 8 solitaire layoutenqe) thaj o interfața si ričhardine ande sa e 8 čhiba. Mučhle sar si: o pole „src“ e atlas-kartiyenqo (Wikipedia titluri, citacii) thaj e japonezikane/chinezikane termeni (yaku ande japonesko, riichi, dora etc.). E ričhimata ande franciko, italiko, spaniko, portugaliko, nemčko thaj ungro si automatike; e mahjong terminologia (maj but hu, de) kamel jekh revizuiri katar jekh khelutno e čhibakoro.
- Ando Hong Kong, jekh remiza mučhel e dealer (jekh ćhanimo ričhimos): e baro minimum faan thaj e pasivne protivniki o khelimos šaj te dromisarel but; ikalen o minimum faan vaj alos „jekh vast“.
- „Jekh vast“ ačhavel o khelimos palal o angluno vast (na palal e rotacia e dealerosqi).
- E ričhimata ande franciko, italiko, spaniko, portugaliko, nemčko thaj ungro kerdile bi verifikaciaqe katar manuša e čhibakere.
- E fonturenca bi chinezikane glifa, o app džal automatikano ko latinikane lilvara; te o dikhipe si zalagomé, lel o selektor ando header.

## Testi (avrijal o paketo: `scratchpad/new/games_work/Mahjong-fara-frontiere/`)

Rezumato; komande thaj sasti rezultati ando raporto `new/reports/Mahjong-fara-frontiere.md`. O mudardo vast (4 seturi + čuti, 7 čuti, 13 orphans) paruvdo jekh brute-force referința implementaciasa pe milia vastenqe; e tabela e punktenqi riichi (111 klete) thaj ričhardine ekzemple katar Wikipedia thaj sloperama; o invariant e numerosqo e plăcuțenqo; ≥300 khelimata AI-vs-AI pe varianta bi zalagoma; 1000 solitaire dealuri repetime dži ki čući tabla; jekh verifikimos kaj e AI na dikhel garavdi informacia; jekh verifikimos Playwright/Chromium e interfațaqo (sa e layouts, sa e variante, 8 čhiba, 390 px).

## Nezavisimo audit (rezumato)

Jekh separato audit (kod thaj testi čhinde nezavisimo katar o autori e motorosqo) kerda ladžape: jekh garavdo/adaugime kong ofrisardo deodată palal jekh pung/chow (bi lilo plăcuța); ando Hong Kong, „big winds“/„four quads“ kerde numai katar honori ginisardile 10 ande than 13 faan; o solitaire „Hint“ šaj te zamrzinel e interfața pala cuke sekundi (akana jekh cikno sasto budžeto); e phagle datura `localStorage` šaj te ačhavel o start e khelimaskoro; ando Sichuan, jekh „čordo“ kong plăcuța (chankan) ačhilo xasardi andar o vast; o romanesko label „sângele curge“ → „bătălia de sânge“. Ma but ne verifikimo: o rendering ando Firefox/Safari bi chinezikane fonturi (testime numai ando Chromium, e CJK fonturenca thaj bi lende) thaj e ričhimata fr/it/es/pt/de bi manuša e čhibakere.

## Izvora

Ričhimata konsultime pala implementacia thaj verifikacia (Wikipedia artikole, bi copiuimos e textosqo): „Mahjong“, „Mahjong solitaire“, „Japanese mahjong“, „Japanese mahjong yaku“, „Japanese mahjong scoring rules“ (e tabela e punktenqi thaj ričhardine ekzemple), „Hong Kong mahjong“, „Sichuan mahjong“, „Mahjong Competition Rules“, „Taiwanese mahjong“, „American mahjong“; o ekzemplo e kalkulaciaqo e fu (90 fu) katar sloperama.com. Wikipedia šaj te ćidel greșeli vaj regionale diferenci; e atlas-kartiya phenen savi varianta alosardilo.

## Rulisaripe locali

Putar `index.html` ando browser (bi server, bi instalaripe). Te ćires pale katar e izvora: `node build_site.js` ando lukrimaskoro folderi (o script na kerel khanči rețeaqe apeluri).

## Licenca

MIT — dikh o file `LICENSE`.

## Autori

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## English summary

„Mahjong bi granici“ si jekh offline HTML app ando jekh file: jekh atlas e oxto varianturenqo e mahjong-osqo, jekh mahjong solitaire e oxto peskere čhinde layoutsenca thaj e dealurenca kerde palpale (garantime solvabile), thaj mahjong pala štar thana pe trin euristike AI ande trin variante so šaj te khelen pes — riichi japonesko, Hong Kong thaj Sichuan. MCR, taiwanesko, americano thaj pala trin khelutne (sanma) si numai atlas. E plăcuțe si čhinde sar SVG e automatikano latinikano fallback kana našti e chinezikane glifa. O UI si ande romani, angla, franciko, italiko, spaniko, portugaliko, nemčko thaj ungro; sa e lungone texturi (atlas, glosari, notesi e punktenqe) si ričhardine vi on. O AI na phagel (dikhel numai e publiko informacia thaj peskero vast; jekh eksplicito sikljovimaski opcia „sikav e vastura e AI“ si i jekh excepția). Sako ričhimaskoro aproksimacia si markime ⚠ ando app thaj ando tabela opral. Bi acesso ki rețea, bi urmarimos; zuralo CSP. Licenca: MIT (dikh LICENSE).

## Neve sikavimata (v1.1.0)

- **Duelo solitaire ki rețea** („Duelo ki rețea (jekh tabla)“): e duj khelutne lena e jekh tabla (jekh seed thaj layout) thaj solven paralelo; sako dikhel o progreso e avrresko, thaj ando agor e rezultati paruven pes. Ando duelo, e hinturi, o neva khelimos thaj o kontinuiripe si phandle, thaj o locali save na pipinel pes. Na si mahjong pala štar; kova si sa so o solitaire čačimasa mukhel. E konekcia kerel pes direkt maškar e duj browseri (WebRTC), bi amaro server: ćidena duj texturi (offer/answer), sar text vaj QR kodo, prin savo kanalo kames. Anglal bi STUN server na contactil pes; šaj te čhives jekh manual ando prozoro e konekciaqo, numai te kames. Te o link phagel, e app sikavel kova thaj šaj te kontinuil o khelimos andar o log e hodenqo.
- **Glaso ćitipe e atlas-kartiyenqo** (buton „Ašun“, FFF.tts).
- Ćidino kit (core, label, bundle, qr, p2p, tts).
- E neve texturi si ande sa e čhiba e app (vi hu/de kaj si i18n sistema); e automatike ričhimata na si verifikime katar manuša e čhibakere.
- Testi: `tests/fff-r8.test.mjs` (rețea phandli, duj konteksturi phandle prin o čačo dialogo, axe 0 violacii ko 1280 thaj 360 px).

## Istoria / Changelog

### 1.2.8 — 2026-10-23

- Fix: o Sichuan modo našti te khelel pes — e punktenqi funkcia (`evalSichuan`) vičarda jekh nedefinime funkcia (`LT`) thaj čhivda `ReferenceError` kana jekh vast ginisarelas. Fixime; neva test simulaciaqo e motorosqo (4 AI, 3 ričhimata, punkte ćidine).

### 1.2.7 — 2026-10-23

- Storage: e čhavlja akana si e app prefixosa (`mahjong.*`); e ekzistinde datura migrisaren automatikano ko start katar o phurano čhavli/e phurane čhavlja (`mjfb.*`), thaj e phurane `.fff.json` backupuri vi akana importisaren (fff-kit 1.2.0).
- Dialoguri: e native `alert`/`confirm`/`prompt` kutiji si ladime e accesibile, ričhardine `FFF.dialog` dialogurenca (klaviatura, focus trap, Escape) e jekhe sikavimasa (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: zone e atingimaske thaj minimum baripe e textosqo.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 e 600.000 iteraciienca, protekcia anti-clickjacking.

### 1.2.3 — 2026-10-22

o čhinipe e statistikenqo puchel confirmacia ando inline dialogo e kitosqo (ričhardino ande 8 čhiba) ande than e blokimaskoro `window.confirm()`; dikhlo klaviaturako fokus; o label e versiaqo si jekh čačo zona e atingimaskoro; test `tests/r9-confirm.test.mjs`. O tehniko label akana ćidel sa e 8 čhiba e interfațaqe.

### 1.2.2 — 2026-10-22
- Glosari: e termeni „Wall / Dead wall“ thaj „Missing suit“ si akana ričhardine ande sa e čhiba.

### 2026-10-19 (v1.2.1)
- Sa e lungone texturi (atlas e 8 varianturenqo, glosari, notesi e punktenqe, vaj 90 yaku intrări, e 8 solitaire layouts) si ričhardine ande fr, it, es, pt, de, hu; o notes „text ande English“ na ikljol buteder. Automatike ričhimata, ne verifikime katar manuša e čhibakere.

### 14 oktobre 2026 (v1.1.0)
- Neve: duelo solitaire ki rețea (jekh tabla), glaso ćitipe e kartiyenqo, ćidino kit, testi.

- 1.0.0 — 2026-10-12: e versia thaj e data e posleđno applicimosqi si sikavde ando app
- **11 oktobre 2026** (raundo 7) — automatikano ćidipe thaj kontinuiripe e solitaire khelimaskoro (verifikimo, 7 čhiba, ćidino ando text pala privacy); testime ando browser (hod → reload → kontinuiripe e jekhe numerosa e plăcuțenqo; phago save ignorime); 0 greșeli, axe 0 violacii ko 1280×800 thaj 360×740.
- **11 oktobre 2026** — klaviaturake shortcuts pala solitaire (H / U vaj Ctrl+Z / S) e explicaciasa tele e tabla, buton „Čhin e locale statistiki“ ando Pa app (texturi ande 7 čhiba); o CSP hash e scriptosqo kalkulime pale; testime (0 greșeli, 0 CSP violacii, axe-core 0 violacii ko 1280×800 thaj 360×740).
- **11 oktobre 2026** — o mesajo ko astali na phenel buteder „You is thinking…“ (kana o formalo ratos si ćiro, ma e aver khelutne rezolvinen e akcia, ikljol „Ažukarav e avre khelutnen…“, ande sa e 7 čhiba); o solitaire numeratori „Hodura“ na resetil buteder ko shuffle (si les peskero numeratori, ćidino ko shuffle, tikno ko undo).
- Accesibilitate: e tab bar si ando `nav` e separate `tablist`, e Atlas kartiyenqe titluri si `h2` (čačo ordino e headingurenqo), o support widget si e rolosa `complementary`; axe-core: 0 violacii ko 1280×800 thaj 360×740. O CSP hash e scriptosqo kalkulime pale. E app naj les versia.
