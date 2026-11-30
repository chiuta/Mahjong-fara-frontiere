# Mahjong fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.2.3 · **Zadnje ažuriranje:** 2026-11-22

**Status:** stabilna; pregled od 2026-10-27 primijenjen (vidi CHANGELOG.md); objedinjeni lokalni multiplayer je **planiran**, još nije implementiran · **Izvan mreže:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas varijanti mahjonga, mahjong pasijans s zajamčeno rješivim podjelama i mahjong za 4 igrača protiv 3 UI-ja (riichi, hongkonški, sečuanski) — jedna HTML datoteka, izvan mreže, bez računa i bez mreže.

**Uživo:** https://chiuta.github.io/Mahjong-fara-frontiere/

![Mahjong fără frontiere: pasijans na rasporedu „Žaba“](screenshot.en.png)

## Što je to

Aplikacija u jednoj datoteci (`index.html`, ~263 KB) iz serije „bez granica“. Ima četiri kartice: **Atlas** (kartice o 8 varijanti), **Igraj** (igre), **Pravila i tablice** (tablice bodovanja generirane izravno iz koda igre) i **O aplikaciji**. Sučelje i svi dugi tekstovi su na 8 jezika (rumunjski, engleski, francuski, talijanski, španjolski, portugalski, njemački i mađarski).

„Mahjong“ je općenit pojam. „Shanghai“ je trgovački naziv pasijans igre iz 1986.; ovdje se igra zove „Mahjong pasijans“ (komercijalno poznat kao „Shanghai“); u naslovima se ne pojavljuje nijedan registrirani zaštitni znak.

## Značajke (provjereno u kodu i testovima)

- **Mahjong pasijans** s 8 rasporeda koje je nacrtao autor (Plošni, Piramida, Križ, Žaba, Zmaj, Citadela, Leptir, Toranj; 72–144 pločice). Slobodna pločica = ništa na njoj I slobodna slijeva ili zdesna. Cvjetovi se uparuju međusobno, godišnja doba se uparuju međusobno. Podjele se generiraju **unatrag** (od prazne ploče), pa su rješive; savjet (provjeren ili certifikatom generiranja, kad preostale pločice još poštuju njegove uvjete, ili rješavačem s niskim proračunom čvorova; inače označen „neprovjereno“), neograničeno poništavanje, miješanje preostalih pločica (i dalje rješivo), ponovljiv broj podjele (seed), zumiranje, tipkovnica.
- **Mahjong za 4 igrača (vi + 3 UI-ja)** u tri varijante: **japanski riichi**, **hongkonški** i **sečuanski** (vidi tablicu u nastavku). Mehanizam pravila odvojen od sučelja: vučenje, odbacivanje, pung/chow/kong (uz zakonitost koju provjerava mehanizam), pobjeda 4 skupa + par, 7 parova, 13 siročadi, bodovanje, neriješeni ishodi, rotacija djelitelja.
- **Riichi:** riichi, ippatsu, dora/ura-dora/aka, furiten (vlastiti, privremeni, nakon riichija), kuikae, chankan, rinshan, prekinuta neriješena igra s devet krajnjih pločica, posebni neriješeni ishodi (četiri vjetra, četiri konga, četiri riichija), nagashi mangan, plaćanje za tenpai, honba i riichi štapići; 42 stavke u tablici yaku/yakuman/bonus; fu i han → bodovi.
- **Hong Kong:** 136 ili 144 pločice, cvjetovi i godišnja doba s zamjenskim pločicama, podesivi minimalni faan (0–5), limit (8/10/13), po želji sedam parova, dva načina plaćanja pri odbacivanju.
- **Sečuan:** 108 pločica, nedostajuća boja, bez chowa, višestruke pobjede („krvava bitka“, po želji), kong dodavanjem samo neposredno nakon vučenja četvrte pločice (pravilo MIL), kongovi se plaćaju odmah, kazne za iscrpljeni zid.
- **Didaktički UI** (heuristički: shanten, preostale pločice, obrana; bez LLM-a). **Ne vara**: odlučuje samo prema javnim informacijama + vlastitoj ruci; testirano. Izričita iznimka: opcija „Prikaži ruke UI-ja (samo za učenje)“.
- Savjet UI-ja za vaš potez (označen kao heuristika, ne presuda), brzina UI-ja, trajanje (jedna ruka / 4 / 8 rotacija).
- Pločice nacrtane vlastitim SVG-om (krugovi, bambus, znakovi 一…九, vjetrovi 東南西北, zmajevi 中發白, cvjetovi, godišnja doba), s **automatskim otkrivanjem** nedostajućih kineskih glifova i **zamjenskim prikazom latiničnim slovima** (može se odabrati i ručno u zaglavlju).
- Tamna/svijetla tema, potpuna podrška tipkovnice (strelice, Enter/Razmaknica), obavijesti za čitače zaslona, dodirne površine ≥ 44 px, `prefers-reduced-motion`, 390 px bez vodoravnog pomicanja.
- Jednostavna statistika, spremljena lokalno, samo u vašem pregledniku; na kartici **O aplikaciji** gumb „Izbriši lokalnu statistiku“ je uklanja (uz potvrdu).
- **Prečaci pasijansa** (s fokusom na ploči): `H` savjet, `U` ili `Ctrl+Z` poništi, `S` promiješaj, uz strelice i Enter/Razmaknicu; popis se prikazuje ispod ploče, na 8 jezika.
- **Igra pasijansa sprema se automatski** (nakon svakog poteza, poništavanja ili miješanja) i može se nastaviti s kartice **Igraj** gumbom „↻ Nastavi spremljenu igru“, na 8 jezika. Spremljeni zapis se pri čitanju provjerava (postojeći raspored, potpuni parovi, dosljedna povijest); oštećeni podaci se zanemaruju. „Izbriši lokalnu statistiku“ briše i spremljenu igru.

