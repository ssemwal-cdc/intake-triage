// Presses every main button of round2-request-desk.html and checks that each press changes the page.
// Each review finding (F1 to F17) has at least one EXPECT that goes red if the fix is undone.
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
    if (!(await el.isVisible()) || (await el.isDisabled())) { fails.push(`CANNOT PRESS ${label || sel}`); return; }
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
  const text = (sel) => page.textContent(sel || "#main");
  const has = async (t, sel) => (await text(sel)).includes(t);
  const expect = async (cond, msg) => { let ok = false; try { ok = await cond; } catch (e) { ok = false; } if (!ok) fails.push("EXPECT " + msg); };
  const openSrc = async (q) => { await page.$eval(`#q${q} details.src`, (d) => { d.open = true; }); };
  const st = (expr) => page.evaluate(expr);
  const both = async (...ps) => (await Promise.all(ps)).every(Boolean);

  // 1. Desk: intake, then start
  await go("#s=desk");
  await expect(has("Open and recent"), "F7 the list is called Open and recent");
  await expect(has("7 on Appraiser A").then((x) => !x), "F7 day counts match the rows");
  await press(btn("upload"), "upload");
  await expect(has("9 questions found"), "upload answers at press");
  await expect(has("MUFG KYC refresh.xlsx is read"), "F16 the disabled upload says why");
  await press(btn("forward"), "forward");
  await expect(has("Appraiser B"), "forward adds a row");
  await press(btn("openRow", "up"), "open the uploaded row");
  await press(btn("takeRow", "up"), "take the uploaded request");
  await expect(has("Yours. Describe is the next step."), "F7 a new row can be opened and taken");
  await press(btn("openRow", "jpm"), "open JPMorgan");
  await press(btn("remind", "jpm"), "remind the expert");
  await press(btn("openRow", "apr"), "open Appraiser A");
  await expect(has("4 files these answers cite"), "F4 the folder link sits on Appraiser A's request");
  await page.selectOption('select[data-bind="link.days"]', "14");
  await press(btn("makeLink"), "make link");
  await expect(both(has("Ends in 14 days"), has("4 files, the ones these answers cite")), "F4 link log counts the cited files");
  await press(btn("endLink"), "end link");
  await press(btn("openRow", "sg"), "open Société Générale");
  await press(btn("histFor", "Société Générale"), "sent row opens in History");
  await expect(both(has("Société Générale"), st(() => location.hash.startsWith("#s=history"))), "F7 a sent row opens in History");
  await go("#s=desk");
  await press(btn("openRequest"), "start");
  // 2. Describe
  await page.fill("#desc", "Refinancing of Deal Family B with JPMorgan.");
  await press(btn("readAgain"), "read again, wrong deal");
  await expect(page.$eval(btn("confirmDescribe"), (b) => b.disabled), "F12 a mismatched description holds drafting");
  await expect(has("This does not match the request"), "F12 the mismatch is shown");
  await expect(has("lists 4 facts"), "F11 only facts that changed are counted");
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
  await expect(has("No draft 4", ".tally-key"), "F16 question 8's draft counts as drafted");
  for (const f of ["changed", "held", "expert", "done", "all", "check"]) await press(btn("filter", f), "filter " + f);
  await press(btn("check", 1), "check 1 under To check");
  await expect(both(page.$("#q1").then((e) => !!e), has("Checked at", "#q1")), "F6a the checked card and its message stay until the next press");
  await press(btn("filter", "all"), "filter all");
  const c0 = await text(".tally-key");
  await press(btn("checkAll"), "check all High");
  await expect(text(".tally-key").then((t) => t !== c0), "check all moves the tally");
  await press(btn("addRule"), "add and re-clean");
  await expect(has("2 drafts rewritten"), "re-clean answer");
  await expect(has("an investment-grade tenant", "#q10"), "q10 rewritten");
  await expect(page.$("#q10 .conf.low").then((e) => !!e), "q10 re-rated Low");
  await press(btn("removeRule", "r2"), "remove the tenant rule");
  await expect(has("Tenant One", "#q10"), "removing the rule restores the 1.0 wording");
  await page.fill("#rd2", "We are not sharing power capacity figures on this deal.");
  await press(btn("addRule"), "add a rule the desk cannot run");
  await expect(has("covers question 8"), "F5 a new rule is matched against every line");
  await expect(has("A rule covers this line", "#q8"), "F5 the covered line says so");
  await press(btn("removeRule", "r3"), "remove the power rule");
  await expect(has("A rule covers this line", "#q8").then((x) => !x), "F5 removing the rule clears the flag");
  await press(btn("removeRule", "r1"), "remove the construction rule");
  await expect(has("No rule holds this back now", "#q12"), "F5 removing a rule reopens the line it held");
  await page.fill("#rd2", "Construction contracts stay out on this deal.");
  await press(btn("addRule"), "add the construction rule again");
  await expect(has("Your rule holds back construction contracts", "#q12"), "F5 the rule holds question 12 again");
  await page.fill("#rd2", 'We are not sharing tenant names on this deal. Say "an investment-grade tenant".');
  await press(btn("addRule"), "add the tenant rule again");
  await press(btn("retrySrc", 7), "retry source");
  await press(btn("edit", 2), "edit");
  await page.fill('textarea[data-bind="lines.1.editText"]', "The current organisation chart is attached as Exhibit 1. Holding Entity B now sits between the sponsor and the borrower.");
  await press(btn("editSave", 2), "save edit");
  await openSrc(3);
  await press(btn("pin", 3), "pin older");
  await press(btn("pin", 3), "unpin");
  await press(btn("copyPath", 3), "copy path");
  await expect(both(page.$eval("#q3 details.src", (d) => d.open), has("Path copied", "#q3")), "F6b copy path keeps the panel open and shows the answer");
  for (let i = 0; i < 20 && (await page.$(btn("check"))); i++) await press(btn("check"), "check line");
  await press(btn("uncheck"), "undo check");
  await press(btn("check"), "check again");
  await press(btn("jump", 5), "tally jump");
  // 4. Experts: pick other people than the suggestion
  await press(btn("go", "experts"), "nav experts");
  await page.selectOption('select[data-bind="groups.tax.pick"]', "Tax lead");
  await press(btn("assign", "tax"), "assign tax");
  await press(btn("unassign", "tax"), "take back");
  await page.selectOption('select[data-bind="groups.tax.pick"]', "Analyst");
  await page.selectOption('select[data-bind="groups.power.pick"]', "Leasing analyst");
  for (const g of ["power", "tax", "decision"]) await press(btn("assign", g), "assign " + g);
  await expect(has("With the Analyst"), "assign uses the picked person");
  await expect(has("the Leasing analyst checks the figures"), "F3 question 8 names the assigned person");
  for (const q of [8, 9, 13, 14]) { await press(btn("reply", q), "reply " + q); await press(btn("replySave", q), "save reply " + q); }
  await press(btn("go", "drafts"), "nav drafts");
  await expect(both(has("Written by the Analyst", "#q13"), has("Power SME checks", "#q8").then((x) => !x)), "F3 drafts name who wrote the answer");
  for (let i = 0; i < 20 && (await page.$(btn("check"))); i++) await press(btn("check"), "check expert line");
  // 5. Approve
  await press(btn("go", "approve"), "nav approve");
  await expect(page.$(btn("approveChecked")).then((e) => !e), "F13 bulk approve is off by default");
  await expect(has("Stance carried from 1.0", "#q12"), "F9 question 12 shows as a stance on Approve");
  const a0 = await text(".tally-key");
  await press(btn("approve", 1), "approve 1");
  await expect(text(".tally-key").then((t) => t !== a0), "approve moves counts");
  await press(btn("unapprove", 1), "undo approve");
  await press(btn("back", 6), "return open");
  await press(btn("backSave", 6), "return save");
  await press(btn("toDrafts", 6), "open in drafts");
  await expect(st(() => location.hash.startsWith("#s=drafts")), "F6c Open in Drafts goes to Drafts");
  await press(btn("check", 6), "check 6");
  await press(btn("go", "approve"), "nav approve");
  await press('#themeBtn', "theme to dark");
  await press('#themeBtn', "theme to light");
  await press(btn("notes"), "notes open");
  await press('.drawer [data-act="bulkToggle"]', "show bulk option");
  await press('.drawer header [data-act="notes"]', "notes close");
  await press(btn("approveChecked"), "approve all checked");
  // 6. Send
  await press(btn("go", "send"), "nav send");
  await expect(page.$eval(btn("outlook"), (b) => !b.disabled), "send unlocked after all approved");
  await expect(has("Upload these 11 files"), "F4 Citizens' send counts the 11 cited files");
  await expect(has("16 Dec 2026", ".pdf .meta"), "F15 the PDF carries the send date");
  await press(btn("pdf"), "download pdf");
  await press(btn("outlook"), "open in outlook");
  // F1: a change after Outlook opens relocks Send
  await press(btn("go", "drafts"), "nav drafts");
  await openSrc(3);
  await press(btn("pin", 3), "pin after outlook");
  await press(btn("go", "send"), "nav send");
  await expect(both(page.$(btn("markSent")).then((e) => !e), has("changed after the Outlook draft opened")), "F1 a change after Outlook opens relocks Send");
  await press(btn("go", "drafts"), "nav drafts");
  await openSrc(3);
  await press(btn("pin", 3), "unpin");
  await press(btn("check", 3), "check 3");
  await press(btn("go", "approve"), "nav approve");
  await press(btn("approve", 3), "approve 3");
  await press(btn("go", "send"), "nav send");
  await press(btn("outlook"), "open in outlook again");
  await press(btn("markSent"), "I sent it");
  await expect(st(() => S.versions.length === 1 && S.versions[0].lines.every((l) => l.status === "approved")), "F1 the send is recorded at 14 of 14");
  // 7. Record, and F2: a change after the send starts version 2
  await press(btn("go", "record"), "nav record");
  await expect(has("Stance carried from 1.0"), "F9 question 12 shows as a stance on the record");
  await press(btn("exportRecord"), "export record");
  await press(btn("go", "drafts"), "nav drafts");
  await openSrc(3);
  await press(btn("pin", 3), "pin after the send");
  await press(btn("go", "record"), "nav record");
  await expect(both(has("Changed since version 1 was sent"), st(() => document.querySelector(".metrics").textContent.includes("14approved"))), "F2 the sent version stays frozen");
  await press(btn("go", "drafts"), "nav drafts");
  await openSrc(3);
  await press(btn("pin", 3), "unpin after the send");
  // 8. History
  await press(btn("go", "history"), "nav history");
  await expect(st(() => [...document.querySelectorAll('#main td[data-l="Asked by"]')].filter((t) => t.textContent === "Citizens").length === 14), "F8 all 14 Citizens answers reach History");
  await expect(st(() => sentRows().every((r) => r.by === "Analyst") && sentRows().some((r) => r.campus.includes("Campus River"))), "F8 checked by the Analyst, with each campus");
  await press(btn("hopen", 0), "open row");
  await page.selectOption('select[data-bind="hist.f.bank"]', "MUFG");
  await expect(text("#main .table-wrap").then((t) => !t.includes("JPMorgan") && t.includes("MUFG")), "bank filter applies");
  await page.selectOption('select[data-bind="hist.f.campus"]', "Campus Lake");
  await expect(has("No past answers match"), "filtered empty");
  await expect(page.$$(btn("hclear")).then((b) => b.length === 1), "F16 one Clear the filters button");
  await press(btn("hclear"), "clear filters");
  await page.fill('input[data-bind="hist.f.text"]', "construction");
  await press(btn("hsearch"), "search");
  await press(btn("htab", "requests"), "requests tab");
  await press(btn("htab", "answers"), "answers tab");
  // 9. Leadership after the send: every figure counts History rows
  await press(btn("go", "leadership"), "nav leadership");
  const nAns = await st(() => HIST.length + sentRows().length), nReq = await st(() => HREQ.length + 1);
  await expect(both(has(`${nAns}answers in History`), has(`${nReq}requests answered`)), "F10 leadership figures count History rows");
  await expect(has("Leadership sees a platform").then((x) => !x), "F10 the lede says what the desk does");
  const nOpen = await st(() => S.queue.filter((r) => r.st !== "sent").length + (S.versions.length ? 0 : 1));
  await expect(has(`${nOpen}open requests on the desk`), "F7 Leadership counts only open requests");
  await expect(has("Not judged yet."), "critique: the meters say when no type has 20 answers");
  await expect(both(has("Platform: fastest to ready, lowest cost to own"), has("the bank's room on the ABS deal")), "F17 the platform comparison is shown");
  await expect(both(page.$$(".ws").then((w) => w.length === 4), has("Single source of truth"), has("Access and audit")), "F17 all four workstreams show with status");
  await press(btn("go", "history"), "leadership to history");
  // States
  await go("#s=history&st=empty");
  await press(btn("hload"), "load history");
  await page.waitForTimeout(1600);
  await expect(has("Our answer"), "history loads");
  await go("#s=history&st=failed");
  await press(btn("hretry"), "retry history");
  await go("#s=drafts&st=loading");
  await expect(has("collateral files for question 7"), "F16 question 7's drafting text names its files");
  await go("#s=drafts&st=failed");
  await press(btn("retryAll"), "retry drafting");
  await go("#s=drafts&st=empty");
  await press(btn("go", "describe"), "empty drafts leads to describe");
  // 10. Answer key
  await go("#s=answer-key");
  await press(btn("keyUpload"), "upload structure sheet");
  await expect(has("Structure sheet 2.0.xlsx is read. Upload opens again"), "F16 the disabled upload says why");
  await press(btn("keyAccept", "k8"), "accept row");
  await press(btn("keyDrop", "k9"), "leave out row");
  await press(btn("keyAddOpen"), "add change open");
  await page.fill('input[data-bind="keyNew.fact"]', "Sponsor");
  await page.fill('input[data-bind="keyNew.is"]', "Fund II");
  await press(btn("keyAddSave"), "add change save");
  await expect(has("Fund II"), "added row shows");
  await press(btn("keyConfirm"), "confirm hedge");
  await press(btn("jump", 3), "open question 3");
  // 11. Frame
  await go("#s=leadership");
  await press(btn("theme"), "theme");
  await expect(st(() => location.hash.includes("t=dark")), "theme writes hash");
  await press(btn("notes"), "notes open");
  await press('.drawer [data-act="reset"]', "start again");
  // Phone: tab bar, rail and target sizes (height and width)
  await page.setViewportSize({ width: 390, height: 844 });
  const small = [];
  for (const s of ["desk", "describe", "drafts", "experts", "approve", "send", "record", "history", "answer-key", "leadership"]) {
    await go("#s=" + s);
    const hits = await page.$$eval("button, select, input, summary", (els) => els.filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.height < 43.5 || r.width < 43.5); }).map((e) => (e.textContent || e.getAttribute("aria-label") || e.tagName).trim().slice(0, 30)));
    hits.forEach((h) => small.push(s + ": " + h));
  }
  const themeW = await page.$eval("#themeBtn", (b) => b.getBoundingClientRect().width);
  if (themeW < 44) fails.push("EXPECT F14 theme button is 44 px wide at 390, got " + themeW);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  await go("#s=drafts");
  await press('.rail [data-arg="experts"]', "rail experts");
  await press('#tabs [data-arg="history"]', "tab history");
  await collect();
  const unpressed = [...seen].filter((a) => !pressed.has(a));
  console.log(JSON.stringify({ verdict: fails.length || errors.length || small.length || overflow ? "FAIL" : "PASS", presses: n, fails, errors, unpressed, smallTargetsAt390: small, overflowAt390: overflow }, null, 1));
  await browser.close();
})().catch((e) => { console.error("SCRIPT ERROR", e); process.exit(2); });
