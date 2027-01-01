# Mahjong fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.2.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná; revízia z 2026-10-27 zapracovaná (pozri CHANGELOG.md); zjednotený lokálny multiplayer je **plánovaný**, zatiaľ neimplementovaný · **Offline:** úplne (žiadne sieťové požiadavky)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas variantov mahjongu, mahjong solitér s zaručene riešiteľnými rozdaniami a mahjong pre 4 hráčov proti 3 AI (riichi, hongkonský, šečuánsky) — jediný súbor HTML, offline, bez účtu a bez siete.

**Naživo:** https://chiuta.github.io/Mahjong-fara-frontiere/

![Mahjong fără frontiere: solitér na rozložení „Žaba“](screenshot.en.png)

## Čo to je

Aplikácia v jedinom súbore (`index.html`, ~263 KB) zo série „bez hraníc“. Má štyri karty: **Atlas** (karty o 8 variantoch), **Hrať** (hry), **Pravidlá a tabuľky** (bodovacie tabuľky generované priamo z kódu hry) a **O aplikácii**. Rozhranie a všetky dlhé texty sú v 8 jazykoch (rumunčina, angličtina, francúzština, taliančina, španielčina, portugalčina, nemčina a maďarčina).

„Mahjong“ je všeobecný pojem. „Shanghai“ je obchodný názov solitérovej hry z roku 1986; tu sa hra volá „Mahjong solitér“ (komerčne známy ako „Shanghai“); v názvoch sa neobjavuje žiadna registrovaná ochranná známka.

## Funkcie (overené v kóde a testami)

- **Mahjong solitér** s 8 rozloženiami nakreslenými autorom (Plochá, Pyramída, Kríž, Žaba, Drak, Citadela, Motýľ, Veža; 72 – 144 kameňov). Voľný kameň = nič na ňom A voľný vľavo alebo vpravo. Kvety sa párujú navzájom, ročné obdobia sa párujú navzájom. Rozdania sa generujú **spätne** (od prázdnej dosky), takže sú riešiteľné; nápoveda (overená buď certifikátom generovania, ak zvyšné kamene ešte zodpovedajú jeho podmienkam, alebo riešiteľom s nízkym rozpočtom uzlov; inak označená „neoverená“), neobmedzené vrátenie ťahu, premiešanie zvyšných kameňov (stále riešiteľné), reprodukovateľné číslo rozdania (seed), priblíženie, klávesnica.
- **Mahjong pre 4 hráčov (vy + 3 AI)** v troch variantoch: **japonské riichi**, **hongkonský** a **šečuánsky** (pozri tabuľku nižšie). Pravidlový engine oddelený od rozhrania: ťahanie, odhadzovanie, pung/chow/kong (s legalitou kontrolovanou enginom), víťazstvo 4 sady + pár, 7 párov, 13 sirôt, bodovanie, remízy, rotácia dealera.
- **Riichi:** riichi, ippatsu, dora/ura-dora/aka, furiten (vlastný, dočasný, po riichi), kuikae, chankan, rinshan, prerušená remíza deviatimi koncovými kameňmi, osobitné remízy (štyri vetry, štyri kongy, štyri riichi), nagashi mangan, platba za tenpai, honba a riichi tyčinky; 42 položiek v tabuľke yaku/yakuman/bonus; fu a han → body.
- **Hongkong:** 136 alebo 144 kameňov, kvety a ročné obdobia s náhradnými kameňmi, konfigurovateľný minimálny faan (0 – 5), limit (8/10/13), voliteľných sedem párov, dva spôsoby platby pri odhodení.
- **Šečuán:** 108 kameňov, chýbajúca farba, žiadny chow, viacnásobné výhry („krvavá bitka“, voliteľné), kong pridaním len bezprostredne po potiahnutí štvrtého kameňa (pravidlo MIL), kongy platené okamžite, tresty za vyčerpanie steny.
- **Didaktická AI** (heuristická: shanten, zostávajúce kamene, obrana; bez LLM). **Nepodvádza**: rozhoduje sa len z verejných informácií + vlastnej ruky; testované. Výslovná výnimka: možnosť „Zobraziť ruky AI (len na učenie)“.
- Nápoveda AI k vášmu ťahu (označená ako heuristika, nie verdikt), rýchlosť AI, dĺžka (jedno rozdanie / 4 / 8 rotácií).
- Kamene kreslené vlastným SVG (kruhy, bambus, znaky 一…九, vetry 東南西北, draci 中發白, kvety, ročné obdobia), s **automatickou detekciou** chýbajúcich čínskych glyfov a **záložným zobrazením latinskými písmenami** (dá sa zvoliť aj ručne v záhlaví).
- Tmavá/svetlá téma, plná podpora klávesnice (šípky, Enter/Medzerník), oznamy pre čítačky obrazovky, dotykové plochy ≥ 44 px, `prefers-reduced-motion`, 390 px bez vodorovného posúvania.
- Jednoduché štatistiky, ukladané lokálne, len vo vašom prehliadači; na karte **O aplikácii** ich tlačidlo „Vymazať lokálne štatistiky“ odstráni (s potvrdením).
- **Skratky solitéra** (s fokusom na doske): `H` nápoveda, `U` alebo `Ctrl+Z` vrátenie ťahu, `S` premiešanie, popri šípkach a Enter/Medzerníku; zoznam sa zobrazuje pod doskou, v 8 jazykoch.
- **Hra solitéra sa ukladá automaticky** (po každom ťahu, vrátení alebo premiešaní) a dá sa obnoviť na karte **Hrať** tlačidlom „↻ Pokračovať v uloženej hre“, v 8 jazykoch. Uložená hra sa pri čítaní overuje (existujúce rozloženie, úplné páry, súvislá história); poškodené údaje sa ignorujú. „Vymazať lokálne štatistiky“ vymaže aj uloženú hru.