## Varijante

| Varijanta | Igrivo? | ⚠ Aproksimacije (ukratko; cijeli popis u aplikaciji) |
|---|---|---|
| Mahjong pasijans | da | vlastiti rasporedi; ispod 144 pločice koristi se podskup parova; jamstvo rješivosti vrijedi za podjelu i miješanja, ne za svaki potez; savjet je provjeren samo certifikatom ili kad (rješavač niskog proračuna) završi |
| Japanski riichi | da | bez dvostrukog/trostrukog rona (prednost ima najbliži igrač), bez paoa, renhoua, chankana na skriveni kong, uma/oka i „iznenadne smrti“; renchan bez agari-yame; kazoe yakuman aktivan; bez lokalnih yaku |
| Hong Kong | da | tablica faan → bodovi („napola ljuta“) i načini plaćanja dokumentiran su izbor; nedostaje: pobjeda s dvostrukim kongom i trenutačna pobjeda sa 7 cvjetova; jedan pobjednik pri odbacivanju |
| Sečuan | da | bez zamjene 3 pločica; nedostajuća boja je javna; „cvjetna svinja“ plaća 48 podijeljeno ravnomjerno (izvor ne kaže kome); pojednostavljene kazne |
| MCR (službeni kineski) | samo atlas | — |
| Tajvanski mahjong (16 pločica) | samo atlas | — |
| Američki mahjong | samo atlas | godišnja kartica nije reproducirana |
| Sanma (3 igrača, Japan) | samo atlas | — |

## Korisnički vodič

1. Otvorite `index.html` (ili stranicu Uživo). Odaberite jezik, temu i, ako pločice izgledaju čudno, „Simboli pločica“.
2. Kartica **Atlas**: čitajte kartice (pravila ukratko, što nije vjerno, izvori); „▶ Igraj“ vodi vas u igru.
3. Kartica **Igraj**: odaberite igru, postavite opcije (raspored / trajanje / minimalni faan itd., po želji seed) i pritisnite „▶ Start“.
4. **Pasijans:** pritisnite dvije jednake slobodne pločice (ili pomaknite kursor strelicama i pritisnite Enter). „Savjet“ označava par; „Poništi“ vraća natrag; „Promiješaj“ ponovno generira preostale položaje kad nema više poteza.
5. **Stol s UI-jima:** kad ste na potezu, pritisnite pločicu u ruci da je odbacite. Kod riichija pritisnite „Riichi“, zatim označenu pločicu. Kad UI odbaci pločicu koja vas zanima, pojavljuju se gumbi Ron / Pung / Chow / Kong / Pass. „Savjet UI-ja“ pokazuje što bi UI učinio. Na kraju ruke vidite yaku/faan/fan i promjene rezultata.
6. Kartica **Pravila i tablice** sadrži tablice yaku, faan i fan točno onakve kakve su u kodu, pojmovnik i vodič kroz pločice.

