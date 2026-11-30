# Mahjong fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.2.3 · **Soñki yañartma:** 22 noyabr 2026

**Vaziyet:** sabit; 2026-10-27 tarihli teşkerüv tatbiq etildi (bak. CHANGELOG.md); birleştirilgen yerli çoq oyunçılı rejim **planlaştırılğan**, ağır tatbiq etilmegen · **Oflayn:** tam (tarmaq istekleri yoq)

Interfeys tilleri: **Romanca, İnglizce, Fransızca, İtalyanca, İspanca, Portugalca (PT), Almanca, Macarca**

Mahjong çeşitlerinin atlası, çezilüvi kafilleştirilgen paylaştırmalı mahjong solitaire ve 3 suniy zekâğa qarşı 4 oyunçılı mahjong (riichi, Hong Kong, Sichuan) — bir HTML dosyası, oflayn, hesapsız ve tarmaqsız.

**Canlı:** https://chiuta.github.io/Mahjong-fara-frontiere/

![Mahjong fără frontiere: "Qurbağa" yerleşuvinde solitaire](screenshot.en.png)

## Bu ne

"Sıñırsız" serisinden bir dosyalı tatbiq (`index.html`, ~263 KB). Onuñ dört sekmesi bar: **Atlas** (8 çeşit aqqında kartlar), **Oyna** (oyunlar), **Qaideler ve tablolar** (oyunnıñ kodundan toğrudan-toğru yaratılğan sayı tabloları) ve **Aqqında**. Interfeys ve bütün uzun metinler 8 tilde (Romanca, İnglizce, Fransızca, İtalyanca, İspanca, Portugalca, Almanca ve Macarca).

"Mahjong" umumiy bir terminlir. "Shanghai" 1986 senesindeki bir solitaire oyunınıñ ticaret adıdır; mında oyun "Mahjong solitaire" (ticaret cihetinden "Shanghai" olaraq belli) dep atlandırıla; serlevalarda hiç bir tescilli marka körsetilmey.

## Imkânlar (kodda ve testlerle teşkerilgen)

