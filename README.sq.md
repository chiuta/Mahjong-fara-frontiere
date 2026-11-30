# Mahjong fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.2.3 · **Përditësimi i fundit:** 2026-11-22

**Statusi:** i qëndrueshëm; rishikimi i 2026-10-27 u zbatua (shih CHANGELOG.md); loja lokale e unifikuar me shumë lojtarë është **e planifikuar**, ende e pazbatuar · **Offline:** i plotë (pa kërkesa rrjeti)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një atlas variantesh të mahjong-ut, mahjong solitaire me shpërndarje të garantuara të zgjidhshme dhe mahjong për 4 lojtarë kundër 3 IA-ve (riichi, Hong Kong, Sichuan) — një skedar i vetëm HTML, offline, pa llogari dhe pa rrjet.

**Live:** https://chiuta.github.io/Mahjong-fara-frontiere/

![Mahjong fără frontiere: solitaire në paraqitjen "Bretkosa"](screenshot.en.png)

## Çfarë është

Një aplikacion me një skedar të vetëm (`index.html`, ~263 KB) nga seria "pa kufij". Ka katër skeda: **Atlas** (karta për 8 variante), **Luaj** (lojërat), **Rregullat dhe tabelat** (tabelat e pikëzimit të gjeneruara drejtpërdrejt nga kodi i lojës) dhe **Rreth**. Ndërfaqja dhe të gjitha tekstet e gjata janë në 8 gjuhë (rumanisht, anglisht, frëngjisht, italisht, spanjisht, portugalisht, gjermanisht dhe hungarisht).

"Mahjong" është term i përgjithshëm. "Shanghai" është emri tregtar i një loje solitaire të vitit 1986; këtu loja quhet "Mahjong solitaire" (e njohur komercialisht si "Shanghai"); asnjë markë e regjistruar nuk shfaqet në tituj.

## Veçoritë (të kontrolluara në kod dhe me teste)

- **Mahjong solitaire** me 8 paraqitje të vizatuara nga autori (Flat, Pyramid, Cross, Frog, Dragon, Citadel, Butterfly, Tower; 72–144 pllaka). Një pllakë e lirë = asgjë sipër DHE e lirë në të majtë ose në të djathtë. Lulet përputhen me njëra-tjetrën, stinët përputhen me njëra-tjetrën. Shpërndarjet gjenerohen **në drejtim të kundërt** (nga tabela e zbrazët), prandaj janë të zgjidhshme; ndihmë (e verifikuar ose me certifikatën e gjenerimit, kur pllakat e mbetura ende e respektojnë, ose me një zgjidhës me buxhet të ulët nyjesh; përndryshe shënohet "e paverifikuar"), zhbërje e pakufizuar, përzierje e pllakave të mbetura (përsëri e zgjidhshme), numër shpërndarjeje i riprodhueshëm (seed), zmadhim, tastierë.
- **Mahjong për 4 lojtarë (ti + 3 IA)** në tri variante: **riichi japonez**, **Hong Kong** dhe **Sichuan** (shih tabelën më poshtë). Motor rregullash i ndarë nga ndërfaqja: tërheqje, hedhje, pung/chow/kong (me ligjshmërinë e kontrolluar nga motori), fitore 4 grupe + çift, 7 çifte, 13 jetimë, pikëzim, barazime, rrotullim i dealer-it.
- **Riichi:** riichi, ippatsu, dora/ura-dora/aka, furiten (i vetë, i përkohshëm, pas riichi), kuikae, chankan, rinshan, barazim i ndërprerë me nëntë skajshme, barazime speciale (katër erëra, katër kong, katër riichi), nagashi mangan, pagesa tenpai, honba dhe shkopinj riichi; 42 hyrje në tabelën yaku/yakuman/bonus; fu dhe han → pikë.
- **Hong Kong:** 136 ose 144 pllaka, lule dhe stinë me pllaka zëvendësuese, faan minimal i konfigurueshëm (0–5), kufi (8/10/13), shtatë çifte opsionale, dy mënyra pagese gjatë hedhjes.
- **Sichuan:** 108 pllaka, lloj i munguar, pa chow, fitore të shumëfishta ("betejë e përgjakshme", opsionale), kong me shtim vetëm menjëherë pas tërheqjes së pllakës së katërt (rregulli MIL), kong-et paguhen menjëherë, penalitete për barazim të plotë.
- **IA didaktike** (heuristike: shanten, pllakat e mbetura, mbrojtja; pa LLM). **Nuk mashtron**: vendos vetëm nga informacioni publik + dora e vet; e testuar. Përjashtim i qartë: opsioni "Shfaq duart e IA-ve (vetëm për mësim)".
- Ndihmë nga IA për lëvizjen tënde (e shënuar si heuristikë, jo si vendim), shpejtësia e IA-së, gjatësia (një dorë / 4 / 8 rrotullime).
- Pllakat e vizatuara me SVG të veçantë (rrathë, bambu, karaktere 一…九, erëra 東南西北, dragonj 中發白, lule, stinë), me **zbulim automatik** të glifeve kineze që mungojnë dhe **zëvendësim me shkronja latine** (mund të zgjidhet edhe manualisht nga kreu).
- Temë e errët/e çelët, mbështetje e plotë e tastierës (shigjeta, Enter/Space), njoftime për lexuesit e ekranit, objektiva prekjeje ≥ 44 px, `prefers-reduced-motion`, 390 px pa lëvizje horizontale.
- Statistika të thjeshta, të ruajtura lokalisht, vetëm në shfletuesin tënd; në skedën **Rreth** butoni "Pastro statistikat lokale" i heq ato (me konfirmim).
- **Shkurtore për solitaire** (me fokus te tabela): `H` ndihmë, `U` ose `Ctrl+Z` zhbërje, `S` përzierje, përveç shigjetave dhe Enter/Space; lista shfaqet nën tabelë, në 8 gjuhët.
- **Loja solitaire ruhet automatikisht** (pas çdo lëvizjeje, zhbërjeje ose përzierjeje) dhe mund të vazhdohet nga skeda **Luaj** me butonin "↻ Vazhdo lojën e ruajtur", në 8 gjuhët. Ruajtja validohet gjatë leximit (paraqitje ekzistuese, çifte të plota, histori koherente); të dhënat e dëmtuara injorohen. "Pastro statistikat lokale" pastron edhe lojën e ruajtur.

