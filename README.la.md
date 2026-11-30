# Mahjong fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.2.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis; recensio die 2026-10-27 peracta est (vide CHANGELOG.md); certamen locale unificatum plurium lusorum **destinatum** est, nondum effectum · **Sine rete:** plene (nullae petitiones ad rete)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas varietatum mahjong, solitarium mahjong cum distributionibus quae certe solvi possunt, et mahjong quattuor lusorum contra 3 IA (riichi, Hong Kong, Sichuan) — unum fasciculum HTML, sine rete, sine ratione et sine ulla conexione ad rete.

**In directo:** https://chiuta.github.io/Mahjong-fara-frontiere/

![Mahjong fără frontiere: solitarium in dispositione "Rana"](screenshot.en.png)

## Quid sit

Applicatio ex uno fasciculo (`index.html`, ~263 KB) ex serie "sine finibus". Quattuor tabulas habet: **Atlas** (schedae de 8 varietatibus), **Ludere** (ludi), **Regulae et tabulae** (tabulae computandi punctorum ex ipso ludi codice generatae) et **De nobis**. Interfacies et omnes textus longi in 8 linguis sunt (Romanica, Anglica, Gallica, Italica, Hispanica, Lusitana, Germanica et Hungarica).

"Mahjong" vocabulum generale est. "Shanghai" nomen mercatorium ludi solitarii anni 1986 est; hic ludus "Mahjong solitarium" appellatur (commercialiter "Shanghai" notum); nulla nota mercatoria registrata in titulis apparet.

## Functiones (in codice et probationibus comprobatae)

- **Mahjong solitarium** cum 8 dispositionibus ab auctore delineatis (Plana, Pyramis, Crux, Rana, Draco, Arx, Papilio, Turris; 72–144 tesserae). Tessera libera = nihil supra eam ET libera a sinistra vel a dextra. Flores inter se congruunt, tempora anni inter se congruunt. Distributiones **retro** generantur (a tabula vacua), itaque solvi possunt; monitio (comprobata vel certificato generationis, cum tesserae reliquae adhuc id servant, vel solutore cum parvo nodorum modo; alioquin "non comprobata" notatur), reversio sine fine, permixtio tesserarum reliquarum (adhuc solubilium), numerus distributionis repetibilis (semen), dilatatio, tabulae clavium.
- **Mahjong quattuor lusorum (tu + 3 IA)** in tribus varietatibus: **riichi Iaponicum**, **Hong Kong** et **Sichuan** (vide tabulam infra). Machina regularum ab interfacie separata: sumptio, abiectio, pung/chow/kong (legitimitate a machina comprobata), victoria 4 ordines + par, 7 paria, 13 orphani, computatio punctorum, ludi irriti, rotatio dominantis.
- **Riichi:** riichi, ippatsu, dora/ura-dora/aka, furiten (proprium, temporarium, post riichi), kuikae, chankan, rinshan, ludus irritus novem terminalium, ludi irriti speciales (quattuor venti, quattuor kan, quattuor riichi), nagashi mangan, solutio tenpai, honba et bacilla riichi; 42 introitus in tabula yaku/yakuman/bonus; fu et han → puncta.
- **Hong Kong:** 136 vel 144 tesserae, flores et tempora anni cum tesseris substitutis, faan minimum configurabile (0–5), terminus (8/10/13), septem paria optionalia, duo modi solutionis in abiectione.
- **Sichuan:** 108 tesserae, genus deficiens, sine chow, victoriae multiplices ("pugna cruenta", optionalis), kong per additionem solum statim post quartam tesseram sumptam (regula MIL), kong statim soluti, poenae pro ludo irrito exhausto.
- **IA didactica** (heuristica: shanten, tesserae reliquae, defensio; sine LLM). **Non fraudat**: decernit solum ex informationibus publicis + manu sua; probatum. Exceptio expressa: optio "Ostende manus IA (ad discendum tantum)".
- Monitio IA pro tuo motu (ut heuristica notata, non ut sententia), celeritas IA, longitudo (una manus / 4 / 8 rotationes).
- Tesserae in SVG proprio pictae (circuli, bambusae, characteres 一…九, venti 東南西北, dracones 中發白, flores, tempora anni), cum **detectione automatica** glyphorum Sinicorum deficientium et **subsidio litterarum Latinarum** (etiam manu ex capite eligi potest).
- Thema obscurum/clarum, plena tabularum clavium auxilia (sagittae, Enter/Space), nuntiationes pro lectoribus scaenae, areae tactiles ≥ 44 px, `prefers-reduced-motion`, 390 px sine volutatione horizontali.
- Statistica simplex, localiter servata, in navigatro tuo tantum; in tabula **De nobis** bottone "Dele statisticam localem" removetur (cum confirmatione).
- **Compendia solitarii** (cum foco in tabula): `H` monitio, `U` vel `Ctrl+Z` reversio, `S` permixtio, praeter sagittas et Enter/Space; index sub tabula apparet, in 8 linguis.
- **Ludus solitarii automatice servatur** (post quemque motum, reversionem vel permixtionem) et ex tabula **Ludere** bottone "↻ Continua ludum servatum" resumi potest, in 8 linguis. Servatum in lectione validatur (dispositio exstans, paria completa, historia cohaerens); data corrupta neglegentur. "Dele statisticam localem" etiam ludum servatum delet.