- Müellif tarafından çizilgen 8 yerleşüvli **mahjong solitaire** (Tüz, Piramida, Haç, Qurbağa, Ejderha, Qala, Kepenek, Qule; 72–144 taş). Serbest taş = üstünde hiç bir şey yoq VE soly yaki sağı serbest. Çiçeklerniñ biri-biri ile, mevsimlerniñ de biri-biri ile eşleşüvi. Paylaştırmalar **tersine** (boş taxtadan) yaratıla, şuña köre çezile; ipucu (qalğan taşlar yaratılış şahadetnamesine hâlâ uyğun olsa, şahadetname ile, yoqsa az düğüm bütçeli çezici ile teşkerile; aksi halde "teşkerilmegen" olaraq işaretlene), sıñırsız keri alma, qalğan taşlarnıñ qarıştırılması (yine çezilüvli), tekrarlanıp olğan paylaştırma numerası (tohum), yaqınlaştırma, klaviatura.
- Üç çeşitte **4 oyunçılı mahjong (siz + 3 suniy zekâ)**: **Yapon riichi**, **Hong Kong** ve **Sichuan** (aşağıdaki tablogâ baqıñız). Interfeysten ayrı qaide motoru: taş çekme, taş atma, pung/chow/kong (qanuniyligi motor tarafından teşkerile), 4 set + çift ile ğalebe, 7 çift, 13 yetim, sayı sayma, beraberlikler, dağıtıcınıñ aylanuvı.
- **Riichi:** riichi, ippatsu, dora/ura-dora/aka, furiten (öz, muvaqqat, riichiden soñra), kuikae, chankan, rinshan, doquz uç taşnen bozulğan beraberlik, hususiy beraberlikler (dört yel, dört kan, dört riichi), nagashi mangan, tenpai töleme, honba ve riichi çöpleri; yaku/yakuman/bonus tablosında 42 yazı; fu ve han → sayı.
- **Hong Kong:** 136 yaki 144 taş, almaştırıcı taşlı çiçekler ve mevsimler, ayarlanuvçı asgariy faan (0–5), had (8/10/13), isteğe bağlı yedi çift, atılğan taşta eki töleme usulü.
- **Sichuan:** 108 taş, eksik tür, chow yoq, çoq ğalebe ("qanlı cenk", isteğe bağlı), qoşma kong yalnızca dördünci taş çekilgenden soñ derhal (MIL qaidesi), kong'lar derhal tölene, tükenüv beraberligi cezaları.
- **Telim suniy zekâ** (evristik: shanten, qalğan taşlar, mudafaa; LLM yoq). **Aldatmay**: yalnızca açıq malümatqa + öz eline köre qarar bere; sınalğan. Açıq istisna: "Suniy zekâ ellerini köster (yalnızca öğrenmek içün)" seçimi.
- Hamleñiz içün suniy zekâ ipucu (evristik olaraq işaretlengen, hüküm degil), suniy zekâ sür'ati, uzunlıq (bir el / 4 / 8 aylanuv).
- Hususiy SVG ile çizilgen taşlar (daireler, bambuk, işaretler 一…九, yeller 東南西北, ejderhalar 中發白, çiçekler, mevsimler); eksik Çin glifleri **özbaşına añlanıla** ve **Latin armiyetli ihtiyat körünişke** keçile (başlıqtan qolnen de seçilip olur).
- Qara/açıq tema, tam klaviatura desteği (oqlar, Enter/Boşluq), ekran oquyıcıları içün haberler, ≥ 44 px temas hedefleri, `prefers-reduced-motion`, ufqiy kaydırmasız 390 px.
- Basit istatistika yerli olaraq, yalnızca brauzeriñizde saqlana; **Aqqında** sekmesindeki "Yerli istatistikanı sil" tuğması olarnı (tasdıqnen) kaldıra.
- **Solitaire qısqa yolları** (odaq taxtada olğanda): oqlar ve Enter/Boşluqqa ilâveten `H` ipucu, `U` yaki `Ctrl+Z` keri alma, `S` qarıştırma; tizim taxtanıñ altında, 8 tilde körüne.
- **Solitaire oyunı özbaşına saqlana** (er bir hamle, keri alma yaki qarıştırmadan soñ) ve **Oyna** sekmesinden "↻ Saqlanğan oyunnı devam ettir" tuğması ile, 8 tilde devam ettirilip olur. Saqlama oqulğanda teşkerile (mevcut yerleşüv, tam çiftler, tutarlı tarih); bozuq malümat itibarğa alınmay. "Yerli istatistikanı sil" saqlanğan oyunnı da sile.

## Çeşitler

| Çeşit | Oynalıp olamı? | ⚠ Yaqınlaştırmalar (qısqası; tam tizim tatbiqta) |
|---|---|---|
| Mahjong solitaire | ey | öz yerleşüvleri; 144 taştan az olğanda çiftlerniñ bir alt kümesi qullanıla; çezilüv kafilleti paylaştırma ve qarıştırmalar içün, er bir hamle içün degil; ipucu yalnızca şahadetname ile yaki (az bütçeli) çezici bitirgende teşkerile |
| Yapon riichi | ey | çift/üç ron yoq (eñ yaqın oyunçığa ögünlik), pao, renhou, gizli kong üzerinde chankan, uma/oka ve "ani ölüm" yoq; agari-yame olmadan renchan; kazoe yakuman faal; yerli yaku yoq |
| Hong Kong | ey | faan → sayı tablosı ("yarım acı") ve töleme usulleri belgelengen bir tercihtir; eksikleri: eki kong ile ğalebe ve 7 çiçek ile ani ğalebe; atılğan taşta bir ğalip |
| Sichuan | ey | 3 taşlıq almaşuv yoq; eksik tür açıq; "çiçek doñuzı" teñ bölünip 48 töley (menba kimge olğanını aytmay); sadeleştirilgen cezalar |
| MCR (resmiy Çin) | yalnızca atlas | — |
| Tayvan mahjongı (16 taş) | yalnızca atlas | — |
| Amerikan mahjongı | yalnızca atlas | senelik kart kötüre alınmay |
| Sanma (3 oyunçılı, Yaponiya) | yalnızca atlas | — |

