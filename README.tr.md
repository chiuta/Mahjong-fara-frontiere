# Mahjong fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.3 · **Son güncelleme:** 22 Kasım 2026

**Durum:** kararlı; 2026-10-27 tarihli inceleme uygulandı (bkz. CHANGELOG.md); birleşik yerel çok oyunculu mod **planlanmıştır**, henüz uygulanmamıştır · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Rumence, İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce (PT), Almanca, Macarca**

Mahjong varyantlarının bir atlası, çözülebilirliği garanti edilmiş dağıtımlara sahip mahjong solitaire ve 3 yapay zekâya karşı 4 oyunculu mahjong (riichi, Hong Kong, Sichuan) — tek bir HTML dosyası, çevrimdışı, hesapsız ve ağsız.

**Canlı:** https://chiuta.github.io/Mahjong-fara-frontiere/

![Mahjong fără frontiere: "Kurbağa" yerleşiminde solitaire](screenshot.en.png)

## Nedir

"Sınırsız" serisinden tek dosyalı bir uygulama (`index.html`, ~263 KB). Dört sekmesi vardır: **Atlas** (8 varyant üzerine kartlar), **Oyna** (oyunlar), **Kurallar ve tablolar** (puanlama tabloları doğrudan oyunun kodundan üretilir) ve **Hakkında**. Arayüz ve tüm uzun metinler 8 dildedir (Rumence, İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce, Almanca ve Macarca).

"Mahjong" genel bir terimdir. "Shanghai", 1986 tarihli bir solitaire oyununun ticari adıdır; burada oyuna "Mahjong solitaire" (ticari olarak "Shanghai" olarak bilinir) denir; başlıklarda hiçbir tescilli marka yer almaz.

## Özellikler (kodda ve testlerle doğrulanmıştır)

- Yazar tarafından çizilmiş 8 yerleşimli **mahjong solitaire** (Düz, Piramit, Haç, Kurbağa, Ejderha, Kale, Kelebek, Kule; 72–144 taş). Serbest taş = üstünde hiçbir şey yok VE solu veya sağı serbest. Çiçekler birbiriyle, mevsimler birbiriyle eşleşir. Dağıtımlar **tersten** (boş tahtadan) üretilir, dolayısıyla çözülebilirdir; ipucu (kalan taşlar hâlâ üretim sertifikasına uygunsa sertifikayla, aksi hâlde düşük düğüm bütçeli bir çözücüyle doğrulanır; yoksa "doğrulanmamış" olarak işaretlenir), sınırsız geri alma, kalan taşların karıştırılması (yine çözülebilir), yeniden üretilebilir dağıtım numarası (tohum), yakınlaştırma, klavye.
- Üç varyantta **4 oyunculu mahjong (siz + 3 yapay zekâ)**: **Japon riichi**, **Hong Kong** ve **Sichuan** (aşağıdaki tabloya bakın). Arayüzden ayrı kural motoru: çekme, atma, pung/chow/kong (yasallık motor tarafından denetlenir), 4 set + çift ile kazanma, 7 çift, 13 yetim, puanlama, beraberlikler, krupiye (dealer) dönüşü.
- **Riichi:** riichi, ippatsu, dora/ura-dora/aka, furiten (kendi, geçici, riichi sonrası), kuikae, chankan, rinshan, dokuz uç taşla iptal edilen beraberlik, özel beraberlikler (dört rüzgâr, dört kan, dört riichi), nagashi mangan, tenpai ödemesi, honba ve riichi çubukları; yaku/yakuman/bonus tablosunda 42 kayıt; fu ve han → puan.
- **Hong Kong:** 136 veya 144 taş, yedek taşlı çiçekler ve mevsimler, ayarlanabilir asgari faan (0–5), sınır (8/10/13), isteğe bağlı yedi çift, atılan taşta iki ödeme biçimi.
- **Sichuan:** 108 taş, eksik takım, chow yok, çoklu kazanma ("kanlı savaş", isteğe bağlı), eklemeli kong yalnızca dördüncü taş çekildikten hemen sonra (MIL kuralı), kong'lar anında ödenir, tükenme beraberliği cezaları.
- **Öğretici yapay zekâ** (sezgisel: shanten, kalan taşlar, savunma; LLM yok). **Hile yapmaz**: yalnızca herkese açık bilgilere + kendi eline göre karar verir; test edilmiştir. Açık istisna: "Yapay zekâ ellerini göster (yalnızca öğrenmek için)" seçeneği.
- Hamleniz için yapay zekâ ipucu (hüküm değil, sezgisel olarak işaretlenmiştir), yapay zekâ hızı, uzunluk (tek el / 4 / 8 dönüş).
- Özel SVG ile çizilmiş taşlar (daireler, bambu, karakterler 一…九, rüzgârlar 東南西北, ejderhalar 中發白, çiçekler, mevsimler); eksik Çince glifler **otomatik algılanır** ve **Latin harfli yedek gösterime** geçilir (başlıktan elle de seçilebilir).
- Koyu/açık tema, tam klavye desteği (oklar, Enter/Boşluk), ekran okuyucular için duyurular, ≥ 44 px dokunma hedefleri, `prefers-reduced-motion`, yatay kaydırma olmadan 390 px.
- Basit istatistikler, yerel olarak, yalnızca tarayıcınızda saklanır; **Hakkında** sekmesindeki "Yerel istatistikleri temizle" düğmesi bunları (onayla) kaldırır.
- **Solitaire kısayolları** (odak tahtadayken): oklar ve Enter/Boşluk'a ek olarak `H` ipucu, `U` veya `Ctrl+Z` geri alma, `S` karıştırma; liste tahtanın altında, 8 dilde görünür.
- **Solitaire oyunu otomatik olarak kaydedilir** (her hamle, geri alma veya karıştırmadan sonra) ve **Oyna** sekmesinden "↻ Kayıtlı oyuna devam et" düğmesiyle, 8 dilde sürdürülebilir. Kayıt okunurken doğrulanır (mevcut yerleşim, tam çiftler, tutarlı geçmiş); bozuk veriler yok sayılır. "Yerel istatistikleri temizle" kayıtlı oyunu da temizler.

