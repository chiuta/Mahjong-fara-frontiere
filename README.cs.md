# Mahjong fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.2.3 · **Naposledy aktualizováno:** 2026-11-22

**Stav:** stabilní; revize z 27. 10. 2026 zapracována (viz CHANGELOG.md); sjednocená místní hra více hráčů je **plánovaná**, zatím neimplementovaná · **Offline:** úplně (žádné síťové požadavky)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas variant mahjongu, mahjongový solitér s garantovaně řešitelnými rozdáními a mahjong pro 4 hráče proti 3 umělým inteligencím (riichi, hongkongský, s’-čchuanský) — jediný soubor HTML, offline, bez účtu a bez sítě.

**Online:** https://chiuta.github.io/Mahjong-fara-frontiere/

![Mahjong fără frontiere: solitér na rozložení „Žába“](screenshot.en.png)

## Co to je

Aplikace v jediném souboru (`index.html`, ~263 KB) ze série „bez hranic“. Má čtyři záložky: **Atlas** (karty o 8 variantách), **Hrát** (hry), **Pravidla a tabulky** (tabulky bodování generované přímo z kódu hry) a **O aplikaci**. Rozhraní i všechny dlouhé texty jsou v 8 jazycích (rumunsky, anglicky, francouzsky, italsky, španělsky, portugalsky, německy a maďarsky).

„Mahjong“ je obecný pojem. „Shanghai“ je obchodní název solitéru z roku 1986; zde se hra nazývá „Mahjongový solitér“ (komerčně známý jako „Shanghai“); v názvech se neobjevuje žádná registrovaná ochranná známka.

## Funkce (ověřeno v kódu a testy)

- **Mahjongový solitér** s 8 rozloženími nakreslenými autorem (Plochá, Pyramida, Kříž, Žába, Drak, Citadela, Motýl, Věž; 72–144 kamenů). Volný kámen = nic na něm NEBO volný vlevo či vpravo. Květiny se párují mezi sebou, roční období mezi sebou. Rozdání se generují **pozpátku** (od prázdného stolu), takže jsou řešitelná; nápověda (ověřená buď certifikátem generování, pokud zbývající kameny stále odpovídají, nebo řešitelem s nízkým rozpočtem uzlů; jinak označená jako „neověřeno“), neomezené vrácení tahu, zamíchání zbývajících kamenů (stále řešitelné), reprodukovatelné číslo rozdání (seed), zvětšení, klávesnice.
- **Mahjong pro 4 hráče (vy + 3 AI)** ve třech variantách: **japonské riichi**, **hongkongská** a **s’-čchuanská** (viz tabulka níže). Pravidlový engine oddělený od rozhraní: líznutí, odhození, pung/chow/kong (s legalitou kontrolovanou enginem), vítězství 4 sady + pár, 7 párů, 13 sirotků, bodování, remízy, střídání rozdávajícího.
- **Riichi:** riichi, ippatsu, dora/ura-dora/aka, furiten (vlastní, dočasný, po riichi), kuikae, chankan, rinshan, předčasné ukončení při devíti koncových kamenech, zvláštní remízy (čtyři větry, čtyři kany, čtyři riichi), nagashi mangan, platba za tenpai, honba a riichi tyčinky; 42 záznamů v tabulce jaku/jakuman/bonusů; fu a han → body.
- **Hongkong:** 136 nebo 144 kamenů, květiny a roční období s náhradními kameny, nastavitelný minimální faan (0–5), limit (8/10/13), volitelně sedm párů, dva způsoby platby při odhozu.
- **S’-čchuan:** 108 kamenů, chybějící barva, bez chow, vícenásobné výhry („krvavá bitva“, volitelné), kong přidáním pouze bezprostředně po líznutí čtvrtého kamene (pravidlo MIL), kongy placené okamžitě, tresty při vyčerpání zdi.
- **Didaktická AI** (heuristická: shanten, zbývající kameny, obrana; žádný LLM). **Nepodvádí**: rozhoduje se pouze na základě veřejných informací + vlastní ruky; otestováno. Výslovná výjimka: volba „Zobrazit ruce AI (pouze pro učení)“.
- Nápověda AI pro váš tah (označená jako heuristika, ne verdikt), rychlost AI, délka (jedno rozdání / 4 / 8 rotací).
- Kameny kreslené vlastním SVG (kruhy, bambus, znaky 一…九, větry 東南西北, draci 中發白, květiny, roční období) s **automatickou detekcí** chybějících čínských glyfů a **náhradou latinkou** (lze zvolit i ručně v záhlaví).
- Tmavý/světlý motiv, plná podpora klávesnice (šipky, Enter/Mezerník), oznámení pro čtečky obrazovky, dotykové cíle ≥ 44 px, `prefers-reduced-motion`, 390 px bez vodorovného posouvání.
- Jednoduché statistiky, ukládané lokálně, pouze ve vašem prohlížeči; na záložce **O aplikaci** je smaže tlačítko „Vymazat místní statistiky“ (s potvrzením).
- **Zkratky solitéru** (při zaměření na hrací plochu): `H` nápověda, `U` nebo `Ctrl+Z` vrácení tahu, `S` zamíchání, navíc k šipkám a Enter/Mezerníku; seznam se zobrazuje pod hrací plochou, v 8 jazycích.
- **Hra solitéru se ukládá automaticky** (po každém tahu, vrácení nebo zamíchání) a lze v ní pokračovat ze záložky **Hrát** tlačítkem „↻ Pokračovat v uložené hře“, v 8 jazycích. Uložená hra se při načtení ověřuje (existující rozložení, úplné páry, souvislá historie); poškozená data se ignorují. „Vymazat místní statistiky“ maže i uloženou hru.