## Varianty

| Variant | Hrateľný? | ⚠ Aproximácie (stručne; úplný zoznam v aplikácii) |
|---|---|---|
| Mahjong solitér | áno | vlastné rozloženia; pod 144 kameňov sa používa podmnožina párov; záruka riešiteľnosti platí pre rozdanie a premiešania, nie pre každý ťah; nápoveda je overená len certifikátom alebo keď (nízkorozpočtový) riešiteľ skončí |
| Japonské riichi | áno | žiadny dvojitý/trojitý ron (prednosť má najbližší hráč), žiadny pao, renhou, chankan na skrytý kong, uma/oka a „náhla smrť“; renchan bez agari-yame; kazoe yakuman aktívny; žiadne lokálne yaku |
| Hongkong | áno | tabuľka faan → body („polopálivá“) a spôsoby platby sú zdokumentovaná voľba; chýba: výhra s dvojitým kongom a okamžitá výhra so 7 kvetmi; jediný víťaz pri odhodení |
| Šečuán | áno | žiadna výmena 3 kameňov; chýbajúca farba je verejná; „kvetinové prasa“ platí 48 rozdelených rovnomerne (zdroj nehovorí komu); zjednodušené tresty |
| MCR (oficiálny čínsky) | len atlas | — |
| Tchajwanský mahjong (16 kameňov) | len atlas | — |
| Americký mahjong | len atlas | ročná karta sa nereprodukuje |
| Sanma (3 hráči, Japonsko) | len atlas | — |

## Používateľská príručka

1. Otvorte `index.html` (alebo stránku Naživo). Zvoľte jazyk, tému a, ak kamene vyzerajú čudne, „Symboly kameňov“.
2. Karta **Atlas**: čítajte karty (pravidlá stručne, čo nie je verné, zdroje); „▶ Hrať“ vás prenesie do hry.
3. Karta **Hrať**: zvoľte hru, nastavte možnosti (rozloženie / dĺžka / minimálny faan atď., voliteľný seed) a stlačte „▶ Štart“.
4. **Solitér:** stlačte dva rovnaké voľné kamene (alebo posuňte kurzor šípkami a stlačte Enter). „Nápoveda“ označí pár; „Vrátiť“ ide späť; „Premiešať“ znovu vygeneruje zvyšné pozície, keď už nie sú žiadne ťahy.
5. **Stôl s AI:** keď ste na ťahu, stlačte kameň v ruke, aby ste ho odhodili. Pri riichi stlačte „Riichi“, potom označený kameň. Keď AI odhodí kameň, ktorý vás zaujíma, objavia sa tlačidlá Ron / Pung / Chow / Kong / Pass. „Nápoveda AI“ ukáže, čo by urobila AI. Na konci rozdania uvidíte yaku/faan/fan a zmeny skóre.
6. Karta **Pravidlá a tabuľky** obsahuje tabuľky yaku, faan a fan presne tak, ako sú v kóde, glosár a sprievodcu kameňmi.