## Qullanıcı rehberi

1. `index.html` dosyasını (yaki Canlı saifeni) açıñız. Tilni, temanı ve taşlar acayip körünse "Taş işaretleri"ni seçiñiz.
2. **Atlas** sekmesi: kartlarnı oquñız (qısqası ile qaideler, aslına uyğun olmağan şeyler, menbalar); "▶ Oyna" sizni oyunğa alıp bara.
3. **Oyna** sekmesi: oyunnı seçiñiz, seçimlerni ayarlañız (yerleşüv / uzunlıq / asgariy faan ve ilh., isteğe bağlı tohum) ve "▶ Başla"ğa basıñız.
4. **Solitaire:** eki bir kibi serbest taşqa basıñız (yaki imleçni oqlarnen ketirip Enter'ge basıñız). "Ipucu" bir çiftni işaretley; "Keri al" keri kete; "Qarıştır" hamle qalmağanda qalğan yerlerni yañıdan yarata.
5. **Suniy zekâlı masa:** sıra sizde olğanda atmaq içün elñizdeki bir taşqa basıñız. Riichi içün "Riichi"ge, soñra işaretlengen bir taşqa basıñız. Bir suniy zekâ sizni qızıqtırğan bir taşnı atqanda Ron / Pung / Chow / Kong / Pas tuğmaları peyda ola. "Suniy zekâ ipucu" suniy zekânıñ ne yapacağını köstere. Elniñ soñunda yaku/faan/fan ve sayı deñişimlerini körersiñiz.
6. **Qaideler ve tablolar** sekmesinde yaku, faan ve fan tabloları kodda neki kibi, lüğat ve taş rehberi bar.

## Mahremiyet ve tarmaq

Brauzerden hiç bir şey çıqmay: fetch/XHR yoq, telemetriya yoq, haricî yazı türleri yaki skriptler yoq (CSP `default-src 'none'`, skriptke yalnızca hash ile izin berile). `localStorage` (til, tema, seçimler, istatistika, devam etken solitaire oyunı) `try/catch` içinde qullanıla; tatbiq onsız da işley. Yalnızca haricî bağlantılar altbilgidaki Buy Me a Coffee destek tuğmalarıdır (`rel="noopener"`).

## Çeklemeler ve ihtarlar

- **Tam bir musabaqa mahsulı degil.** Er çeşitniñ ⚠ yaqınlaştırmaları bar (yuqarıdaki tablo ve tatbiqtaki kartlar). Bölgeviy qaideler farqlı: Hong Kong içün "yarım acı" tablo ve seçim olaraq atılğan taşta töleme tatbiq etildi; riichi içün "atamahane" (atılğan taşta bir ğalip); Sichuan içün taş almaşuvı yoq.
- **Suniy zekâ zayıf-orta seviyededir.** Rakip modelleri yoq, riichi'ni mahir seviyesinde hücum/mudafaa olaraq oynamay ve tam ihtimallerni esaplamay. Tesadüfiy bir esas çizgige qarşı (er çeşit içün 60 oyun, suniy zekânıñ oturğan yeri aylandırılıp): riichi'de ellerniñ ~%52,8'ini, Hong Kong'da ~%29,1'ini (tesadüfiy esas çizgilerde deyerli bütün eller beraberlikle bite ve beraberlik dağıtıcını tekrarlay, şuña köre oyunlar pek uzun; ölçü zayıf) ve Sichuan'da ~%71,3'ünü qazana (beraberlik = %25). Suniy zekâlar arasında oyunlar pek hücumcı (riichi ellerniñ ~%89'u ğalebe ile bite).
- Bütün uzun metinler (atlas, lüğat, sayı sayma notları, riichi/Hong Kong/Sichuan yaku tabloları, 8 solitaire yerleşüviniñ adları ve notları) ve interfeys 8 tilniñ erbirine tercime etilgen. Olğanı kibi qaldırılğanlar: atlas yaprağınıñ "src" saası (Vikipediya serlevaları, iqtibaslar) ve Yapon/Çin terminleri (Yaponca yaku, riichi, dora ve ilh.). Fransızca, İtalyanca, İspanca, Portugalca, Almanca ve Macarca tercimeler avtomatik; mahjong terminologiyası (bilhassa hu, de) ana tilli bir oyunçı tarafından közden keçirilmege layıq.
- Hong Kong'da beraberlik dağıtıcını saqlay (adetiy bir qaide): yüksek asgariy faan ve pasiv rakiplernen oyun uzun devam etip olur; asgariy faanı aşağı tüşüriñiz yaki "bir el"ni seçiñiz.
- "Bir el" oyunnı birinci elden soñ toqtata (dağıtıcı aylanuvından soñ degil).
- Fransızca, İtalyanca, İspanca, Portugalca, Almanca ve Macarca tercimeler ana tilli kişiler tarafından teşkerilmesiz yapıldı.
- Çin glifleri olmağan yazı türleri ile Latin armiyetlerine özbaşına keçile; añlav yañlış olsa, başlıqtaki seçiciden faydalanıñız.