## Varyantlar

| Varyant | Oynanabilir mi? | ⚠ Yaklaşıklıklar (kısaca; tam liste uygulamada) |
|---|---|---|
| Mahjong solitaire | evet | kendi yerleşimleri; 144 taştan azında çiftlerin bir alt kümesi kullanılır; çözülebilirlik garantisi dağıtım ve karıştırmalar içindir, her hamle için değildir; ipucu yalnızca sertifikayla veya (düşük bütçeli) çözücü bitirdiğinde doğrulanır |
| Japon riichi | evet | çifte/üçlü ron yok (en yakın oyuncuya öncelik), pao, renhou, gizli kong üzerinde chankan, uma/oka ve "ani ölüm" yok; agari-yame olmadan renchan; kazoe yakuman etkin; yerel yaku yok |
| Hong Kong | evet | faan → puan tablosu ("yarı acı") ve ödeme biçimleri belgelenmiş bir tercihtir; eksik olanlar: çifte kong ile kazanma ve 7 çiçekle anında kazanma; atılan taşta tek kazanan |
| Sichuan | evet | 3 taşlık değişim yok; eksik takım herkese açık; "çiçek domuzu" eşit bölünmüş 48 öder (kaynak kime olduğunu belirtmez); basitleştirilmiş cezalar |
| MCR (resmî Çin) | yalnızca atlas | — |
| Tayvan mahjongu (16 taş) | yalnızca atlas | — |
| Amerikan mahjongu | yalnızca atlas | yıllık kart çoğaltılmamıştır |
| Sanma (3 oyunculu, Japonya) | yalnızca atlas | — |

## Kullanım kılavuzu