## Varianty

| Varianta | Hratelná? | ⚠ Aproximace (ve zkratce; úplný seznam v aplikaci) |
|---|---|---|
| Mahjongový solitér | ano | vlastní rozložení; při méně než 144 kamenech se používá podmnožina párů; záruka řešitelnosti platí pro rozdání a zamíchání, ne pro každý tah; nápověda je ověřena pouze certifikátem nebo když řešitel (s nízkým rozpočtem) skončí |
| Japonské riichi | ano | bez dvojitého/trojitého ronu (přednost nejbližšímu hráči), bez pao, renhou, chankan na skrytý kong, uma/oka a „náhlé smrti“; renchan bez agari-yame; kazoe jakuman aktivní; žádná místní jaku |
| Hongkong | ano | tabulka faan → body („napůl pálivá“) a způsoby platby jsou zdokumentovanou volbou; chybí: výhra s dvojitým kongem a okamžitá výhra se 7 květinami; jediný vítěz na odhoz |
| S’-čchuan | ano | bez výměny 3 kamenů; chybějící barva je veřejná; „květinové prase“ platí 48 rozdělených rovným dílem (zdroj neříká komu); zjednodušené tresty |
| MCR (oficiální čínský) | pouze atlas | — |
| Tchajwanský mahjong (16 kamenů) | pouze atlas | — |
| Americký mahjong | pouze atlas | roční karta není reprodukována |
| Sanma (3 hráči, Japonsko) | pouze atlas | — |

## Uživatelská příručka

1. Otevřete `index.html` (nebo stránku Online). Zvolte jazyk, motiv a, pokud kameny vypadají divně, „Symboly kamenů“.
2. Záložka **Atlas**: čtěte karty (pravidla ve zkratce, co není věrné, zdroje); „▶ Hrát“ vás přenese do hry.
3. Záložka **Hrát**: vyberte hru, nastavte volby (rozložení / délka / minimální faan atd., volitelný seed) a stiskněte „▶ Start“.
4. **Solitér:** stiskněte dva stejné volné kameny (nebo posuňte kurzor šipkami a stiskněte Enter). „Nápověda“ označí pár; „Zpět“ vrátí tah; „Zamíchat“ znovu vygeneruje zbývající pozice, když už nejsou žádné tahy.
5. **Stůl s AI:** když jste na tahu, stisknutím kamene v ruce ho odhodíte. U riichi stiskněte „Riichi“, pak označený kámen. Když AI odhodí kámen, který vás zajímá, objeví se tlačítka Ron / Pung / Chow / Kong / Pass. „Nápověda AI“ ukáže, co by udělala AI. Na konci rozdání uvidíte jaku/faan/fan a změny skóre.
6. Záložka **Pravidla a tabulky** obsahuje tabulky jaku, faan a fan přesně tak, jak jsou v kódu, slovníček a průvodce kameny.

