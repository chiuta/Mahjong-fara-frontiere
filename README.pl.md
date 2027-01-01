# Mahjong fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.2.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna; przegląd z 27.10.2026 uwzględniony (zob. CHANGELOG.md); ujednolicona lokalna gra wieloosobowa jest **planowana**, jeszcze niezaimplementowana · **Offline:** pełny (brak żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas wariantów madżonga, pasjans madżong z gwarantowanie rozwiązywalnymi rozdaniami oraz madżong dla 4 graczy przeciwko 3 AI (riichi, hongkoński, syczuański) — jeden plik HTML, offline, bez konta i bez sieci.

**Online:** https://chiuta.github.io/Mahjong-fara-frontiere/

![Mahjong fără frontiere: pasjans w układzie „Żaba”](screenshot.en.png)

## Czym to jest

Aplikacja w jednym pliku (`index.html`, ~263 KB) z serii „bez granic”. Ma cztery karty: **Atlas** (karty o 8 wariantach), **Graj** (gry), **Zasady i tabele** (tabele punktacji generowane prosto z kodu gry) oraz **O aplikacji**. Interfejs i wszystkie długie teksty są w 8 językach (rumuńskim, angielskim, francuskim, włoskim, hiszpańskim, portugalskim, niemieckim i węgierskim).

„Madżong” to termin ogólny. „Shanghai” to nazwa handlowa pasjansa z 1986 roku; tutaj gra nazywa się „Pasjans madżong” (komercyjnie znany jako „Shanghai”); w tytułach nie występuje żaden zastrzeżony znak towarowy.

## Funkcje (sprawdzone w kodzie i testami)

- **Pasjans madżong** z 8 układami narysowanymi przez autora (Płaski, Piramida, Krzyż, Żaba, Smok, Cytadela, Motyl, Wieża; 72–144 kafelki). Wolny kafelek = nic na nim ORAZ wolny z lewej lub z prawej strony. Kwiaty pasują do siebie nawzajem, pory roku pasują do siebie nawzajem. Rozdania są generowane **wstecz** (od pustej planszy), więc są rozwiązywalne; podpowiedź (weryfikowana albo certyfikatem generowania, gdy pozostałe kafelki wciąż mu odpowiadają, albo solwerem z niskim budżetem węzłów; w przeciwnym razie oznaczona jako „niezweryfikowana”), nieograniczone cofanie, tasowanie pozostałych kafelków (nadal rozwiązywalne), powtarzalny numer rozdania (seed), powiększenie, klawiatura.
- **Madżong dla 4 graczy (ty + 3 AI)** w trzech wariantach: **japońskie riichi**, **hongkoński** i **syczuański** (zob. tabela poniżej). Silnik reguł oddzielony od interfejsu: dobieranie, odrzucanie, pung/chow/kong (z legalnością sprawdzaną przez silnik), wygrana 4 zestawy + para, 7 par, 13 sierot, punktacja, remisy, rotacja rozdającego.
- **Riichi:** riichi, ippatsu, dora/ura-dora/aka, furiten (własne, tymczasowe, po riichi), kuikae, chankan, rinshan, przerwanie rozdania przy dziewięciu kafelkach końcowych, remisy specjalne (cztery wiatry, cztery kany, cztery riichi), nagashi mangan, płatność za tenpai, honba i pałeczki riichi; 42 wpisy w tabeli yaku/yakuman/bonusów; fu i han → punkty.
- **Hongkong:** 136 lub 144 kafelki, kwiaty i pory roku z kafelkami zastępczymi, konfigurowalny minimalny faan (0–5), limit (8/10/13), opcjonalnie siedem par, dwa tryby płatności przy odrzuceniu.
- **Syczuan:** 108 kafelków, brakujący kolor, bez chow, wielokrotne wygrane („krwawa bitwa”, opcjonalnie), kong przez dołożenie tylko natychmiast po dobraniu czwartego kafelka (reguła MIL), kongi płatne natychmiast, kary za wyczerpanie muru.
- **Dydaktyczne AI** (heurystyczne: shanten, pozostałe kafelki, obrona; bez LLM). **Nie oszukuje**: decyduje wyłącznie na podstawie informacji publicznych + własnej ręki; przetestowane. Wyraźny wyjątek: opcja „Pokaż ręce AI (tylko do nauki)”.
- Podpowiedź AI do twojego ruchu (oznaczona jako heurystyka, nie werdykt), szybkość AI, długość (jedno rozdanie / 4 / 8 rotacji).
- Kafelki rysowane w niestandardowym SVG (kółka, bambusy, znaki 一…九, wiatry 東南西北, smoki 中發白, kwiaty, pory roku) z **automatycznym wykrywaniem** brakujących chińskich glifów i **zastępnikiem w literach łacińskich** (można go też wybrać ręcznie w nagłówku).
- Motyw ciemny/jasny, pełna obsługa klawiatury (strzałki, Enter/Spacja), komunikaty dla czytników ekranu, obszary dotykowe ≥ 44 px, `prefers-reduced-motion`, 390 px bez przewijania poziomego.
- Proste statystyki, zapisywane lokalnie, tylko w twojej przeglądarce; na karcie **O aplikacji** przycisk „Wyczyść lokalne statystyki” je usuwa (z potwierdzeniem).
- **Skróty pasjansa** (gdy fokus jest na planszy): `H` podpowiedź, `U` lub `Ctrl+Z` cofnięcie, `S` tasowanie, oprócz strzałek i Enter/Spacji; lista pojawia się pod planszą, w 8 językach.
- **Gra w pasjansa jest zapisywana automatycznie** (po każdym ruchu, cofnięciu lub tasowaniu) i można ją wznowić z karty **Graj** przyciskiem „↻ Kontynuuj zapisaną grę”, w 8 językach. Zapis jest weryfikowany przy odczycie (istniejący układ, kompletne pary, spójna historia); uszkodzone dane są ignorowane. „Wyczyść lokalne statystyki” czyści również zapisaną grę.

