// Mod daltonist (Okabe-Ito + marcaj de formă la plăcile roșii). Rulare: node tests/daltonist.test.mjs
import {launch, check, summary} from "./_lib.mjs";
const {browser, page, st} = await launch({reducedMotion: "reduce"});
await page.waitForTimeout(1000);
await page.click("#tab-about");
check("caseta există și e etichetată", await page.$eval("#o-cb", e => !!document.querySelector("label[for=o-cb]") && e.getAttribute("aria-describedby") === "o-cb-h"));
const fills = () => page.$$eval("#symhost symbol#kr4 *", ns => [...new Set(ns.map(n => n.getAttribute("fill") || n.getAttribute("stroke")))].join());
const nodes = () => page.$$eval("#symhost symbol#kr4 > *", ns => ns.length);
const n0 = await nodes(), f0 = await fills();
check("implicit: dezactivat", await page.$eval("#o-cb", e => !e.checked) && await page.evaluate(() => document.documentElement.dataset.cb) === "0");
await page.focus("#o-cb"); await page.keyboard.press("Space");
await page.waitForTimeout(300);
const f1 = await fills(), n1 = await nodes();
check("activat de la tastatură: paletă schimbată", f1 !== f0 && /#d55e00/i.test(f1), [f0, f1]);
check("placa roșie primește marcaj suplimentar (formă)", n1 === n0 + 1, [n0, n1]);
check("data-cb=1", await page.evaluate(() => document.documentElement.dataset.cb) === "1");
await page.reload(); await page.waitForTimeout(800);
check("persistă după reîncărcare", await page.evaluate(() => localStorage.getItem("mahjong.cb")) === "1" && await page.evaluate(() => document.documentElement.dataset.cb) === "1");
await page.click("#tab-about");
for (const l of ["ro","en","fr","it","es","pt","de","hu"]) { await page.selectOption("#sel-lang", l); await page.waitForTimeout(150); const lab = await page.textContent("label[for=o-cb]"); check("etichetă tradusă " + l, lab && lab.length > 3 && !/^opt\./.test(lab), lab); }
await page.click("#o-cb"); await page.waitForTimeout(200);
check("dezactivare revine la paleta inițială", (await fills()) === f0);
check("0 erori/CSP/rețea", st.errs.length === 0 && st.net.length === 0, [st.errs, st.net]);
await browser.close(); summary();