## Variantet

| Varianti | I luajtshëm? | ⚠ Përafrime (shkurt; lista e plotë në aplikacion) |
|---|---|---|
| Mahjong solitaire | po | paraqitje të veta; nën 144 pllaka përdoret një nëngrup çiftesh; garancia e zgjidhshmërisë vlen për shpërndarjen dhe përzierjet, jo për çdo lëvizje; ndihma verifikohet vetëm me certifikatë ose kur zgjidhësi (me buxhet të ulët) përfundon |
| Riichi japonez | po | pa ron të dyfishtë/të trefishtë (përparësi lojtarit më të afërt), pa pao, renhou, chankan mbi një kong të fshehtë, uma/oka dhe "vdekje e papritur"; renchan pa agari-yame; kazoe yakuman aktiv; pa yaku lokale |
| Hong Kong | po | tabela faan → pikë ("gjysmë e pikante") dhe mënyrat e pagesës janë zgjedhje e dokumentuar; mungojnë: fitorja me kong të dyfishtë dhe fitorja e menjëhershme me 7 lule; vetëm një fitues gjatë hedhjes |
| Sichuan | po | pa shkëmbim 3 pllakash; lloji i munguar është publik; "derri i luleve" paguan 48 të ndara në mënyrë të barabartë (burimi nuk thotë kujt); penalitete të thjeshtuara |
| MCR (kinez zyrtar) | vetëm atlas | — |
| Mahjong tajvanez (16 pllaka) | vetëm atlas | — |
| Mahjong amerikan | vetëm atlas | karta vjetore nuk riprodhohet |
| Sanma (3 lojtarë, Japoni) | vetëm atlas | — |

## Udhëzues për përdoruesin

1. Hap `index.html` (ose faqen Live). Zgjidh gjuhën, temën dhe, nëse pllakat duken çuditshëm, "Simbolet e pllakave".
2. Skeda **Atlas**: lexo kartat (rregullat shkurt, çka nuk është besnike, burimet); "▶ Luaj" të çon te loja.
3. Skeda **Luaj**: zgjidh lojën, cakto opsionet (paraqitje / gjatësi / faan minimal etj., seed opsional) dhe shtyp "▶ Fillo".
4. **Solitaire:** shtyp dy pllaka të lira identike (ose lëviz kursorin me shigjeta dhe shtyp Enter). "Ndihmë" shënon një çift; "Zhbëj" kthehet pas; "Përziej" rigjeneron pozicionet e mbetura kur nuk ka më lëvizje.
5. **Tavolina me IA:** kur vjen radha jote, shtyp një pllakë në dorën tënde për ta hedhur. Për riichi shtyp "Riichi", pastaj një pllakë të shënuar. Kur një IA hedh një pllakë që të intereson, shfaqen butonat Ron / Pung / Chow / Kong / Kalo. "Ndihmë nga IA" tregon çfarë do të bënte IA. Në fund të dorës shikon yaku/faan/fan dhe ndryshimet e pikëve.
6. Skeda **Rregullat dhe tabelat** përmban tabelat yaku, faan dhe fan saktësisht siç janë në kod, fjalorin dhe udhëzuesin e pllakave.