## Soukromí a síť

Nic neopouští prohlížeč: žádné fetch/XHR, žádná telemetrie, žádná externí písma ani skripty (CSP `default-src 'none'`, skript povolen pouze podle hashe). Používá se `localStorage` (jazyk, motiv, volby, statistiky, rozehraná hra solitéru) v `try/catch`; aplikace funguje i bez něj. Jedinými externími odkazy jsou tlačítka podpory Buy Me a Coffee v zápatí (`rel="noopener"`).

## Omezení a upozornění

- **Není to úplný soutěžní produkt.** Každá varianta má aproximace ⚠ (tabulka výše a karty v aplikaci). Regionální pravidla se liší: pro Hongkong byla implementována tabulka „napůl pálivá“ a platba za odhoz jako volba; pro riichi „atamahane“ (jediný vítěz na odhoz); pro s’-čchuan bez výměny kamenů.
- **AI je slabá až střední.** Nemá modely soupeřů, nehraje riichi útočně/obranně na expertní úrovni a nepočítá úplné pravděpodobnosti. Proti náhodné základně (60 her na variantu, místo AI střídáno): vyhrává ~52,8 % rozdání u riichi, ~29,1 % u Hongkongu (u náhodných základen jsou téměř všechna rozdání remízy a remíza opakuje rozdávajícího, takže hry jsou velmi dlouhé; míra je slabá) a ~71,3 % u s’-čchuanu (parita = 25 %). Mezi AI jsou hry velmi agresivní (~89 % rozdání riichi končí výhrou).
- Všechny dlouhé texty (atlas, slovníček, poznámky k bodování, tabulky jaku riichi/Hongkong/s’-čchuan, názvy a poznámky 8 rozložení solitéru) a rozhraní jsou přeloženy do všech 8 jazyků. Ponecháno beze změny: pole „src“ karet atlasu (názvy z Wikipedie, citace) a japonské/čínské termíny (jaku japonsky, riichi, dora atd.). Francouzský, italský, španělský, portugalský, německý a maďarský překlad jsou automatické; mahjongová terminologie (zejména hu, de) si zaslouží revizi rodilým hráčem.
- U Hongkongu remíza ponechává rozdávajícího (obvyklé pravidlo): při vysokém minimálním faanu a pasivních soupeřích může hra trvat dlouho; snižte minimální faan nebo zvolte „jedno rozdání“.
- „Jedno rozdání“ zastaví hru po prvním rozdání (ne po rotaci rozdávajícího).
- Francouzský, italský, španělský, portugalský, německý a maďarský překlad byly provedeny bez ověření rodilými mluvčími.
- S písmy bez čínských glyfů se automaticky přepne na latinku; pokud je detekce chybná, použijte volič v záhlaví.

## Testy (mimo balíček: `scratchpad/new/games_work/Mahjong-fara-frontiere/`)

Shrnutí; příkazy a úplné výsledky ve zprávě `new/reports/Mahjong-fara-frontiere.md`. Vítězná ruka (4 sady + pár, 7 párů, 13 sirotků) porovnána s referenční implementací hrubou silou na tisících rukou; tabulka bodů riichi (111 buněk) a řešené příklady z Wikipedie a sloperama; invariant počtu kamenů; ≥300 her AI proti AI na variantu bez chyb; 1000 rozdání solitéru přehraných do prázdného stolu; kontrola, že AI nevidí skryté informace; kontrola rozhraní v Playwright/Chromium (všechna rozložení, všechny varianty, 8 jazyků, 390 px).