## Warianty

| Wariant | Grywalny? | ⚠ Przybliżenia (w skrócie; pełna lista w aplikacji) |
|---|---|---|
| Pasjans madżong | tak | własne układy; poniżej 144 kafelków używany jest podzbiór par; gwarancja rozwiązywalności dotyczy rozdania i tasowań, nie każdego ruchu; podpowiedź jest weryfikowana tylko certyfikatem lub gdy solwer (z niskim budżetem) skończy pracę |
| Japońskie riichi | tak | bez podwójnego/potrójnego ronu (pierwszeństwo dla najbliższego gracza), bez pao, renhou, chankan na zakryty kong, uma/oka i „nagłej śmierci”; renchan bez agari-yame; kazoe yakuman aktywne; brak lokalnych yaku |
| Hongkong | tak | tabela faan → punkty („pół-ostra”) i tryby płatności są udokumentowanym wyborem; brakuje: wygranej z podwójnym kongiem i natychmiastowej wygranej z 7 kwiatami; jeden zwycięzca przy odrzuceniu |
| Syczuan | tak | bez wymiany 3 kafelków; brakujący kolor jest jawny; „świnia kwiatowa” płaci 48 dzielone po równo (źródło nie mówi komu); uproszczone kary |
| MCR (oficjalny chiński) | tylko atlas | — |
| Madżong tajwański (16 kafelków) | tylko atlas | — |
| Madżong amerykański | tylko atlas | roczna karta nie jest odtworzona |
| Sanma (3 graczy, Japonia) | tylko atlas | — |

## Podręcznik użytkownika

1. Otwórz `index.html` (lub stronę Online). Wybierz język, motyw i, jeśli kafelki wyglądają dziwnie, „Symbole kafelków”.
2. Karta **Atlas**: czytaj karty (zasady w skrócie, co nie jest wierne, źródła); „▶ Graj” przenosi do gry.
3. Karta **Graj**: wybierz grę, ustaw opcje (układ / długość / minimalny faan itd., opcjonalny seed) i naciśnij „▶ Start”.
4. **Pasjans:** naciśnij dwa identyczne wolne kafelki (lub przesuń kursor strzałkami i naciśnij Enter). „Podpowiedź” zaznacza parę; „Cofnij” wraca o ruch; „Tasuj” generuje na nowo pozostałe pozycje, gdy nie ma już ruchów.
5. **Stół z AI:** gdy jest twoja kolej, naciśnij kafelek w ręce, aby go odrzucić. Przy riichi naciśnij „Riichi”, potem zaznaczony kafelek. Gdy AI odrzuci kafelek, który cię interesuje, pojawią się przyciski Ron / Pung / Chow / Kong / Pass. „Podpowiedź AI” pokazuje, co zrobiłoby AI. Na koniec rozdania zobaczysz yaku/faan/fan i zmiany wyniku.
6. Karta **Zasady i tabele** zawiera tabele yaku, faan i fan dokładnie takie, jak w kodzie, glosariusz i przewodnik po kafelkach.