## Súkromie a sieť

Nič neopúšťa prehliadač: žiadne fetch/XHR, žiadna telemetria, žiadne externé písma ani skripty (CSP `default-src 'none'`, skript povolený len podľa hashu). Používa sa `localStorage` (jazyk, téma, možnosti, štatistiky, rozohraná hra solitéra) v `try/catch`; aplikácia funguje aj bez neho. Jediné externé odkazy sú tlačidlá podpory Buy Me a Coffee v päte (`rel="noopener"`).

## Obmedzenia a upozornenia

- **Nie je to úplný súťažný produkt.** Každý variant má ⚠ aproximácie (tabuľka vyššie a karty v aplikácii). Regionálne pravidlá sa líšia: pre Hongkong sa implementovala „polopálivá“ tabuľka a platba pri odhodení ako voľba; pre riichi „atamahane“ (jediný víťaz pri odhodení); pre Šečuán žiadna výmena kameňov.
- **AI je slabá až stredne silná.** Nemá modely súperov, nehrá riichi útočne/obranne na expertnej úrovni a nepočíta úplné pravdepodobnosti. Proti náhodnej základni (60 hier na variant, miesto AI rotované): vyhráva ~52,8 % rozdaní pri riichi, ~29,1 % pri Hongkongu (pri náhodných základniach sú takmer všetky rozdania remízy a remíza opakuje dealera, takže hry sú veľmi dlhé; miera je slabá) a ~71,3 % pri Šečuáne (parita = 25 %). Medzi AI sú hry veľmi agresívne (~89 % rozdaní riichi končí výhrou).
- Všetky dlhé texty (atlas, glosár, poznámky k bodovaniu, tabuľky yaku riichi/Hongkong/Šečuán, názvy a poznámky 8 rozložení solitéra) a rozhranie sú preložené do všetkých 8 jazykov. Ponechané tak, ako sú: pole „src“ kariet atlasu (názvy z Wikipédie, citácie) a japonské/čínske termíny (yaku po japonsky, riichi, dora atď.). Francúzske, talianske, španielske, portugalské, nemecké a maďarské preklady sú automatické; terminológia mahjongu (najmä hu, de) si zaslúži revíziu rodeným hráčom.
- Pri Hongkongu remíza ponecháva dealera (obvyklé pravidlo): s vysokým minimálnym faanom a pasívnymi súpermi môže hra trvať dlho; znížte minimálny faan alebo zvoľte „jedno rozdanie“.
- „Jedno rozdanie“ zastaví hru po prvom rozdaní (nie po rotácii dealera).
- Francúzske, talianske, španielske, portugalské, nemecké a maďarské preklady boli vytvorené bez overenia rodenými hovorcami.
- S písmami bez čínskych glyfov sa automaticky prepne na latinské písmená; ak je detekcia nesprávna, použite výber v záhlaví.

## Testy (mimo balíka: `scratchpad/new/games_work/Mahjong-fara-frontiere/`)

Zhrnutie; príkazy a úplné výsledky v správe `new/reports/Mahjong-fara-frontiere.md`. Víťazná ruka (4 sady + pár, 7 párov, 13 sirôt) porovnaná s referenčnou implementáciou hrubou silou na tisíckach rúk; tabuľka bodov riichi (111 buniek) a vypracované príklady z Wikipédie a sloperama; invariant počtu kameňov; ≥300 hier AI proti AI na variant bez chýb; 1000 rozdaní solitéra prehratých až do prázdnej dosky; kontrola, že AI nevidí skryté informácie; kontrola rozhrania cez Playwright/Chromium (všetky rozloženia, všetky varianty, 8 jazykov, 390 px).

## Nezávislý audit (zhrnutie)