## Nezávislý audit (shrnutí)

Samostatný audit (kód a testy napsané nezávisle na autorovi enginu) opravil: skrytý/přidaný kong nabízený ihned po pungu/chow (bez líznutého kamene); u Hongkongu byly „velké větry“/„čtyři čtveřice“ složené pouze z honorů bodovány 10 místo 13 faan; „Nápověda“ solitéru mohla na několik sekund zamrazit rozhraní (nyní malý celkový rozpočet); poškozená data `localStorage` mohla zabránit spuštění hry; u s’-čchuanu zůstal „ukradený“ kámen kongu (chankan) ztracen z ruky; rumunský popisek „sângele curge“ → „bătălia de sânge“. Stále neověřeno: vykreslování ve Firefoxu/Safari bez čínských písem (testováno pouze v Chromiu, s CJK písmy i bez nich) a překlady fr/it/es/pt/de bez rodilých mluvčích.

## Zdroje

Pravidla konzultovaná pro implementaci a ověření (články Wikipedie, bez kopírování textu): „Mahjong“, „Mahjong solitaire“, „Japanese mahjong“, „Japanese mahjong yaku“, „Japanese mahjong scoring rules“ (tabulka bodů a řešené příklady), „Hong Kong mahjong“, „Sichuan mahjong“, „Mahjong Competition Rules“, „Taiwanese mahjong“, „American mahjong“; příklad výpočtu fu (90 fu) ze sloperama.com. Wikipedie může obsahovat chyby nebo regionální rozdíly; karty atlasu uvádějí, která varianta byla zvolena.

## Spuštění lokálně

Otevřete `index.html` v prohlížeči (bez serveru, bez instalace). Pro opětovné sestavení ze zdrojů: `node build_site.js` v pracovní složce (skript nevolá žádnou síť).

## Licence