## Prywatność i sieć

Nic nie opuszcza przeglądarki: brak fetch/XHR, brak telemetrii, brak zewnętrznych czcionek ani skryptów (CSP `default-src 'none'`, skrypt dozwolony tylko po haszu). Używany jest `localStorage` (język, motyw, opcje, statystyki, gra w pasjansa w toku) w `try/catch`; aplikacja działa również bez niego. Jedynymi zewnętrznymi odnośnikami są przyciski wsparcia Buy Me a Coffee w stopce (`rel="noopener"`).

## Ograniczenia i ostrzeżenia

- **To nie jest pełny produkt turniejowy.** Każdy wariant ma przybliżenia ⚠ (tabela powyżej i karty w aplikacji). Zasady regionalne się różnią: dla Hongkongu zaimplementowano tabelę „pół-ostrą” i płatność przy odrzuceniu jako opcję; dla riichi „atamahane” (jeden zwycięzca przy odrzuceniu); dla Syczuanu brak wymiany kafelków.
- **AI jest słabe do średniego.** Nie ma modeli przeciwników, nie gra riichi ofensywnie/defensywnie na poziomie eksperckim i nie oblicza pełnych prawdopodobieństw. Wobec losowej bazy odniesienia (60 gier na wariant, miejsce AI rotowane): wygrywa ~52,8% rozdań w riichi, ~29,1% w Hongkongu (przy losowych bazach prawie wszystkie rozdania to remisy, a remis powtarza rozdającego, więc gry są bardzo długie; miara jest słaba) i ~71,3% w Syczuanie (parytet = 25%). Między AI gry są bardzo agresywne (~89% rozdań riichi kończy się wygraną).
- Wszystkie długie teksty (atlas, glosariusz, uwagi o punktacji, tabele yaku riichi/Hongkong/Syczuan, nazwy i uwagi 8 układów pasjansa) oraz interfejs są przetłumaczone na wszystkie 8 języków. Pozostawione bez zmian: pole „src” kart atlasu (tytuły z Wikipedii, cytaty) oraz terminy japońskie/chińskie (yaku po japońsku, riichi, dora itd.). Tłumaczenia francuskie, włoskie, hiszpańskie, portugalskie, niemieckie i węgierskie są automatyczne; terminologia madżongowa (zwłaszcza hu, de) zasługuje na przegląd przez rodzimego gracza.
- W Hongkongu remis zachowuje rozdającego (zwykła reguła): przy wysokim minimalnym faanie i biernych przeciwnikach gra może trwać bardzo długo; obniż minimalny faan lub wybierz „jedno rozdanie”.
- „Jedno rozdanie” zatrzymuje grę po pierwszym rozdaniu (nie po rotacji rozdającego).
- Tłumaczenia francuskie, włoskie, hiszpańskie, portugalskie, niemieckie i węgierskie wykonano bez weryfikacji przez rodzimych użytkowników języka.
- Przy czcionkach bez chińskich glifów aplikacja automatycznie przełącza się na litery łacińskie; jeśli wykrywanie jest błędne, użyj selektora w nagłówku.

## Testy (poza pakietem: `scratchpad/new/games_work/Mahjong-fara-frontiere/`)

Podsumowanie; polecenia i pełne wyniki w raporcie `new/reports/Mahjong-fara-frontiere.md`. Ręka wygrywająca (4 zestawy + para, 7 par, 13 sierot) porównana z referencyjną implementacją siłową na tysiącach rąk; tabela punktów riichi (111 komórek) i przykłady rozwiązane z Wikipedii i sloperama; niezmiennik liczby kafelków; ≥300 gier AI-vs-AI na wariant bez błędów; 1000 rozdań pasjansa odtworzonych do pustej planszy; kontrola, że AI nie widzi ukrytych informacji; kontrola interfejsu w Playwright/Chromium (wszystkie układy, wszystkie warianty, 8 języków, 390 px).

## Niezależny audyt (podsumowanie)