## Varietates

| Varietas | Lusibilis? | ⚠ Approximationes (breviter; index plenus in applicatione) |
|---|---|---|
| Mahjong solitarium | ita | dispositiones propriae; sub 144 tesseras pars parium adhibetur; garantia solubilitatis pro distributione et permixtionibus valet, non pro omni motu; monitio comprobatur solum certificato vel cum solutor (parvo modo) finitur |
| Riichi Iaponicum | ita | nullum ron duplex/triplex (prioritas proximo lusori), nullum pao, renhou, chankan in kan occulto, uma/oka et "mors repentina"; renchan sine agari-yame; kazoe yakuman activum; nulla yaku localia |
| Hong Kong | ita | tabula faan → puncta ("semi-acris") et modi solutionis electio documentata sunt; desunt: victoria cum kong duplici et victoria instantanea cum 7 floribus; unus victor in abiectione |
| Sichuan | ita | nulla permutatio trium tesserarum; genus deficiens publicum est; "sus floris" 48 aequaliter divisa solvit (fons non dicit cui); poenae simplificatae |
| MCR (Sinicum officiale) | solum atlas | — |
| Mahjong Taiwanense (16 tesserae) | solum atlas | — |
| Mahjong Americanum | solum atlas | charta annua non reproducitur |
| Sanma (3 lusores, Iaponia) | solum atlas | — |

## Manuale usoris

1. Aperi `index.html` (vel paginam In directo). Lingua, thema et, si tesserae mirae videntur, "Signa tesserarum" elige.
2. Tabula **Atlas**: lege schedas (regulae breviter, quid non fidele sit, fontes); "▶ Ludere" te ad ludum ducit.
3. Tabula **Ludere**: ludum elige, optiones constitue (dispositio / longitudo / faan minimum etc., semen optionale) et preme "▶ Incipe".
4. **Solitarium:** preme duas tesseras liberas easdem (vel cursorem sagittis move et Enter preme). "Monitio" par notat; "Reverte" retro it; "Permisce" reliquas positiones regenerat cum motus non iam sunt.
5. **Mensa cum IA:** cum tua vices est, tesseram in manu tua preme ut abiciatur. Pro riichi preme "Riichi", deinde tesseram notatam. Cum IA tesseram quae te movet abicit, bottones Ron / Pung / Chow / Kong / Praetermitte apparent. "Monitio IA" ostendit quid IA faceret. In fine manus yaku/faan/fan et mutationes puncti vides.
6. Tabula **Regulae et tabulae** tabulas yaku, faan et fan exacte ut in codice sunt continet, glossarium et ducem tesserarum.

## Secretum et rete

Nihil navigatrum relinquit: nulla fetch/XHR, nulla telemetria, nullae fontes vel scripta externa (CSP `default-src 'none'`, scriptum solum per hash permissum). `localStorage` adhibetur (lingua, thema, optiones, statistica, ludus solitarii in cursu) in `try/catch`; applicatio etiam sine eo operatur. Solae nexus externi sunt bottones auxilii Buy Me a Coffee in pede paginae (`rel="noopener"`).

## Limites et monita

- **Non est productum certaminum completum.** Quaeque varietas ⚠ approximationes habet (tabula supra et schedae in applicatione). Regulae regionales differunt: pro Hong Kong tabula "semi-acris" et solutio in abiectione ut optio effectae sunt; pro riichi, "atamahane" (unus victor in abiectione); pro Sichuan, nulla permutatio tesserarum.
- **IA debilis-ad-mediocris est.** Nullos modos adversariorum habet, riichi non offensive/defensive gradu periti ludit et probabilitates plenas non computat. Contra basim fortuitam (60 ludi per varietatem, sede IA rotata): vincit ~52,8% manuum in riichi, ~29,1% in Hong Kong (cum basibus fortuitis fere omnes manus irritae sunt, et ludus irritus dominantem repetit, itaque ludi longissimi sunt; mensura debilis est) et ~71,3% in Sichuan (paritas = 25%). Inter IA ludi sunt vehementissimi (~89% manuum riichi victoria finiuntur).
- Omnes textus longi (atlas, glossarium, notae computationis, tabulae yaku riichi/Hong Kong/Sichuan, nomina et notae 8 dispositionum solitarii) et interfacies in omnes 8 linguas translati sunt. Ut sunt relicta: campus "src" schedarum atlantis (tituli Wikipediae, citationes) et termini Iaponici/Sinici (yaku Iaponice, riichi, dora etc.). Translationes Gallica, Italica, Hispanica, Lusitana, Germanica et Hungarica automaticae sunt; terminologia mahjong (praesertim hu, de) recensionem a lusore natali meretur.
- In Hong Kong, ludus irritus dominantem servat (regula usitata): cum faan minimum alto et adversariis passivis ludus diu durare potest; faan minimum minue vel "unam manum" elige.
- "Una manus" ludum post primam manum sistit (non post rotationem dominantis).
- Translationes Gallica, Italica, Hispanica, Lusitana, Germanica et Hungarica sine verificatione a loquentibus natalibus factae sunt.
- Cum typis sine glyphis Sinicis automatice ad litteras Latinas transit; si detectio erronea est, selectore in capite utere.