MIT — viz soubor `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Shrnutí v češtině

„Mahjong bez hranic“ je offline aplikace HTML v jediném souboru: atlas osmi variant mahjongu, mahjongový solitér s osmi vlastnoručně nakreslenými rozloženími a pozpátku konstruovanými (garantovaně řešitelnými) rozdáními a mahjong pro čtyři místa proti třem heuristickým AI ve třech hratelných variantách — japonské riichi, hongkongské a s’-čchuanské. MCR, tchajwanský, americký a třípočtový (sanma) jsou pouze v atlasu. Kameny jsou kresleny jako SVG s automatickou náhradou latinkou, když chybí čínské glyfy. Rozhraní je v rumunštině, angličtině, francouzštině, italštině, španělštině, portugalštině, němčině a maďarštině; přeloženy jsou i všechny dlouhé texty (atlas, slovníček, poznámky k bodování). AI nepodvádí (vidí pouze veřejné informace a vlastní ruku; jedinou výjimkou je výslovná učební volba „zobrazit ruce AI“). Každá aproximace pravidel je označena ⚠ v aplikaci i ve výše uvedené tabulce. Žádný přístup k síti, žádné sledování; přísná CSP. Licence: MIT (viz LICENSE).

## Nové funkce (v1.1.0)

- **Síťový duel solitéru** („Síťový duel (stejná hrací plocha)“): oba hráči dostanou stejnou hrací plochu (stejný seed a rozložení) a řeší paralelně; každý vidí postup druhého a na konci se výsledky porovnají. V duelu jsou zakázány nápovědy, nová hra a pokračování a místní uložení se nemění. Není to mahjong pro čtyři hráče: víc solitér poctivě nedovoluje. Spojení se naváže přímo mezi dvěma prohlížeči (WebRTC), bez našeho serveru: vyměníte si dva texty (nabídka/odpověď), jako text nebo QR kód, libovolným kanálem. Ve výchozím nastavení se nekontaktuje žádný server STUN; lze jej ručně zadat v okně připojení, pouze pokud chcete. Pokud spojení vypadne, aplikace to ukáže a může hru obnovit ze záznamu tahů.
- **Hlasové čtení karet atlasu** (tlačítko „Poslouchat“, FFF.tts).
- Sdílená sada (core, label, bundle, qr, p2p, tts).
- Nové texty jsou ve všech jazycích aplikace (včetně hu/de, kde existuje systém i18n); automatické překlady nejsou ověřeny rodilými mluvčími.
- Testy: `tests/fff-r8.test.mjs` (síť zablokována, dva kontexty propojené skutečným dialogem, axe 0 porušení při 1280 a 360 px).

## Historie / Changelog

### 1.2.8 — 2026-10-23

- Oprava: režim s’-čchuan byl nehratelný — funkce bodování (`evalSichuan`) volala nedefinovanou funkci (`LT`) a při vyhodnocení rozdání vyhodila `ReferenceError`. Opraveno; nový simulační test enginu (4 AI, 3 pravidla, skóre zachována).

### 1.2.7 — 2026-10-23

- Úložiště: klíče nyní nesou prefix aplikace (`mahjong.*`); existující data se při spuštění automaticky migrují ze starých klíčů (`mjfb.*`) a starší zálohy `.fff.json` se stále importují (fff-kit 1.2.0).
- Dialogy: nativní okna `alert`/`confirm`/`prompt` byla nahrazena přístupnými, přeloženými dialogy `FFF.dialog` (klávesnice, zachycení fokusu, Escape) se stejným chováním (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

### 1.2.3 — 2026-10-22

vymazání statistik žádá o potvrzení ve vloženém dialogu sady (přeloženém do 8 jazyků) místo blokujícího `window.confirm()`; viditelné zaměření klávesnice; popisek verze je řádný dotykový cíl; test `tests/r9-confirm.test.mjs`. Technický popisek nyní uvádí všech 8 jazyků rozhraní.

### 1.2.2 — 2026-10-22
- Slovníček: termíny „Zeď / Mrtvá zeď“ a „Chybějící barva“ jsou nyní přeloženy do všech jazyků.

### 2026-10-19 (v1.2.1)
- Všechny dlouhé texty (atlas 8 variant, slovníček, poznámky k bodování, asi 90 záznamů jaku, 8 rozložení solitéru) jsou přeloženy do fr, it, es, pt, de, hu; poznámka „text v angličtině“ se již nezobrazuje. Automatické překlady, neověřené rodilými mluvčími.

### 14. října 2026 (v1.1.0)
- Nové: síťový duel solitéru (stejná hrací plocha), hlasové čtení karet, sdílená sada, testy.

- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci
- **11. října 2026** (kolo 7) — automatické ukládání a obnovení hry solitéru (ověřené, 7 jazyků, zahrnuto v textu o soukromí); otestováno v prohlížeči (tah → znovunačtení → pokračování se stejným počtem kamenů; poškozené uložení ignorováno); 0 chyb, axe 0 porušení při 1280×800 a 360×740.
- **11. října 2026** — klávesové zkratky solitéru (H / U nebo Ctrl+Z / S) s vysvětlením pod hrací plochou, tlačítko „Vymazat místní statistiky“ v části O aplikaci (texty v 7 jazycích); hash CSP skriptu přepočítán; otestováno (0 chyb, 0 porušení CSP, axe-core 0 porušení při 1280×800 a 360×740).
- **11. října 2026** — zpráva u stolu už neříká „Vy přemýšlí…“ (když je formálně na tahu vy, ale akci řeší ostatní, objeví se „Čekání na ostatní hráče…“, ve všech 7 jazycích); počítadlo „Tahy“ solitéru se už při zamíchání nenuluje (má vlastní počítadlo, zachované při zamíchání, snižované při vrácení tahu).
- Přístupnost: lišta záložek je v `nav` se samostatným `tablist`, nadpisy karet Atlasu jsou `h2` (správné pořadí nadpisů), widget podpory má roli `complementary`; axe-core: 0 porušení při 1280×800 a 360×740. Hash CSP skriptu byl přepočítán. Aplikace nemá číslo verze.