## Privatësia dhe rrjeti

Asgjë nuk del nga shfletuesi: pa fetch/XHR, pa telemetri, pa shkronja ose skripte të jashtme (CSP `default-src 'none'`, skript i lejuar vetëm me hash). Përdoret `localStorage` (gjuha, tema, opsionet, statistikat, loja solitaire në vazhdim) në `try/catch`; aplikacioni funksionon edhe pa të. Lidhjet e vetme të jashtme janë butonat e mbështetjes Buy Me a Coffee në fund të faqes (`rel="noopener"`).

## Kufizime dhe paralajmërime

- **Nuk është produkt i plotë konkurrimi.** Çdo variant ka përafrime ⚠ (tabela më sipër dhe kartat në aplikacion). Rregullat rajonale ndryshojnë: për Hong Kong u zbatua tabela "gjysmë e pikante" dhe pagesa gjatë hedhjes si opsion; për riichi, "atamahane" (vetëm një fitues gjatë hedhjes); për Sichuan, pa shkëmbim pllakash.
- **IA është e dobët deri te mesatare.** Nuk ka modele kundërshtarësh, nuk luan riichi sulmues/mbrojtës në nivel eksperti dhe nuk llogarit probabilitete të plota. Kundër një baze të rastësishme (60 lojëra për variant, vendi i IA-së i rrotulluar): fiton ~52.8% të duarve në riichi, ~29.1% në Hong Kong (me baza të rastësishme pothuajse të gjitha duart janë barazime, dhe një barazim përsërit dealer-in, ndaj lojërat janë shumë të gjata; masa është e dobët) dhe ~71.3% në Sichuan (barazia = 25%). Mes IA-ve lojërat janë shumë agresive (~89% e duarve të riichi përfundojnë me fitore).
- Të gjitha tekstet e gjata (atlasi, fjalori, shënimet e pikëzimit, tabelat yaku të riichi/Hong Kong/Sichuan, emrat dhe shënimet e 8 paraqitjeve të solitaire) dhe ndërfaqja janë përkthyer në të 8 gjuhët. Janë lënë siç janë: fusha "src" e fletëve të atlasit (tituj të Wikipedia-s, citate) dhe termat japonezë/kinezë (yaku në japonisht, riichi, dora etj.). Përkthimet në frëngjisht, italisht, spanjisht, portugalisht, gjermanisht dhe hungarisht janë automatike; terminologjia e mahjong-ut (veçanërisht hu, de) meriton një rishikim nga një lojtar amtar.
- Në Hong Kong, një barazim e mban dealer-in (rregull i zakonshëm): me faan minimal të lartë dhe kundërshtarë pasivë loja mund të zgjasë shumë; ul faan-in minimal ose zgjidh "një dorë".
- "Një dorë" e ndalon lojën pas dorës së parë (jo pas rrotullimit të dealer-it).
- Përkthimet në frëngjisht, italisht, spanjisht, portugalisht, gjermanisht dhe hungarisht u bënë pa verifikim nga folës amtarë.
- Me shkronja pa glife kineze kalon automatikisht në shkronja latine; nëse zbulimi gabon, përdor përzgjedhësin në kreu.

## Testet (jashtë paketës: `scratchpad/new/games_work/Mahjong-fara-frontiere/`)

Përmbledhje; komandat dhe rezultatet e plota në raportin `new/reports/Mahjong-fara-frontiere.md`. Dora fituese (4 grupe + çift, 7 çifte, 13 jetimë) u krahasua me një zbatim reference brute-force në mijëra duar; tabela e pikëve të riichi (111 qeliza) dhe shembujt e zgjidhur nga Wikipedia dhe sloperama; invarianti i numrit të pllakave; ≥300 lojëra IA kundër IA për variant pa gabime; 1000 shpërndarje solitaire të riluajtura deri te tabela e zbrazët; një kontroll që IA nuk sheh informacion të fshehur; një kontroll i ndërfaqes me Playwright/Chromium (të gjitha paraqitjet, të gjitha variantet, 8 gjuhë, 390 px).

## Auditim i pavarur (përmbledhje)