Osobny audyt (kod i testy napisane niezależnie od autora silnika) naprawił: zakryty/dołożony kong oferowany natychmiast po pungu/chow (bez dobranego kafelka); w Hongkongu „wielkie wiatry”/„cztery kwadry” złożone wyłącznie z honorów były punktowane 10 zamiast 13 faan; „Podpowiedź” pasjansa mogła zamrozić interfejs na kilka sekund (teraz mały łączny budżet); uszkodzone dane `localStorage` mogły uniemożliwić start gry; w Syczuanie kafelek „zrabowanego” kongu (chankan) pozostawał utracony z ręki; rumuńska etykieta „sângele curge” → „bătălia de sânge”. Wciąż niezweryfikowane: renderowanie w Firefoksie/Safari bez chińskich czcionek (testowano tylko w Chromium, z czcionkami CJK i bez nich) oraz tłumaczenia fr/it/es/pt/de bez rodzimych użytkowników języka.

## Źródła

Zasady konsultowane przy implementacji i weryfikacji (artykuły z Wikipedii, bez kopiowania tekstu): „Mahjong”, „Mahjong solitaire”, „Japanese mahjong”, „Japanese mahjong yaku”, „Japanese mahjong scoring rules” (tabela punktów i przykłady rozwiązane), „Hong Kong mahjong”, „Sichuan mahjong”, „Mahjong Competition Rules”, „Taiwanese mahjong”, „American mahjong”; przykład obliczenia fu (90 fu) z sloperama.com. Wikipedia może zawierać błędy lub różnice regionalne; karty atlasu mówią, który wariant wybrano.

## Uruchamianie lokalne

Otwórz `index.html` w przeglądarce (bez serwera, bez instalacji). Aby przebudować ze źródeł: `node build_site.js` w folderze roboczym (skrypt nie wykonuje żadnych wywołań sieciowych).

## Licencja