## Probationes (extra fasciculum: `scratchpad/new/games_work/Mahjong-fara-frontiere/`)

Summarium; mandata et eventus pleni in relatione `new/reports/Mahjong-fara-frontiere.md`. Manus victrix (4 ordines + par, 7 paria, 13 orphani) cum implementatione referentiae per vim brutam in millibus manuum comparata; tabula punctorum riichi (111 cellulae) et exempla elaborata ex Wikipedia et sloperama; invariabile numeri tesserarum; ≥300 ludi IA-contra-IA per varietatem sine erroribus; 1000 distributiones solitarii ad tabulam vacuam repetitae; comprobatio IA informationes occultas non videre; comprobatio interfaciei per Playwright/Chromium (omnes dispositiones, omnes varietates, 8 linguae, 390 px).

## Auditio independens (summarium)

Auditio separata (codex et probationes independenter ab auctore machinae scripta) correxit: kong occultum/additum statim post pung/chow oblatum (sine tessera sumpta); in Hong Kong, "venti magni"/"quattuor quadri" ex honoribus solis constantes 10 pro 13 faan computabantur; "Monitio" solitarii interfaciem per aliquot secundas congelare poterat (nunc modus totalis parvus); data localStorage corrupta ludum incipi prohibere poterant; in Sichuan, tessera kong "rapta" (chankan) e manu amissa manebat; titulus Romanicus "sângele curge" → "bătălia de sânge". Adhuc non comprobata: repraesentatio in Firefox/Safari sine typis Sinicis (probata solum in Chromium, cum typis CJK et sine eis) et translationes fr/it/es/pt/de sine loquentibus natalibus.

## Fontes

Regulae ad effectum et verificationem consultae (articuli Wikipediae, sine textu copiando): "Mahjong", "Mahjong solitaire", "Japanese mahjong", "Japanese mahjong yaku", "Japanese mahjong scoring rules" (tabula punctorum et exempla elaborata), "Hong Kong mahjong", "Sichuan mahjong", "Mahjong Competition Rules", "Taiwanese mahjong", "American mahjong"; exemplum computationis fu (90 fu) ex sloperama.com. Wikipedia errores vel differentias regionales continere potest; schedae atlantis dicunt quae varietas electa sit.

## Localiter currere

Aperi `index.html` in navigatro (sine servitore, sine installatione). Ad reaedificandum ex fontibus: `node build_site.js` in fasciculo operis (scriptum nullas petitiones ad rete facit).

## Licentia

MIT — vide fasciculum `LICENSE`.

## Auctor

Alexio — Alexandru-Ionuț Chiuță · alexio@trom.tf

## Summarium Anglicum

“Mahjong sine finibus” est applicatio HTML ex uno fasciculo, sine rete: atlas octo varietatum mahjong, solitarium mahjong cum octo dispositionibus ab auctore delineatis et distributionibus retro constructis (certe solubilibus), et mahjong quattuor sedium contra tres IA heuristicas in tribus varietatibus lusibilibus — riichi Iaponicum, Hong Kong et Sichuan. MCR, Taiwanense, Americanum et trium lusorum (sanma) solum in atlante sunt. Tesserae ut SVG pinguntur cum subsidio automatico litterarum Latinarum cum glyphae Sinicae desunt. Interfacies Romanice, Anglice, Gallice, Italice, Hispanice, Lusitane, Germanice et Hungarice est; omnes textus longi (atlas, glossarium, notae computationis) etiam translati sunt. IA non fraudat (solas informationes publicas et manum suam videt; optio discendi expressa "ostende manus IA" sola exceptio est). Omnis approximatio regulae in applicatione et in tabula supra signo ⚠ notatur. Nullus accessus ad rete, nulla secutio; CSP stricta. Licentia: MIT (vide LICENSE).

## Novae functiones (v1.1.0)