## Testler (pakettan tış: `scratchpad/new/games_work/Mahjong-fara-frontiere/`)

Hulâsa; komandalar ve tam netice `new/reports/Mahjong-fara-frontiere.md` raportında. Ğalip el (4 set + çift, 7 çift, 13 yetim) minglerce elde qaba quvvet esas tatbiqı ile muqayese etildi; riichi sayı tablosı (111 hüce) ve Vikipediya ile sloperama'dan işlengen misaller; taş sayısı deñişmeziği; er çeşit içün ≥300 suniy zekâ-suniy zekâ oyunı hatasız; boş taxtağa qadar tekrar oynatılğan 1000 solitaire paylaştırması; suniy zekânıñ gizli malümatnı körmegeniniñ teşkerüvi; interfeysniñ Playwright/Chromium teşkerüvi (bütün yerleşüvler, bütün çeşitler, 8 til, 390 px).

## Musteqil denetleme (hulâsa)

Ayrı bir denetleme (motor müellifinden musteqil yazılğan kod ve testler) şunı tüzetti: pung/chow'dan derhal soñra (çekilgen taşsız) teklif etilgen gizli/qoşma kong; Hong Kong'da yalnızca şeref taşlarından ibaret "büyük yeller"/"dört dörtlik" 13 degil 10 faan olaraq sayıldı; solitaire "Ipucu" interfeysni birkaç saniyege doñdurıp ola edi (şimdi kiçik bir umumiy bütçe bar); bozuq `localStorage` malümatı oyunnıñ başlanuvını toqtatıp ola edi; Sichuan'da "soyulğan" kong taşı (chankan) elden yoqalğan olıp qala edi; Romanca "sângele curge" yaprağı → "bătălia de sânge". Hâlâ teşkerilmegenler: Çin yazı türlerisiz Firefox/Safari'de çizim (yalnızca Chromium'da, CJK yazı türleri ile ve olarsız sınaldı) ve ana tilli kişilersiz fr/it/es/pt/de tercimeleri.

## Menbalar

Tatbiq ve teşkerüv içün baqılğan qaideler (Vikipediya maqaleleri, metin kötürilmesiz): "Mahjong", "Mahjong solitaire", "Japanese mahjong", "Japanese mahjong yaku", "Japanese mahjong scoring rules" (sayı tablosı ve işlengen misaller), "Hong Kong mahjong", "Sichuan mahjong", "Mahjong Competition Rules", "Taiwanese mahjong", "American mahjong"; fu esaplav misali (90 fu) sloperama.com'dan. Vikipediyada hatalar yaki bölgeviy farqlar ola bilir; atlas kartları qaysı çeşit seçilgenini köstere.

## Yerlide çalıştırma

`index.html` dosyasını brauzerde açıñız (server yoq, quruv yoq). Menbalardan yañıdan yığmaq içün: çalışma papkasında `node build_site.js` (skript tarmaq çağırışı yapmay).

## Lisenziya

MIT — `LICENSE` dosyasına baqıñız.

## Müellif

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## İnglizce hulâsa

“Sıñırsız Mahjong” bir dosyalı, oflayn HTML tatbiqıdır: sekiz mahjong çeşitiniñ atlası, öz çizgen sekiz yerleşüvli ve tersine qurulğan (çezilüvi kafilleştirilgen) paylaştırmalı mahjong solitaire ve üç oynalıp olğan çeşitte — Yapon riichi, Hong Kong ve Sichuan — üç evristik suniy zekâğa qarşı dört kişilik mahjong. MCR, Tayvan, Amerikan ve üç oyunçılı (sanma) yalnızca atlastadır. Taşlar SVG olaraq çizile; Çin glifleri eksik olğanda özbaşına Latin armiyetli ihtiyat körünişke keçile. Interfeys Romanca, İnglizce, Fransızca, İtalyanca, İspanca, Portugalca, Almanca ve Macarcadır; bütün uzun metinler (atlas, lüğat, sayı sayma notları) de tercime etilgen. Suniy zekâ aldatmay (yalnızca açıq malümatnı ve öz elini köre; açıq "suniy zekâ ellerini köster" öğrenüv seçimi yegane istisnadır). Er qaide yaqınlaştırması tatbiqta ve yuqarıdaki tabloda ⚠ ile işaretlengen. Tarmaq irişimi yoq, izlenüv yoq; qatiy CSP. Lisenziya: MIT (bak. LICENSE).

## Yañı imkânlar (v1.1.0)

- **Tarmaq solitaire düeli** ("Tarmaq düeli (aynı taxta)"): eki oyunçı da aynı taxtanı (aynı tohum ve yerleşüv) ala ve paralel çezeler; er biri digeriniñ ilerlevini köre ve soñunda neticeler muqayese etile. Düelde ipuçları, yañı oyun ve devam ettirüv işlemey, yerli saqlamağa tokunılmay. Bu dört oyunçılı Mahjong degil: solitaire daqiqatan şunı kafi kere. Bağlantı eki brauzer arasında toğrudan-toğru (WebRTC) qurula, bizim serverimizsiz: seçken er qanalnen eki metin (offer/answer) metin yaki QR kod olaraq almaşasıñız. Ögünlik olaraq hiç bir STUN serveri ile bağlanılmay; yalnızca isteseñiz bağlantı penceresinde qolnen biri kirsetilip olur. Bağlantı üzülse tatbiq bunı köstere ve oyunnı hamle jurnalından devam ettirip ola.
- **Atlas kartlarınıñ sesli oquluvı** ("Dinle" tuğması, FFF.tts).
- Umumiy takım (core, label, bundle, qr, p2p, tts).
- Yañı metinler tatbiqnıñ bütün tillerinde (i18n sistemi olğan yerde hu/de daqil); avtomatik tercimeler ana tilli kişiler tarafından teşkerilmegen.
- Testler: `tests/fff-r8.test.mjs` (tarmaq bloklanğan, aqiqiy diyalog ile bağlanğan eki context, 1280 ve 360 px'de axe 0 ihlal).

## Tarih / Deñişiklikler jurnalı

### 1.2.8 — 2026-10-23

- Tüzetme: Sichuan rejimi oynalmay edi — sayı sayma funktsiyası (`evalSichuan`) tanımsız bir funktsiyanı (`LT`) çağıra ve el deperlendirilgen kibi `ReferenceError` ata edi. Tüzetildi; yañı motor simulyatsiya testi (4 suniy zekâ, 3 qaide, sayılar saqlana).

### 1.2.7 — 2026-10-23

- Saqlama: açarlar endi tatbiq ögekini taşıy (`mahjong.*`); mevcut malümat başlanğıçta eski açar(lar)dan (`mjfb.*`) özbaşına köçirile ve eski `.fff.json` yedekleri hâlâ ithal etile (fff-kit 1.2.0).
- Diyaloglar: yerli `alert`/`confirm`/`prompt` qutuları aynı davranışlı, irişilir, tercime etilgen `FFF.dialog` diyalogları (klaviatura, odaq tuzağı, Escape) ile almaştırıldı (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: temas hedefleri ve asgariy metin ölçüsi.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: 600 000 tekrarlı PBKDF2, clickjacking'ge qarşı qorçalav.

### 1.2.3 — 2026-10-22

istatistikanıñ silinüvi blokirlevci `window.confirm()` yerine takımnıñ satır içi diyalogında (8 tilge tercime etilgen) tasdıq soray; körünüvli klaviatura odağı; versiya yaprağı doğru bir temas hedefidir; test `tests/r9-confirm.test.mjs`. Texnik yaprağı endi 8 interfeys tiliniñ erbirini köstere.

### 1.2.2 — 2026-10-22
- Lüğat: "Divar / Ölü divar" ve "Eksik tür" terminleri endi bütün tillerge tercime etilgen.

### 2026-10-19 (v1.2.1)
- Bütün uzun metinler (8 çeşitli atlas, lüğat, sayı sayma notları, takriben 90 yaku yazısı, 8 solitaire yerleşüvi) fr, it, es, pt, de, hu tillerine tercime etildi; "metin İnglizce" notası endi körünmey. Avtomatik tercimeler, ana tilli kişiler tarafından teşkerilmegen.

### 14 oktâbr 2026 (v1.1.0)
- Yañı: tarmaq solitaire düeli (aynı taxta), kartlarnıñ sesli oquluvı, umumiy takım, testler.

- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihi tatbiqta kösterile
- **11 oktâbr 2026** (7-nci tur) — solitaire oyunınıñ özbaşına saqlanuvı ve devam ettirilüvi (teşkerilgen, 7 til, mahremiyet metnine daqil); brauzerde sınaldı (hamle → tekrar yüklev → aynı taş sayısı ile devam; bozuq saqlama itibarğa alınmay); 0 hata, 1280×800 ve 360×740'ta axe 0 ihlal.
- **11 oktâbr 2026** — solitaire içün klaviatura qısqa yolları (H / U yaki Ctrl+Z / S) taxtanıñ altında izaat ile, Aqqında'da "Yerli istatistikanı sil" tuğması (7 tilde metinler); skriptniñ CSP hash'ı yañıdan esaplandı; sınaldı (0 hata, 0 CSP ihlali, 1280×800 ve 360×740'ta axe-core 0 ihlal).
- **11 oktâbr 2026** — masadaki haber endi "You is thinking…" demey (resmiy sıra sizde olıp da areketni digerleri çezgende "Digeri oyunçılar beklene…" peyda ola, 7 tiliñ erbirinde); solitaire "Hamleler" sayğıcı endi qarıştırmada sıfırlanmay (öz sayğıcı bar, qarıştırmada saqlana, keri almada azala).
- Irişilirlik: sekme çubuğı bir `nav` içinde, ayrı `tablist` ile; Atlas kart serlevaları `h2` (doğru serleva sırası), destek vidjeti `complementary` rolüne saip; axe-core: 1280×800 ve 360×740'ta 0 ihlal. Skriptniñ CSP hash'ı yañıdan esaplandı. Tatbiqnıñ versiya numerası yoq.