Samostatný audit (kód a testy napísané nezávisle od autora enginu) opravil: skrytý/pridaný kong ponúkaný bezprostredne po pungu/chowe (bez potiahnutého kameňa); pri Hongkongu sa „veľké vetry“/„štyri štvorice“ zložené len z honorov bodovali 10 namiesto 13 faan; „Nápoveda“ solitéra mohla na niekoľko sekúnd zmraziť rozhranie (teraz malý celkový rozpočet); poškodené údaje `localStorage` mohli zabrániť spusteniu hry; pri Šečuáne zostával „ukradnutý“ kameň kongu (chankan) stratený z ruky; rumunský popis „sângele curge“ → „bătălia de sânge“. Stále neoverené: vykresľovanie vo Firefoxe/Safari bez čínskych písem (testované len v Chromiu, s CJK písmami aj bez nich) a preklady fr/it/es/pt/de bez rodených hovorcov.

## Zdroje

Pravidlá konzultované pri implementácii a overovaní (články z Wikipédie, bez kopírovania textu): „Mahjong“, „Mahjong solitaire“, „Japanese mahjong“, „Japanese mahjong yaku“, „Japanese mahjong scoring rules“ (tabuľka bodov a vypracované príklady), „Hong Kong mahjong“, „Sichuan mahjong“, „Mahjong Competition Rules“, „Taiwanese mahjong“, „American mahjong“; príklad výpočtu fu (90 fu) z sloperama.com. Wikipédia môže obsahovať chyby alebo regionálne rozdiely; karty atlasu uvádzajú, ktorý variant bol zvolený.

## Spustenie lokálne

Otvorte `index.html` v prehliadači (bez servera, bez inštalácie). Na opätovné zostavenie zo zdrojov: `node build_site.js` v pracovnom priečinku (skript nevykonáva žiadne sieťové volania).

## Licencia