## Privatnost i mreža

Ništa ne napušta preglednik: bez fetch/XHR, bez telemetrije, bez vanjskih fontova ili skripti (CSP `default-src 'none'`, skripta dopuštena samo po hashu). Koristi se `localStorage` (jezik, tema, opcije, statistika, igra pasijansa u tijeku) u `try/catch`; aplikacija radi i bez njega. Jedine vanjske veze su gumbi za podršku Buy Me a Coffee u podnožju (`rel="noopener"`).

## Ograničenja i upozorenja

- **Nije potpun natjecateljski proizvod.** Svaka varijanta ima ⚠ aproksimacije (tablica iznad i kartice u aplikaciji). Regionalna pravila se razlikuju: za Hong Kong implementirana je tablica „napola ljuta“ i plaćanje pri odbacivanju kao opcija; za riichi „atamahane“ (jedan pobjednik pri odbacivanju); za Sečuan bez zamjene pločica.
- **UI je slab do srednji.** Nema modele protivnika, ne igra riichi napadački/obrambeno na stručnoj razini i ne računa potpune vjerojatnosti. Protiv nasumične osnove (60 igara po varijanti, mjesto UI-ja rotirano): pobjeđuje u ~52,8 % ruku kod riichija, ~29,1 % kod Hong Konga (s nasumičnim osnovama gotovo su sve ruke neriješene, a neriješeno ponavlja djelitelja, pa su igre jako duge; mjera je slaba) i ~71,3 % kod Sečuana (paritet = 25 %). Među UI-jevima igre su vrlo agresivne (~89 % ruku riichija završava pobjedom).
- Svi dugi tekstovi (atlas, pojmovnik, bilješke o bodovanju, tablice yaku za riichi/Hong Kong/Sečuan, nazivi i bilješke 8 rasporeda pasijansa) i sučelje prevedeni su na svih 8 jezika. Ostavljeno kakvo jest: polje „src“ kartica atlasa (naslovi s Wikipedije, citati) i japanski/kineski pojmovi (yaku na japanskom, riichi, dora itd.). Francuski, talijanski, španjolski, portugalski, njemački i mađarski prijevodi su automatski; terminologija mahjonga (osobito hu, de) zaslužuje pregled od izvornog govornika koji igra.
- Kod Hong Konga neriješeno zadržava djelitelja (uobičajeno pravilo): uz visok minimalni faan i pasivne protivnike igra može dugo trajati; smanjite minimalni faan ili odaberite „jedna ruka“.
- „Jedna ruka“ zaustavlja igru nakon prve ruke (ne nakon rotacije djelitelja).
- Francuski, talijanski, španjolski, portugalski, njemački i mađarski prijevodi napravljeni su bez provjere izvornih govornika.
- S fontovima bez kineskih glifova automatski prelazi na latinična slova; ako je otkrivanje pogrešno, koristite odabir u zaglavlju.

## Testovi (izvan paketa: `scratchpad/new/games_work/Mahjong-fara-frontiere/`)

Sažetak; naredbe i potpuni rezultati u izvješću `new/reports/Mahjong-fara-frontiere.md`. Pobjednička ruka (4 skupa + par, 7 parova, 13 siročadi) uspoređena s referentnom implementacijom grubom silom na tisućama ruku; tablica bodova riichija (111 ćelija) i riješeni primjeri s Wikipedije i sloperama; invarijanta broja pločica; ≥300 igara UI protiv UI-ja po varijanti bez pogrešaka; 1000 podjela pasijansa odigranih do prazne ploče; provjera da UI ne vidi skrivene informacije; provjera sučelja pomoću Playwright/Chromium (svi rasporedi, sve varijante, 8 jezika, 390 px).

## Neovisna revizija (sažetak)