1. `index.html` dosyasını (veya Canlı sayfayı) açın. Dili, temayı ve taşlar tuhaf görünüyorsa "Taş simgeleri" seçeneğini belirleyin.
2. **Atlas** sekmesi: kartları okuyun (kısaca kurallar, nelerin aslına uygun olmadığı, kaynaklar); "▶ Oyna" sizi oyuna götürür.
3. **Oyna** sekmesi: oyunu seçin, seçenekleri ayarlayın (yerleşim / uzunluk / asgari faan vb., isteğe bağlı tohum) ve "▶ Başlat"a basın.
4. **Solitaire:** iki özdeş serbest taşa basın (veya imleci oklarla hareket ettirip Enter'a basın). "İpucu" bir çifti işaretler; "Geri al" geri gider; "Karıştır" hamle kalmadığında kalan konumları yeniden üretir.
5. **Yapay zekâlı masa:** sıra sizdeyken atmak için elinizdeki bir taşa basın. Riichi için "Riichi"ye, ardından işaretli bir taşa basın. Bir yapay zekâ ilgilendiğiniz bir taşı attığında Ron / Pung / Chow / Kong / Pas düğmeleri belirir. "Yapay zekâ ipucu" yapay zekânın ne yapacağını gösterir. Bir elin sonunda yaku/faan/fan ve puan değişimlerini görürsünüz.
6. **Kurallar ve tablolar** sekmesi, yaku, faan ve fan tablolarını kodda olduğu gibi, sözlüğü ve taş kılavuzunu içerir.

## Gizlilik ve ağ

Tarayıcıdan hiçbir şey çıkmaz: fetch/XHR yok, telemetri yok, harici yazı tipi veya betik yok (CSP `default-src 'none'`, betiğe yalnızca karma (hash) ile izin verilir). `localStorage` (dil, tema, seçenekler, istatistikler, devam eden solitaire oyunu) `try/catch` içinde kullanılır; uygulama onsuz da çalışır. Tek harici bağlantılar, alt bilgideki Buy Me a Coffee destek düğmeleridir (`rel="noopener"`).

## Sınırlar ve uyarılar

- **Eksiksiz bir turnuva ürünü değildir.** Her varyantın ⚠ yaklaşıklıkları vardır (yukarıdaki tablo ve uygulamadaki kartlar). Bölgesel kurallar farklıdır: Hong Kong için "yarı acı" tablo ve seçenek olarak atılan taş üzerinden ödeme uygulandı; riichi için "atamahane" (atılan taşta tek kazanan); Sichuan için taş değişimi yok.
- **Yapay zekâ zayıf-orta düzeydedir.** Rakip modelleri yoktur, riichi'yi uzman düzeyinde hücum/savunma olarak oynamaz ve tam olasılıkları hesaplamaz. Rastgele bir taban çizgisine karşı (varyant başına 60 oyun, yapay zekânın oturduğu yer döndürülerek): riichi'de ellerin ~%52,8'ini, Hong Kong'da ~%29,1'ini (rastgele taban çizgileriyle neredeyse tüm eller beraberlikle biter ve beraberlik krupiyeyi yineler, bu yüzden oyunlar çok uzundur; ölçü zayıftır) ve Sichuan'da ~%71,3'ünü kazanır (eşitlik = %25). Yapay zekâlar arasında oyunlar çok saldırgandır (riichi ellerinin ~%89'u kazanmayla biter).
- Tüm uzun metinler (atlas, sözlük, puanlama notları, riichi/Hong Kong/Sichuan yaku tabloları, 8 solitaire yerleşiminin adları ve notları) ve arayüz 8 dilin tümüne çevrilmiştir. Olduğu gibi bırakılanlar: atlas sayfalarının "src" alanı (Wikipedia başlıkları, alıntılar) ve Japonca/Çince terimler (Japonca yaku, riichi, dora vb.). Fransızca, İtalyanca, İspanyolca, Portekizce, Almanca ve Macarca çeviriler otomatiktir; mahjong terminolojisi (özellikle hu, de) anadili konuşan bir oyuncu tarafından gözden geçirilmeyi hak eder.
- Hong Kong'da beraberlik krupiyeyi korur (olağan bir kural): yüksek asgari faan ve pasif rakiplerle oyun uzun sürebilir; asgari faanı düşürün veya "tek el"i seçin.
- "Tek el", oyunu ilk elden sonra durdurur (krupiye dönüşünden sonra değil).
- Fransızca, İtalyanca, İspanyolca, Portekizce, Almanca ve Macarca çeviriler anadili konuşanlarca doğrulanmadan yapılmıştır.
- Çince glifleri olmayan yazı tipleriyle otomatik olarak Latin harflerine geçer; algılama yanlışsa başlıktaki seçiciyi kullanın.

## Testler (paketin dışında: `scratchpad/new/games_work/Mahjong-fara-frontiere/`)

Özet; komutlar ve tam sonuçlar `new/reports/Mahjong-fara-frontiere.md` raporunda. Kazanan el (4 set + çift, 7 çift, 13 yetim), binlerce elde kaba kuvvet referans uygulamasıyla karşılaştırıldı; riichi puan tablosu (111 hücre) ve Wikipedia ile sloperama'dan işlenmiş örnekler; taş sayısı değişmezi; varyant başına ≥300 yapay zekâ-yapay zekâ oyunu hatasız; boş tahtaya kadar yeniden oynatılan 1000 solitaire dağıtımı; yapay zekânın gizli bilgiyi görmediğinin denetimi; arayüzün Playwright/Chromium denetimi (tüm yerleşimler, tüm varyantlar, 8 dil, 390 px).