Një auditim i veçantë (kod dhe teste të shkruara pavarësisht nga autori i motorit) korrigjoi: një kong i fshehtë/i shtuar i ofruar menjëherë pas një pung/chow (pa pllakë të tërhequr); në Hong Kong, "erërat e mëdha"/"katër katrorët" të përbëra vetëm nga figura nderi vlerësoheshin 10 në vend të 13 faan; "Ndihma" e solitaire mund ta ngrinte ndërfaqen për disa sekonda (tani buxhet i vogël total); të dhënat e dëmtuara në `localStorage` mund ta pengonin nisjen e lojës; në Sichuan, një pllakë kong e "grabitur" (chankan) mbetej e humbur nga dora; etiketa rumune "sângele curge" → "bătălia de sânge". Ende e paverifikuar: paraqitja në Firefox/Safari pa shkronja kineze (e testuar vetëm në Chromium, me dhe pa shkronja CJK) dhe përkthimet fr/it/es/pt/de pa folës amtarë.

## Burimet

Rregullat e konsultuara për zbatim dhe verifikim (artikuj të Wikipedia-s, pa kopjuar tekst): "Mahjong", "Mahjong solitaire", "Japanese mahjong", "Japanese mahjong yaku", "Japanese mahjong scoring rules" (tabela e pikëve dhe shembujt e zgjidhur), "Hong Kong mahjong", "Sichuan mahjong", "Mahjong Competition Rules", "Taiwanese mahjong", "American mahjong"; shembulli i llogaritjes së fu (90 fu) nga sloperama.com. Wikipedia mund të përmbajë gabime ose dallime rajonale; kartat e atlasit tregojnë cili variant u zgjodh.

## Ekzekutimi lokal

Hap `index.html` në një shfletues (pa server, pa instalim). Për ta rindërtuar nga burimet: `node build_site.js` në dosjen e punës (skripti nuk bën asnjë thirrje rrjeti).

## Licenca

MIT — shih skedarin `LICENSE`.

## Autori

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Përmbledhje në anglisht

"Mahjong pa kufij" është një aplikacion HTML me një skedar të vetëm, offline: një atlas me tetë variante të mahjong-ut, një mahjong solitaire me tetë paraqitje të vizatuara nga vetë autori dhe shpërndarje të ndërtuara në drejtim të kundërt (të garantuara të zgjidhshme), dhe mahjong me katër vende kundër tri IA-ve heuristike në tri variante të luajtshme — riichi japonez, Hong Kong dhe Sichuan. MCR, tajvanezi, amerikani dhe me tre lojtarë (sanma) janë vetëm në atlas. Pllakat vizatohen si SVG me zëvendësim automatik me shkronja latine kur mungojnë glifet kineze. Ndërfaqja është në rumanisht, anglisht, frëngjisht, italisht, spanjisht, portugalisht, gjermanisht dhe hungarisht; edhe të gjitha tekstet e gjata (atlasi, fjalori, shënimet e pikëzimit) janë përkthyer. IA nuk mashtron (sheh vetëm informacionin publik dhe dorën e vet; opsioni i qartë mësimor "shfaq duart e IA-ve" është i vetmi përjashtim). Çdo përafrim i rregullave është shënuar ⚠ në aplikacion dhe në tabelën më sipër. Pa qasje në rrjet, pa gjurmim; CSP e rreptë. Licenca: MIT (shih LICENSE).

## Veçori të reja (v1.1.0)

- **Duel solitaire në rrjet** ("Duel në rrjet (e njëjta tabelë)"): të dy lojtarët marrin të njëjtën tabelë (i njëjti seed dhe paraqitje) dhe zgjidhin paralelisht; secili sheh përparimin e tjetrit, dhe në fund krahasohen rezultatet. Në duel, ndihmat, loja e re dhe vazhdimi janë çaktivizuar, dhe ruajtja lokale nuk preket. Nuk është mahjong me katër lojtarë: kjo është gjithçka që solitaire lejon sinqerisht. Lidhja bëhet drejtpërdrejt mes dy shfletuesve (WebRTC), pa server tonin: shkëmbeni dy tekste (offer/answer), si tekst ose kod QR, nëpërmjet çdo kanali që zgjidhni. Si parazgjedhje nuk kontaktohet asnjë server STUN; mund të futet një manualisht në dritaren e lidhjes, vetëm nëse e dëshiron. Nëse lidhja ndërpritet, aplikacioni e tregon dhe mund ta rifillojë lojën nga regjistri i lëvizjeve.
- **Lexim me zë i kartave të atlasit** (butoni "Dëgjo", FFF.tts).
- Paketë e përbashkët (core, label, bundle, qr, p2p, tts).
- Tekstet e reja janë në të gjitha gjuhët e aplikacionit (përfshirë hu/de ku ekziston sistem i18n); përkthimet automatike nuk janë verifikuar nga folës amtarë.
- Testet: `tests/fff-r8.test.mjs` (rrjeti i bllokuar, dy kontekste të lidhura përmes dritares reale, axe 0 shkelje në 1280 dhe 360 px).