Zasebna revizija (kod i testovi napisani neovisno o autoru mehanizma) ispravila je: skriveni/dodani kong ponuđen odmah nakon punga/chowa (bez izvučene pločice); kod Hong Konga „veliki vjetrovi“/„četiri četvorke“ sastavljeni samo od počasnih pločica bodovali su se s 10 umjesto 13 faan; „Savjet“ pasijansa mogao je zamrznuti sučelje na nekoliko sekundi (sada mali ukupni proračun); oštećeni podaci `localStorage` mogli su spriječiti pokretanje igre; kod Sečuana „oteta“ pločica konga (chankan) ostajala je izgubljena iz ruke; rumunjska oznaka „sângele curge“ → „bătălia de sânge“. Još neprovjereno: iscrtavanje u Firefoxu/Safariju bez kineskih fontova (testirano samo u Chromiumu, s CJK fontovima i bez njih) i prijevodi fr/it/es/pt/de bez izvornih govornika.

## Izvori

Pravila konzultirana za implementaciju i provjeru (članci s Wikipedije, bez kopiranja teksta): „Mahjong“, „Mahjong solitaire“, „Japanese mahjong“, „Japanese mahjong yaku“, „Japanese mahjong scoring rules“ (tablica bodova i riješeni primjeri), „Hong Kong mahjong“, „Sichuan mahjong“, „Mahjong Competition Rules“, „Taiwanese mahjong“, „American mahjong“; primjer izračuna fua (90 fu) s sloperama.com. Wikipedija može sadržavati pogreške ili regionalne razlike; kartice atlasa navode koja je varijanta odabrana.

## Pokretanje lokalno

Otvorite `index.html` u pregledniku (bez poslužitelja, bez instalacije). Za ponovnu izgradnju iz izvora: `node build_site.js` u radnoj mapi (skripta ne obavlja nikakve mrežne pozive).

## Licenca