MIT — pozri súbor `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Zhrnutie v slovenčine

„Mahjong bez hraníc“ je offline aplikácia HTML v jedinom súbore: atlas ôsmich variantov mahjongu, mahjong solitér s ôsmimi vlastnoručne nakreslenými rozloženiami a rozdaniami konštruovanými spätne (zaručene riešiteľnými) a mahjong pre štyri miesta proti trom heuristickým AI v troch hrateľných variantoch — japonské riichi, hongkonský a šečuánsky. MCR, tchajwanský, americký a trojhráčový (sanma) sú len v atlase. Kamene sú kreslené ako SVG s automatickým záložným zobrazením latinskými písmenami, keď chýbajú čínske glyfy. Rozhranie je v rumunčine, angličtine, francúzštine, taliančine, španielčine, portugalčine, nemčine a maďarčine; preložené sú aj všetky dlhé texty (atlas, glosár, poznámky k bodovaniu). AI nepodvádza (vidí len verejné informácie a vlastnú ruku; výslovná učebná možnosť „zobraziť ruky AI“ je jedinou výnimkou). Každá aproximácia pravidiel je označená ⚠ v aplikácii aj v tabuľke vyššie. Žiadny prístup k sieti, žiadne sledovanie; prísna CSP. Licencia: MIT (pozri LICENSE).

## Nové funkcie (v1.1.0)

- **Sieťový duel solitéra** („Sieťový duel (rovnaká doska)“): obaja hráči dostanú rovnakú dosku (rovnaký seed a rozloženie) a riešia paralelne; každý vidí postup druhého a na konci sa výsledky porovnajú. V dueli sú nápoveda, nová hra a pokračovanie vypnuté a lokálne uloženie sa nedotkne. Nie je to mahjong pre štyroch: to je všetko, čo solitér úprimne dovoľuje. Spojenie sa vytvára priamo medzi dvoma prehliadačmi (WebRTC), bez nášho servera: vymeníte si dva texty (offer/answer), ako text alebo QR kód, ľubovoľným kanálom podľa vlastného výberu. Predvolene sa nekontaktuje žiadny server STUN; v okne pripojenia sa dá zadať ručne, len ak chcete. Ak spojenie padne, aplikácia to ukáže a môže obnoviť hru zo záznamu ťahov.
- **Hlasové čítanie kariet atlasu** (tlačidlo „Počúvať“, FFF.tts).
- Spoločná súprava (core, label, bundle, qr, p2p, tts).
- Nové texty sú vo všetkých jazykoch aplikácie (vrátane hu/de tam, kde existuje systém i18n); automatické preklady nie sú overené rodenými hovorcami.
- Testy: `tests/fff-r8.test.mjs` (sieť zablokovaná, dva kontexty spojené cez skutočný dialóg, axe 0 porušení pri 1280 a 360 px).

## História / Changelog

### 1.2.8 — 2026-10-23

- Oprava: režim Šečuán bol nehrateľný — bodovacia funkcia (`evalSichuan`) volala nedefinovanú funkciu (`LT`) a hneď po vyhodnotení rozdania vyhodila `ReferenceError`. Opravené; nový simulačný test enginu (4 AI, 3 pravidlá, skóre zachované).

### 1.2.7 — 2026-10-23

- Úložisko: kľúče teraz nesú prefix aplikácie (`mahjong.*`); existujúce údaje sa pri štarte automaticky migrujú zo starého kľúča (kľúčov) (`mjfb.*`) a staršie zálohy `.fff.json` sa stále importujú (fff-kit 1.2.0).
- Dialógy: natívne okná `alert`/`confirm`/`prompt` boli nahradené prístupnými, preloženými dialógmi `FFF.dialog` (klávesnica, zachytenie fokusu, Escape) s rovnakým správaním (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

### 1.2.3 — 2026-10-22

vymazanie štatistík žiada potvrdenie vo vloženom dialógu súpravy (preloženom do 8 jazykov) namiesto blokujúceho `window.confirm()`; viditeľný fokus klávesnice; štítok verzie je riadna dotyková plocha; test `tests/r9-confirm.test.mjs`. Technický štítok teraz uvádza všetkých 8 jazykov rozhrania.

### 1.2.2 — 2026-10-22
- Glosár: termíny „Wall / Dead wall“ a „Missing suit“ sú teraz preložené do všetkých jazykov.

### 2026-10-19 (v1.2.1)
- Všetky dlhé texty (atlas 8 variantov, glosár, poznámky k bodovaniu, asi 90 položiek yaku, 8 rozložení solitéra) sú preložené do fr, it, es, pt, de, hu; poznámka „text v angličtine“ sa už nezobrazuje. Automatické preklady, neoverené rodenými hovorcami.

### 14. októbra 2026 (v1.1.0)
- Nové: sieťový duel solitéra (rovnaká doska), hlasové čítanie kariet, spoločná súprava, testy.

- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii
- **11. októbra 2026** (kolo 7) — automatické ukladanie a obnovenie hry solitéra (overené, 7 jazykov, zahrnuté v texte o súkromí); testované v prehliadači (ťah → opätovné načítanie → pokračovanie s rovnakým počtom kameňov; poškodená uložená hra ignorovaná); 0 chýb, axe 0 porušení pri 1280×800 a 360×740.
- **11. októbra 2026** — klávesové skratky solitéra (H / U alebo Ctrl+Z / S) s vysvetlením pod doskou, tlačidlo „Vymazať lokálne štatistiky“ v O aplikácii (texty v 7 jazykoch); hash CSP skriptu prepočítaný; testované (0 chýb, 0 porušení CSP, axe-core 0 porušení pri 1280×800 a 360×740).
- **11. októbra 2026** — správa pri stole už nehovorí „Vy rozmýšľa…“ (keď je formálne na ťahu vy, ale akciu riešia ostatní, objaví sa „Čaká sa na ostatných hráčov…“, vo všetkých 7 jazykoch); počítadlo „Ťahy“ solitéra sa už pri premiešaní nenuluje (má vlastné počítadlo, zachované pri premiešaní, znížené pri vrátení ťahu).
- Prístupnosť: lišta kariet je v `nav` s oddeleným `tablist`, nadpisy kariet Atlasu sú `h2` (správne poradie nadpisov), widget podpory má rolu `complementary`; axe-core: 0 porušení pri 1280×800 a 360×740. Hash CSP skriptu bol prepočítaný. Aplikácia nemá číslo verzie.