## Historiku / Changelog

### 1.2.8 — 2026-10-23

- Korrigjim: modaliteti Sichuan ishte i paluajtshëm — funksioni i pikëzimit (`evalSichuan`) thërriste një funksion të papërcaktuar (`LT`) dhe hidhte `ReferenceError` sapo vlerësohej një dorë. Korrigjuar; test i ri simulimi i motorit (4 IA, 3 rregulla, pikët të ruajtura).

### 1.2.7 — 2026-10-23

- Ruajtja: çelësat tani mbajnë prefiksin e aplikacionit (`mahjong.*`); të dhënat ekzistuese migrohen automatikisht në nisje nga çelësi/çelësat e vjetër (`mjfb.*`), dhe kopjet rezervë më të vjetra `.fff.json` ende importohen (fff-kit 1.2.0).
- Dialogët: kutitë native `alert`/`confirm`/`prompt` u zëvendësuan me dialogë `FFF.dialog` të aksesueshëm, të përkthyer (tastierë, kurth fokusi, Escape) me të njëjtin sjellje (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: objektiva prekjeje dhe madhësi minimale teksti.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 me 600 000 iteracione, mbrojtje kundër clickjacking.

### 1.2.3 — 2026-10-22

pastrimi i statistikave kërkon konfirmim në dialogun inline të paketës (i përkthyer në 8 gjuhë) në vend të `window.confirm()` bllokues; fokus i dukshëm i tastierës; etiketa e versionit është objektiv i duhur prekjeje; testi `tests/r9-confirm.test.mjs`. Etiketa teknike tani liston të 8 gjuhët e ndërfaqes.

### 1.2.2 — 2026-10-22
- Fjalori: termat "Wall / Dead wall" dhe "Missing suit" tani janë përkthyer në të gjitha gjuhët.

### 2026-10-19 (v1.2.1)
- Të gjitha tekstet e gjata (atlasi me 8 variante, fjalori, shënimet e pikëzimit, rreth 90 hyrje yaku, 8 paraqitjet e solitaire) janë përkthyer në fr, it, es, pt, de, hu; shënimi "tekst në anglisht" nuk shfaqet më. Përkthime automatike, të paverifikuara nga folës amtarë.

### 14 tetor 2026 (v1.1.0)
- E re: duel solitaire në rrjet (e njëjta tabelë), lexim me zë i kartave, paketë e përbashkët, teste.

- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion
- **11 tetor 2026** (raundi 7) — ruajtja dhe rifillimi automatik i lojës solitaire (e validuar, 7 gjuhë, e përfshirë në tekstin e privatësisë); e testuar në shfletues (lëvizje → ringarkim → rifillim me të njëjtin numër pllakash; ruajtje e dëmtuar e injoruar); 0 gabime, axe 0 shkelje në 1280×800 dhe 360×740.
- **11 tetor 2026** — shkurtore tastiere për solitaire (H / U ose Ctrl+Z / S) me shpjegim nën tabelë, një buton "Pastro statistikat lokale" te Rreth (tekste në 7 gjuhë); hash-i CSP i skriptit u rillogarit; i testuar (0 gabime, 0 shkelje CSP, axe-core 0 shkelje në 1280×800 dhe 360×740).
- **11 tetor 2026** — mesazhi në tavolinë nuk thotë më "You is thinking…" (kur radha formale është e jotja, por veprimin e zgjidhin të tjerët, shfaqet "Po pres lojtarët e tjerë…", në të gjitha 7 gjuhët); numëruesi "Lëvizje" i solitaire nuk rivendoset më gjatë përzierjes (ka numërues të vetin, i ruajtur gjatë përzierjes, i zvogëluar gjatë zhbërjes).
- Aksesueshmëria: shiriti i skedave është në një `nav` me `tablist` të veçantë, titujt e kartave të Atlasit janë `h2` (rend i saktë titujsh), widget-i i mbështetjes ka rolin `complementary`; axe-core: 0 shkelje në 1280×800 dhe 360×740. Hash-i CSP i skriptit u rillogarit. Aplikacioni nuk ka numër versioni.