MIT — vidi datoteku `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Sažetak

„Mahjong bez granica“ je HTML aplikacija izvan mreže u jednoj datoteci: atlas osam varijanti mahjonga, mahjong pasijans s osam vlastoručno nacrtanih rasporeda i podjelama izgrađenima unatrag (zajamčeno rješivima) te mahjong za četiri mjesta protiv triju heurističkih UI-ja u tri igrive varijante — japanski riichi, hongkonški i sečuanski. MCR, tajvanski, američki i za tri igrača (sanma) samo su u atlasu. Pločice su nacrtane kao SVG s automatskim zamjenskim prikazom latiničnim slovima kad nedostaju kineski glifovi. Sučelje je na rumunjskom, engleskom, francuskom, talijanskom, španjolskom, portugalskom, njemačkom i mađarskom; prevedeni su i svi dugi tekstovi (atlas, pojmovnik, bilješke o bodovanju). UI ne vara (vidi samo javne informacije i vlastitu ruku; izričita opcija za učenje „prikaži ruke UI-ja“ jedina je iznimka). Svaka aproksimacija pravila označena je s ⚠ u aplikaciji i u gornjoj tablici. Bez pristupa mreži, bez praćenja; stroga CSP. Licenca: MIT (vidi LICENSE).

## Nove značajke (v1.1.0)

- **Mrežni dvoboj pasijansa** („Mrežni dvoboj (ista ploča)“): oba igrača dobivaju istu ploču (isti seed i raspored) i rješavaju paralelno; svaki vidi napredak drugoga, a na kraju se rezultati uspoređuju. U dvoboju su savjeti, nova igra i nastavak onemogućeni, a lokalni zapis se ne dira. To nije mahjong za četiri igrača: toliko pasijans iskreno dopušta. Veza se uspostavlja izravno između dvaju preglednika (WebRTC), bez našeg poslužitelja: razmjenjujete dva teksta (offer/answer), kao tekst ili QR kod, putem bilo kojeg kanala po vašem izboru. Prema zadanim postavkama ne kontaktira se nijedan STUN poslužitelj; može se ručno unijeti u prozoru veze, samo ako to želite. Ako veza pukne, aplikacija to pokazuje i može nastaviti igru iz zapisnika poteza.
- **Glasovno čitanje kartica atlasa** (gumb „Slušaj“, FFF.tts).
- Zajednički komplet (core, label, bundle, qr, p2p, tts).
- Novi tekstovi su na svim jezicima aplikacije (uključujući hu/de gdje postoji i18n sustav); automatski prijevodi nisu provjereni od izvornih govornika.
- Testovi: `tests/fff-r8.test.mjs` (mreža blokirana, dva konteksta povezana kroz pravi dijalog, axe 0 prekršaja pri 1280 i 360 px).

## Povijest / Changelog

### 1.2.8 — 2026-10-23

- Ispravak: način Sečuan nije bio igriv — funkcija bodovanja (`evalSichuan`) pozivala je nedefiniranu funkciju (`LT`) i bacala `ReferenceError` čim bi se ruka procijenila. Ispravljeno; novi simulacijski test mehanizma (4 UI-ja, 3 pravila, rezultati očuvani).

### 1.2.7 — 2026-10-23

- Pohrana: ključevi sada nose prefiks aplikacije (`mahjong.*`); postojeći podaci automatski se migriraju pri pokretanju sa starog ključa/ključeva (`mjfb.*`), a starije sigurnosne kopije `.fff.json` i dalje se uvoze (fff-kit 1.2.0).
- Dijalozi: izvorni okviri `alert`/`confirm`/`prompt` zamijenjeni su pristupačnim, prevedenim dijalozima `FFF.dialog` (tipkovnica, zamka fokusa, Escape) s istim ponašanjem (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dodirne površine i minimalna veličina teksta.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 1.2.3 — 2026-10-22

brisanje statistike traži potvrdu u ugrađenom dijalogu kompleta (preveden na 8 jezika) umjesto u blokirajućem `window.confirm()`; vidljiv fokus tipkovnice; oznaka verzije je prava dodirna površina; test `tests/r9-confirm.test.mjs`. Tehnička oznaka sada navodi svih 8 jezika sučelja.

### 1.2.2 — 2026-10-22
- Pojmovnik: pojmovi „Wall / Dead wall“ i „Missing suit“ sada su prevedeni na sve jezike.

### 2026-10-19 (v1.2.1)
- Svi dugi tekstovi (atlas 8 varijanti, pojmovnik, bilješke o bodovanju, oko 90 stavki yaku, 8 rasporeda pasijansa) prevedeni su na fr, it, es, pt, de, hu; napomena „tekst na engleskom“ više se ne pojavljuje. Automatski prijevodi, nisu provjereni od izvornih govornika.

### 14. listopada 2026. (v1.1.0)
- Novo: mrežni dvoboj pasijansa (ista ploča), glasovno čitanje kartica, zajednički komplet, testovi.

- 1.0.0 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji
- **11. listopada 2026.** (krug 7) — automatsko spremanje i nastavak igre pasijansa (provjereno, 7 jezika, uključeno u tekst o privatnosti); testirano u pregledniku (potez → ponovno učitavanje → nastavak s istim brojem pločica; oštećeni zapis zanemaren); 0 pogrešaka, axe 0 prekršaja pri 1280×800 i 360×740.
- **11. listopada 2026.** — tipkovnički prečaci za pasijans (H / U ili Ctrl+Z / S) s objašnjenjem ispod ploče, gumb „Izbriši lokalnu statistiku“ u O aplikaciji (tekstovi na 7 jezika); hash CSP-a skripte preračunat; testirano (0 pogrešaka, 0 prekršaja CSP-a, axe-core 0 prekršaja pri 1280×800 i 360×740).
- **11. listopada 2026.** — poruka za stolom više ne kaže „Vi razmišlja…“ (kad je formalno na redu vi, ali radnju rješavaju ostali, pojavljuje se „Čeka se ostale igrače…“, na svih 7 jezika); brojač „Potezi“ pasijansa više se ne resetira pri miješanju (ima vlastiti brojač, zadržava se pri miješanju, smanjuje se pri poništavanju).
- Pristupačnost: traka kartica je u `nav` s odvojenim `tablist`, naslovi kartica Atlasa su `h2` (ispravan redoslijed naslova), widget podrške ima ulogu `complementary`; axe-core: 0 prekršaja pri 1280×800 i 360×740. Hash CSP-a skripte je preračunat. Aplikacija nema broj verzije.
