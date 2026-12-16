// Presses every main button of round2-request-desk.html and checks that each press changes the page.
// Run: node press-r2-1.cjs <abs path to round2-request-desk.html>. Prints one JSON verdict.
const { chromium } = require("C:/Users/ShivamSemwal/node_modules/playwright");
const FILE = "file:///" + process.argv[2].replace(/\\/g, "/");
(async () => {
  const browser = await chromium.launch({ args: ["--use-mock-keychain", "--password-store=basic"] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  const seen = new Set(), pressed = new Set(), fails = [];
  let n = 0;
  const snap = () => page.evaluate(() => document.getElementById("main").innerHTML + "|" + location.hash + "|" + document.getElementById("drawerHost").innerHTML + "|" + document.documentElement.dataset.theme);
  const collect = async () => (await page.$$eval("[data-act]", (els) => els.map((e) => e.getAttribute("data-act")))).forEach((a) => seen.add(a));
  async function press(sel, label) {
    await collect();
    const el = await page.$(sel);
    if (!el) { fails.push(`MISSING ${label || sel}`); return; }
    const act = await el.getAttribute("data-act");
    const before = await snap();
    await el.click();
    await page.waitForTimeout(60);
    const after = await snap();
    n++; pressed.add(act);
    if (before === after) fails.push(`NO CHANGE ${label || sel}`);
  }
  const go = async (hash) => { await page.goto("about:blank"); await page.goto(FILE + hash); await page.waitForTimeout(150); };
  const btn = (act, arg) => `[data-act="${act}"]` + (arg != null ? `[data-arg="${arg}"]` : "");
  const has = async (text) => (await page.textContent("#main")).includes(text);
  const expect = async (cond, msg) => { if (!(await cond)) fails.push("EXPECT " + msg); };

  // 1. Desk: intake, then start
  await go("#s=desk");
  await press(btn("upload"), "upload");
  await expect(has("9 questions found"), "upload answers at press");
  await press(btn("forward"), "forward");
  await expect(has("Appraiser B"), "forward adds a row");
  await press(btn("openRequest"), "start");
  // 2. Describe
  await page.fill("#desc", "Refinancing of Deal Family A with Citizens and MUFG. Adds Campus River and Campus Lake. Construction documents stay out of scope.");
  await press(btn("readAgain"), "read again");
  await expect(has("Citizens and MUFG"), "describe reads the new words");
  await press(btn("confirmDescribe"), "draft the answers");
  await page.waitForTimeout(500);
  await press(btn("stopDraft"), "stop drafting");
  await expect(has("Drafting stopped"), "stop shows stopped");
  await press(btn("resumeDraft"), "resume");
  await page.waitForFunction(() => !document.querySelector('[data-act="stopDraft"]') && !document.querySelector('[data-act="resumeDraft"]'), null, { timeout: 15000 });
  await page.waitForTimeout(400);
  // 3. Drafts
  for (const f of ["check", "changed", "held", "expert", "done", "all"]) await press(btn("filter", f), "filter " + f);
  const c0 = await page.textContent(".tally-key");
  await press(btn("checkAll"), "check all High");
  await expect(page.textContent(".tally-key").then((t) => t !== c0), "check all moves the tally");
  await press(btn("addRule"), "add and re-clean");
  await expect(has("2 drafts rewritten"), "re-clean answer");
  await expect(page.textContent("#q10").then((t) => t.includes("an investment-grade tenant")), "q10 rewritten");
  await expect(page.$("#q10 .conf.low").then((e) => !!e), "q10 re-rated Low");
  await press(btn("removeRule", "r2"), "remove the tenant rule");
  await expect(page.textContent("#q10").then((t) => t.includes("Tenant One")), "removing the rule restores the 1.0 wording");
  await page.fill("#rd2", 'We are not sharing tenant names on this deal. Say "an investment-grade tenant".');
  await press(btn("addRule"), "add the rule again");
  await press(btn("retrySrc", 7), "retry source");
  await press(btn("edit", 2), "edit");
  await page.fill('textarea[data-bind="lines.1.editText"]', "The current organisation chart is attached as Exhibit 1. Holding Entity B now sits between the sponsor and the borrower.");
  await press(btn("editSave", 2), "save edit");
  await page.click("#q3 details.src summary");
  await press(btn("pin", 3), "pin older");
  await page.click("#q3 details.src summary");
  await press(btn("pin", 3), "unpin");
  await page.click("#q3 details.src summary");
  await press(btn("copyPath", 3), "copy path");
  while (await page.$(btn("check"))) await press(btn("check"), "check line");
  await press(btn("uncheck"), "undo check");
  await press(btn("check"), "check again");
  await press(btn("jump", 5), "tally jump");
  // 4. Experts
  await press(btn("go", "experts"), "nav experts");
  await page.selectOption('select[data-bind="groups.tax.pick"]', "Analyst");
  await press(btn("assign", "tax"), "assign tax");
  await expect(page.textContent("#main").then((t) => t.includes("With the Analyst")), "assign uses the picked person");
  await press(btn("unassign", "tax"), "take back");
  await page.selectOption('select[data-bind="groups.tax.pick"]', "Tax lead");
  for (const g of ["power", "tax", "decision"]) await press(btn("assign", g), "assign " + g);
  for (const q of [8, 9, 13, 14]) { await press(btn("reply", q), "reply " + q); await press(btn("replySave", q), "save reply " + q); }
  await press(btn("go", "drafts"), "nav drafts");
  while (await page.$(btn("check"))) await press(btn("check"), "check expert line");
  // 5. Approve
  await press(btn("go", "approve"), "nav approve");
  const a0 = await page.textContent(".tally-key");
  await press(btn("approve", 1), "approve 1");
  await expect(page.textContent(".tally-key").then((t) => t !== a0), "approve moves counts");
  await press(btn("unapprove", 1), "undo approve");
  await press(btn("back", 6), "return open");
  await press(btn("backSave", 6), "return save");
  await press(btn("approveChecked"), "approve all checked");
  await press(btn("go", "send"), "nav send (locked)");
  await expect(page.$eval(btn("outlook"), (b) => b.disabled), "send locked before all approved");
  await press(btn("go", "drafts"), "nav drafts");
  await press(btn("check", 6), "check 6");
  await press(btn("go", "approve"), "nav approve");
  await press(btn("approve", 6), "approve 6");
  // 6. Send
  await press(btn("go", "send"), "nav send");
  await expect(page.$eval(btn("outlook"), (b) => !b.disabled), "send unlocked after all approved");
  await press(btn("pdf"), "download pdf");
  await press(btn("outlook"), "open in outlook");
  await press(btn("markSent"), "I sent it");
  await page.selectOption('select[data-bind="link.days"]', "14");
  await press(btn("makeLink"), "make link");
  await expect(has("Ends in 14 days"), "link uses picked days");
  await press(btn("endLink"), "end link");
  // 7. Record
  await press(btn("go", "record"), "nav record");
  await press(btn("exportRecord"), "export record");
  // 8. History
  await press(btn("go", "history"), "nav history");
  await expect(has("Citizens"), "sent request reaches history");
  await press(btn("hopen", 0), "open row");
  await page.selectOption('select[data-bind="hist.f.bank"]', "MUFG");
  await expect(page.textContent("#main .table-wrap").then((t) => !t.includes("JPMorgan") && t.includes("MUFG")), "bank filter applies");
  await page.selectOption('select[data-bind="hist.f.campus"]', "Campus Lake");
  await expect(has("No past answers match"), "filtered empty");
  await press(btn("hclear"), "clear filters");
  await page.fill('input[data-bind="hist.f.text"]', "construction");
  await press(btn("hsearch"), "search");
  await press(btn("htab", "requests"), "requests tab");
  await press(btn("htab", "answers"), "answers tab");
  await go("#s=history&st=empty");
  await press(btn("hload"), "load history");
  await page.waitForTimeout(1600);
  await expect(has("Our answer"), "history loads");
  await go("#s=history&st=failed");
  await press(btn("hretry"), "retry history");
  await go("#s=drafts&st=failed");
  await press(btn("retryAll"), "retry drafting");
  await go("#s=drafts&st=empty");
  await press(btn("go", "describe"), "empty drafts leads to describe");
  // 9. Answer key
  await go("#s=answer-key");
  await press(btn("keyUpload"), "upload structure sheet");
  await press(btn("keyAccept", "k8"), "accept row");
  await press(btn("keyDrop", "k9"), "leave out row");
  await press(btn("keyAddOpen"), "add change open");
  await page.fill('input[data-bind="keyNew.fact"]', "Sponsor");
  await page.fill('input[data-bind="keyNew.is"]', "Fund II");
  await press(btn("keyAddSave"), "add change save");
  await expect(has("Fund II"), "added row shows");
  await press(btn("keyConfirm"), "confirm hedge");
  await press(btn("jump", 3), "open question 3");
  // 10. Leadership and frame
  await go("#s=leadership");
  await press(btn("go", "history"), "leadership to history");
  await press(btn("theme"), "theme");
  await expect(page.evaluate(() => location.hash.includes("t=dark")), "theme writes hash");
  await press(btn("notes"), "notes open");
  await press('.drawer [data-act="bulkToggle"]', "hide bulk option");
  await press('.drawer [data-act="reset"]', "start again");
  // Phone: tab bar, rail and target sizes
  await page.setViewportSize({ width: 390, height: 844 });
  const small = [];
  for (const s of ["desk", "describe", "drafts", "experts", "approve", "send", "record", "history", "answer-key", "leadership"]) {
    await go("#s=" + s);
    const hits = await page.$$eval("button, select, input, summary", (els) => els.filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.height < 43.5; }).map((e) => (e.textContent || e.tagName).trim().slice(0, 30)));
    hits.forEach((h) => small.push(s + ": " + h));
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  await go("#s=drafts");
  await press('.rail [data-arg="experts"]', "rail experts");
  await press('#tabs [data-arg="history"]', "tab history");
  await collect();
  const unpressed = [...seen].filter((a) => !pressed.has(a));
  console.log(JSON.stringify({ verdict: fails.length || errors.length ? "FAIL" : "PASS", presses: n, fails, errors, unpressed, smallTargetsAt390: small, overflowAt390: overflow }, null, 1));
  await browser.close();
})().catch((e) => { console.error("SCRIPT ERROR", e); process.exit(2); });