## Bağımsız denetim (özet)

Ayrı bir denetim (motorun yazarından bağımsız yazılmış kod ve testler) şunları düzeltti: bir pung/chow'dan hemen sonra (çekilmiş taş olmadan) önerilen gizli/eklemeli kong; Hong Kong'da yalnızca onur taşlarından oluşan "büyük rüzgârlar"/"dört dörtlü" 13 yerine 10 faan olarak puanlanıyordu; solitaire "İpucu" arayüzü birkaç saniye dondurabiliyordu (artık küçük bir toplam bütçe var); bozuk `localStorage` verileri oyunun başlamasını engelleyebiliyordu; Sichuan'da "soyulan" bir kong taşı (chankan) elden kayıp kalıyordu; Rumence "sângele curge" etiketi → "bătălia de sânge". Hâlâ doğrulanmamış olanlar: Çince yazı tipleri olmadan Firefox/Safari'de çizim (yalnızca Chromium'da, CJK yazı tipleriyle ve onlarsız test edildi) ve anadili konuşanlar olmadan fr/it/es/pt/de çevirileri.

## Kaynaklar

Uygulama ve doğrulama için başvurulan kurallar (Wikipedia maddeleri, metin kopyalanmadan): "Mahjong", "Mahjong solitaire", "Japanese mahjong", "Japanese mahjong yaku", "Japanese mahjong scoring rules" (puan tablosu ve işlenmiş örnekler), "Hong Kong mahjong", "Sichuan mahjong", "Mahjong Competition Rules", "Taiwanese mahjong", "American mahjong"; fu hesabı örneği (90 fu) sloperama.com'dan. Wikipedia hatalar veya bölgesel farklar içerebilir; atlas kartları hangi varyantın seçildiğini belirtir.

## Yerelde çalıştırma

`index.html` dosyasını bir tarayıcıda açın (sunucu yok, kurulum yok). Kaynaklardan yeniden derlemek için: çalışma klasöründe `node build_site.js` (betik ağ çağrısı yapmaz).

## Lisans

MIT — `LICENSE` dosyasına bakın.

## Yazar

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## İngilizce özet

“Sınırsız Mahjong”, tek dosyalı, çevrimdışı bir HTML uygulamasıdır: sekiz mahjong varyantının atlası, kendi çizdiği sekiz yerleşime ve tersten kurulmuş (çözülebilirliği garantili) dağıtımlara sahip bir mahjong solitaire ve üç oynanabilir varyantta — Japon riichi, Hong Kong ve Sichuan — üç sezgisel yapay zekâya karşı dört kişilik mahjong. MCR, Tayvan, Amerikan ve üç oyunculu (sanma) yalnızca atlastadır. Taşlar SVG olarak çizilir; Çince glifler eksik olduğunda otomatik Latin harfli yedeğe geçilir. Arayüz Rumence, İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce, Almanca ve Macarcadır; tüm uzun metinler (atlas, sözlük, puanlama notları) de çevrilmiştir. Yapay zekâ hile yapmaz (yalnızca herkese açık bilgileri ve kendi elini görür; açık bir "yapay zekâ ellerini göster" öğrenme seçeneği tek istisnadır). Her kural yaklaşıklığı uygulamada ve yukarıdaki tabloda ⚠ ile işaretlidir. Ağ erişimi yok, izleme yok; sıkı CSP. Lisans: MIT (bkz. LICENSE).

## Yeni özellikler (v1.1.0)

- **Ağ üzerinden solitaire düellosu** ("Ağ düellosu (aynı tahta)"): her iki oyuncu da aynı tahtayı (aynı tohum ve yerleşim) alır ve paralel çözer; her biri diğerinin ilerlemesini görür ve sonunda sonuçlar karşılaştırılır. Düelloda ipuçları, yeni oyun ve devam etme devre dışıdır, yerel kayda dokunulmaz. Dört oyunculu Mahjong değildir: solitaire dürüstçe ancak bu kadarına izin verir. Bağlantı doğrudan iki tarayıcı arasında kurulur (WebRTC), bizim sunucumuz olmadan: seçtiğiniz herhangi bir kanaldan metin veya QR kodu olarak iki metin (offer/answer) değiş tokuş edersiniz. Varsayılan olarak hiçbir STUN sunucusuyla iletişim kurulmaz; yalnızca isterseniz bağlantı penceresinde elle bir tane girilebilir. Bağlantı koparsa uygulama bunu gösterir ve oyunu hamle günlüğünden sürdürebilir.
- **Atlas kartlarının sesli okunması** ("Dinle" düğmesi, FFF.tts).
- Ortak takım (core, label, bundle, qr, p2p, tts).
- Yeni metinler uygulamanın tüm dillerindedir (bir i18n sistemi olan yerlerde hu/de dahil); otomatik çeviriler anadili konuşanlarca doğrulanmamıştır.
- Testler: `tests/fff-r8.test.mjs` (ağ engellenmiş, gerçek iletişim kutusuyla bağlanan iki bağlam, 1280 ve 360 px'de axe 0 ihlal).

## Geçmiş / Değişiklik günlüğü

### 1.2.8 — 2026-10-23

- Düzeltme: Sichuan modu oynanamıyordu — puanlama işlevi (`evalSichuan`) tanımsız bir işlevi (`LT`) çağırıyor ve bir el değerlendirilir değerlendirilmez `ReferenceError` fırlatıyordu. Düzeltildi; yeni motor simülasyon testi (4 yapay zekâ, 3 kural, puanlar korunur).

### 1.2.7 — 2026-10-23

- Depolama: anahtarlar artık uygulama önekini taşır (`mahjong.*`); mevcut veriler başlangıçta eski anahtar(lar)dan (`mjfb.*`) otomatik olarak taşınır ve eski `.fff.json` yedekleri hâlâ içe aktarılır (fff-kit 1.2.0).
- İletişim kutuları: yerel `alert`/`confirm`/`prompt` kutuları, aynı davranışa sahip erişilebilir, çevrilmiş `FFF.dialog` iletişim kutularıyla (klavye, odak tuzağı, Escape) değiştirildi (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama korsanlığına (clickjacking) karşı koruma.

### 1.2.3 — 2026-10-22

istatistiklerin temizlenmesi, engelleyici `window.confirm()` yerine takımın satır içi iletişim kutusunda (8 dile çevrilmiş) onay ister; görünür klavye odağı; sürüm etiketi düzgün bir dokunma hedefidir; test `tests/r9-confirm.test.mjs`. Teknik etiket artık 8 arayüz dilinin tümünü listeler.

### 1.2.2 — 2026-10-22
- Sözlük: "Duvar / Ölü duvar" ve "Eksik takım" terimleri artık tüm dillere çevrilmiştir.

### 2026-10-19 (v1.2.1)
- Tüm uzun metinler (8 varyantlık atlas, sözlük, puanlama notları, yaklaşık 90 yaku kaydı, 8 solitaire yerleşimi) fr, it, es, pt, de, hu dillerine çevrildi; "metin İngilizce" notu artık görünmüyor. Otomatik çeviriler, anadili konuşanlarca doğrulanmamıştır.

### 14 Ekim 2026 (v1.1.0)
- Yeni: ağ üzerinden solitaire düellosu (aynı tahta), kartların sesli okunması, ortak takım, testler.

- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir
- **11 Ekim 2026** (7. tur) — solitaire oyununun otomatik kaydedilmesi ve sürdürülmesi (doğrulanmış, 7 dil, gizlilik metnine dahil); tarayıcıda test edildi (hamle → yeniden yükleme → aynı taş sayısıyla sürdürme; bozuk kayıt yok sayılır); 0 hata, 1280×800 ve 360×740'ta axe 0 ihlal.
- **11 Ekim 2026** — solitaire için klavye kısayolları (H / U veya Ctrl+Z / S) ve tahtanın altında açıklama, Hakkında'da "Yerel istatistikleri temizle" düğmesi (7 dilde metinler); betiğin CSP karması yeniden hesaplandı; test edildi (0 hata, 0 CSP ihlali, 1280×800 ve 360×740'ta axe-core 0 ihlal).
- **11 Ekim 2026** — masadaki mesaj artık "You is thinking…" demiyor (resmî sıra sizdeyken ama eylemi diğerleri çözümlüyorsa "Diğer oyuncular bekleniyor…" görünür, 7 dilin hepsinde); solitaire "Hamle" sayacı karıştırmada artık sıfırlanmıyor (kendi sayacı var, karıştırmada korunur, geri almada azalır).
- Erişilebilirlik: sekme çubuğu bir `nav` içinde, ayrı bir `tablist` ile; Atlas kart başlıkları `h2` (doğru başlık sırası), destek aracı `complementary` rolüne sahip; axe-core: 1280×800 ve 360×740'ta 0 ihlal. Betiğin CSP karması yeniden hesaplandı. Uygulamanın sürüm numarası yoktur.