MIT — zob. plik `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Podsumowanie po polsku

„Madżong bez granic” to aplikacja HTML w jednym pliku, działająca offline: atlas ośmiu wariantów madżonga, pasjans madżong z ośmioma samodzielnie narysowanymi układami i rozdaniami konstruowanymi wstecz (gwarantowanie rozwiązywalnymi) oraz madżong na cztery miejsca przeciwko trzem heurystycznym AI w trzech grywalnych wariantach — japońskie riichi, hongkoński i syczuański. MCR, tajwański, amerykański i trzyosobowy (sanma) są tylko w atlasie. Kafelki są rysowane jako SVG z automatycznym zastępnikiem w literach łacińskich, gdy brakuje chińskich glifów. Interfejs jest po rumuńsku, angielsku, francusku, włosku, hiszpańsku, portugalsku, niemiecku i węgiersku; wszystkie długie teksty (atlas, glosariusz, uwagi o punktacji) są również przetłumaczone. AI nie oszukuje (widzi tylko informacje publiczne i własną rękę; jedynym wyjątkiem jest wyraźna opcja nauki „pokaż ręce AI”). Każde przybliżenie reguł jest oznaczone ⚠ w aplikacji i w powyższej tabeli. Brak dostępu do sieci, brak śledzenia; ścisłe CSP. Licencja: MIT (zob. LICENSE).

## Nowe funkcje (v1.1.0)

- **Sieciowy pojedynek w pasjansa** („Pojedynek sieciowy (ta sama plansza)”): obaj gracze dostają tę samą planszę (ten sam seed i układ) i rozwiązują równolegle; każdy widzi postęp drugiego, a na końcu wyniki są porównywane. W pojedynku podpowiedzi, nowa gra i wznowienie są wyłączone, a lokalny zapis nie jest ruszany. To nie jest madżong dla czterech graczy: tyle pasjans uczciwie pozwala. Połączenie jest nawiązywane bezpośrednio między dwiema przeglądarkami (WebRTC), bez naszego serwera: wymieniacie dwa teksty (oferta/odpowiedź), jako tekst lub kod QR, dowolnym wybranym kanałem. Domyślnie nie jest kontaktowany żaden serwer STUN; można go wpisać ręcznie w oknie połączenia, tylko jeśli chcesz. Jeśli łącze się zerwie, aplikacja to pokaże i może wznowić grę z dziennika ruchów.
- **Głosowe odczytywanie kart atlasu** (przycisk „Słuchaj”, FFF.tts).
- Wspólny zestaw (core, label, bundle, qr, p2p, tts).
- Nowe teksty są we wszystkich językach aplikacji (w tym hu/de tam, gdzie istnieje system i18n); tłumaczenia automatyczne nie są weryfikowane przez rodzimych użytkowników języka.
- Testy: `tests/fff-r8.test.mjs` (sieć zablokowana, dwa konteksty połączone przez prawdziwe okno dialogowe, axe 0 naruszeń przy 1280 i 360 px).

## Historia / Changelog

### 1.2.8 — 2026-10-23

- Poprawka: tryb Syczuan był niegrywalny — funkcja punktacji (`evalSichuan`) wywoływała niezdefiniowaną funkcję (`LT`) i rzucała `ReferenceError` przy ocenie rozdania. Naprawiono; nowy test symulacyjny silnika (4 AI, 3 zasady, wyniki zachowane).

### 1.2.7 — 2026-10-23

- Pamięć: klucze mają teraz prefiks aplikacji (`mahjong.*`); istniejące dane są automatycznie migrowane przy starcie ze starych kluczy (`mjfb.*`), a starsze kopie zapasowe `.fff.json` nadal się importują (fff-kit 1.2.0).
- Okna dialogowe: natywne okna `alert`/`confirm`/`prompt` zastąpiono dostępnymi, przetłumaczonymi dialogami `FFF.dialog` (klawiatura, pułapka fokusu, Escape) o tym samym zachowaniu (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: obszary dotykowe i minimalny rozmiar tekstu.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

### 1.2.3 — 2026-10-22

wyczyszczenie statystyk prosi o potwierdzenie w wbudowanym dialogu zestawu (przetłumaczonym na 8 języków) zamiast blokującego `window.confirm()`; widoczny fokus klawiatury; etykieta wersji jest właściwym obszarem dotykowym; test `tests/r9-confirm.test.mjs`. Etykieta techniczna wymienia teraz wszystkie 8 języków interfejsu.

### 1.2.2 — 2026-10-22
- Glosariusz: terminy „Mur / Martwy mur” i „Brakujący kolor” są teraz przetłumaczone na wszystkie języki.

### 2026-10-19 (v1.2.1)
- Wszystkie długie teksty (atlas 8 wariantów, glosariusz, uwagi o punktacji, około 90 wpisów yaku, 8 układów pasjansa) są przetłumaczone na fr, it, es, pt, de, hu; uwaga „tekst po angielsku” już się nie pojawia. Tłumaczenia automatyczne, niezweryfikowane przez rodzimych użytkowników języka.

### 14 października 2026 (v1.1.0)
- Nowość: sieciowy pojedynek w pasjansa (ta sama plansza), głosowe odczytywanie kart, wspólny zestaw, testy.

- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji
- **11 października 2026** (runda 7) — automatyczne zapisywanie i wznawianie gry w pasjansa (zweryfikowane, 7 języków, ujęte w tekście o prywatności); przetestowane w przeglądarce (ruch → przeładowanie → wznowienie z tą samą liczbą kafelków; uszkodzony zapis zignorowany); 0 błędów, axe 0 naruszeń przy 1280×800 i 360×740.
- **11 października 2026** — skróty klawiszowe pasjansa (H / U lub Ctrl+Z / S) z objaśnieniem pod planszą, przycisk „Wyczyść lokalne statystyki” w sekcji O aplikacji (teksty w 7 językach); hasz CSP skryptu przeliczony; przetestowane (0 błędów, 0 naruszeń CSP, axe-core 0 naruszeń przy 1280×800 i 360×740).
- **11 października 2026** — komunikat przy stole nie mówi już „Ty myśli…” (gdy formalnie jest twoja kolej, ale akcję rozstrzygają inni, pojawia się „Oczekiwanie na pozostałych graczy…”, we wszystkich 7 językach); licznik „Ruchy” pasjansa nie zeruje się już przy tasowaniu (ma własny licznik, zachowywany przy tasowaniu, zmniejszany przy cofnięciu).
- Dostępność: pasek kart jest w `nav` z oddzielnym `tablist`, tytuły kart Atlasu są `h2` (poprawna kolejność nagłówków), widżet wsparcia ma rolę `complementary`; axe-core: 0 naruszeń przy 1280×800 i 360×740. Hasz CSP skryptu został przeliczony. Aplikacja nie ma numeru wersji.