- **Duellum solitarii per rete** ("Duellum per rete (eadem tabula)"): ambo lusores eandem tabulam accipiunt (idem semen et dispositio) et simul solvunt; uterque progressum alterius videt, et in fine eventus comparantur. In duello monitiones, ludus novus et resumptio inhibentur, et servatum locale non tangitur. Non est mahjong quattuor lusorum: id solum est quod solitarium honeste permittit. Conexio directe inter duos navigatra fit (WebRTC), sine servitore nostro: duos textus (offer/answer) commutatis, ut textum vel codicem QR, per quemlibet canalem quem eligis. Ex defectu nullus servitor STUN contingitur; unus manu in fenestra conexionis inseri potest, solum si vis. Si nexus rumpitur, applicatio id ostendit et ludum ex tabulario motuum resumere potest.
- **Lectio vocalis schedarum atlantis** (bottone "Audi", FFF.tts).
- Instrumentarium commune (core, label, bundle, qr, p2p, tts).
- Textus novi in omnibus linguis applicationis sunt (etiam hu/de ubi systema i18n exstat); translationes automaticae a loquentibus natalibus non verificatae sunt.
- Probationes: `tests/fff-r8.test.mjs` (rete clausum, duo contextus per fenestram veram conexi, axe 0 violationes ad 1280 et 360 px).

## Historia / Changelog

### 1.2.8 — 2026-10-23

- Correctio: modus Sichuan lusibilis non erat — functio computationis (`evalSichuan`) functionem non definitam (`LT`) vocabat et `ReferenceError` iaciebat simulatque manus aestimabatur. Correctum; novum experimentum simulationis machinae (4 IA, 3 regulae, puncta conservata).

### 1.2.7 — 2026-10-23

- Repositorium: claves nunc praefixum applicationis (`mahjong.*`) gerunt; data exstantia in initio automatice ex clave/clavibus veteribus (`mjfb.*`) migrantur, et exempla tutelae `.fff.json` antiquiora adhuc importantur (fff-kit 1.2.0).
- Dialogi: arcae nativae `alert`/`confirm`/`prompt` dialogis `FFF.dialog` accessibilibus, translatis (tabulae clavium, captura foci, Escape) cum eodem comportamento substitutae sunt (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: areae tactiles et magnitudo minima textus.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking.

### 1.2.3 — 2026-10-22

deletio statisticae confirmationem petit in dialogo inline instrumentarii (in 8 linguas translato) loco `window.confirm()` impedientis; focus tabularum clavium visibilis; titulus versionis area tactilis recta est; experimentum `tests/r9-confirm.test.mjs`. Titulus technicus nunc omnes 8 linguas interfaciei enumerat.

### 1.2.2 — 2026-10-22
- Glossarium: termini "Wall / Dead wall" et "Missing suit" nunc in omnes linguas translati sunt.

### 2026-10-19 (v1.2.1)
- Omnes textus longi (atlas 8 varietatum, glossarium, notae computationis, circa 90 introitus yaku, 8 dispositiones solitarii) in fr, it, es, pt, de, hu translati sunt; nota "textus Anglice" non iam apparet. Translationes automaticae, a loquentibus natalibus non verificatae.

### 14 Octobris 2026 (v1.1.0)
- Novum: duellum solitarii per rete (eadem tabula), lectio vocalis schedarum, instrumentarium commune, probationes.

- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur
- **11 Octobris 2026** (circuitus 7) — servatio et resumptio automatica ludi solitarii (validata, 7 linguae, in textu secreti inclusa); in navigatro probata (motus → recarica → resumptio cum eodem numero tesserarum; servatum corruptum neglectum); 0 errores, axe 0 violationes ad 1280×800 et 360×740.
- **11 Octobris 2026** — compendia tabularum clavium pro solitario (H / U vel Ctrl+Z / S) cum explicatione sub tabula, bottone "Dele statisticam localem" in De nobis (textus in 7 linguis); hash CSP scripti recomputatum; probatum (0 errores, 0 violationes CSP, axe-core 0 violationes ad 1280×800 et 360×740).
- **11 Octobris 2026** — nuntius ad mensam non iam dicit "You is thinking…" (cum vices formalis tua est sed actio ab aliis resolvitur, apparet "Exspectantur ceteri lusores…", in omnibus 7 linguis); numerator solitarii "Motus" in permixtione non iam restituitur (numeratorem proprium habet, in permixtione servatum, in reversione minutum).
- Accessibilitas: tabula tabularum in `nav` cum `tablist` separato est, tituli schedarum Atlantis sunt `h2` (ordo titulorum rectus), instrumentum auxilii munus `complementary` habet; axe-core: 0 violationes ad 1280×800 et 360×740. Hash CSP scripti recomputatum est. Applicatio numerum versionis non habet.
