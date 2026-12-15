# Walkthrough 6: a campus sale, from empty room to close

Designer kind: directed. Direction: one clickable walkthrough (a playtest) of a campus sale.
Mockup: `walkthrough-6-deal.html`. It opens from disk, with no server and no network.

## The idea

- The numbered index is the deal. It stays on screen at every step, and each step changes it in place.
- Each index row has an access strip: one small cell per bidder. A cell is staged, can open, opened, locked or cut.
- That one strip carries the whole story. At setup it shows the plan. In round 1 it shows who read what. In round 2 it shows who was cut. At close it is the record.
- The right pane holds the act of the current step. The left pane shows what the act changed.
- Seats show the far side. Bidder 1 reads documents with a watermark and asks questions. Bidder 2 gets a closed page with a way forward after the cut.
- Next does a skipped act for you, so a reviewer can click Next ten times and see the whole sale.
- Back puts back the room exactly as it was when that step began.

## The steps

1. Create the room: pick a campus and topics. The room builds a numbered index, sets duplicates aside and counts gaps.
2. Check the index: three gaps (ALTA survey missing, amendment unsigned, audit only a draft).
3. Fix two gaps: add the SharePoint survey, swap in the signed amendment. The audit can be marked to follow.
4. Stage round 1 access: the plan opens general folders and locks Customer leases and Pay data. Then send the invitations.
5. Bidders arrive (view: Arrivals, sign-ins and the access log): switch to Bidder 1 and press "Open a document you have not read". The opened count moves in both seats.
6. Read the engagement: opened count, time in room, a signal word, reads by folder and the access log.
7. Route questions: three come in (plus any typed in a bidder seat). Each goes to a suggested expert.
8. Answer and publish: the expert draft cites index numbers. Approve stays off until a real answer exists (a question with no source document needs a typed answer). The Capital Markets lead approves. Publish to one bidder or to all, without the asker's name.
9. Cut to one finalist: cut Bidders 2 and 3 (with a confirm), and access ends at once. Open the sensitive folders to Bidder 1.
10. Freeze and export: freeze (with a confirm), then export what Bidder 1 saw: documents shared, open counts, answers sent. Saves as a text file. Next at step 10 also freezes and exports.

Controls: step rail with Back, Next and step dots (each dot jumps). The rail sticks to the top on desktop. On a phone, Back and Next sit in a bottom bar and the dots become a progress bar. Story or Explore mode. Seat: Owner, Bidder 1, Bidder 2. Theme. Reset.

Bidder seats hide the owner's rail and story copy. They show a seat bar with the sample date and "Switch to Owner".

After each act, a line beside its control shows the effect: the changed index row, or a mini strip per folder (after the plan, the invitations, each cut and the grant). On a phone the effect is visible without a scroll to the index.

## Deep links

`#s=<1-10>` picks the step, as it stands when the step begins. `&x=1` on step 9 or 10 means the step's act is done. Add `&seat=b1` or `&seat=b2`, `&m=explore&v=<gaps|access|activity|qa|close>`, `&t=dark` or `&t=light`.
Examples: `#s=1` (empty room), `#s=6` (engagement), `#s=9&seat=b2` (Bidder 2 before the cut), `#s=9&x=1&seat=b2` (Bidder 2, access ended), `#s=10&x=1` (frozen room and archive record), `#s=10&x=1&seat=b1` (Bidder 1, room closed), `#s=8&t=dark`.

## What it trades away

- One story, one buyer. No lender KYC pack and no autofill of a request list. Other walkthroughs must show those.
- Engagement is simple counts. There is no page-level heat map, no download log and no alerts.
- No per-document permissions: access is per folder only.
- The approver gate is a single press. There is no reviewer queue and no reject path.
- A cut bidder's strip shows only the cut, not what they opened before. The row detail tells it in words.
- The phone header and Sample banner take about a third of the first screen.

## Design choices

1. **Index on the left, act on the right.** Gain: every act shows its effect at once. Loss: two panes compete on a laptop. Pick: keep. On a phone the act comes first and the index follows.
2. **Access strip on each index row** (hide it in Design options). Gain: one shape tells access and reads for all bidders. Loss: dense, and needs a key. Pick: keep.
3. **Next does a skipped act.** Gain: every step is reachable by clicks alone, and a playtest never stalls. Loss: a reviewer may skip the act and miss it. Pick: keep, with a line under each step that says so.
4. **Bidders do not see locked folders at all.** Gain: no hint of what is held back. Loss: bidders cannot plan for round 2. Pick: hide. Owner grant: yes, because the room's policy on showing locked folder names is the owner's call.
5. **Signal words in engagement** (Deep reading, Browsing, Light; hide them in Design options). Gain: the serious bidder is plain at a look. Loss: a word can mislead when reads are few. Pick: keep. Deep reading needs 60% of shared documents opened, Browsing 20%, so one read does not flip it.
6. **Suggested expert per question** (hide the note in Design options). Gain: routing is one press. Loss: a wrong suggestion goes unchecked. Pick: keep, with the list to change it.
7. **Publish to all hides the asker.** Gain: bidders stay even. Loss: none seen. Pick: keep.
8. **Confirm before cut and before freeze.** Gain: no accidental, permanent act. Loss: one more press. Pick: keep.
9. **Colours are the repo's tokens** (onyx, slate, muted, line, wash, orange, orange ink, error) under role names, plus a green for done. The dark set is derived, because the repo has none. Owner grant: yes, for the dark set and the added green.
10. **Font is Arial**, the repo's font. The detector flags it as overused; it is the brand face, so it stays.

## Notes

- Devices: `layout.py devices` printed `unknown` for this repo. Drawn at 1440 px and 375 px.
- "Pay data" is read as both tenant payment history and site staff pay. Input needed: which one the owner means.
- Campus codes come from the context file's public examples. Every name, figure and date is made up.
- State cues: Opened fill and the Staged and Can open outlines are at 3:1 or more against the index background in both themes (light: orange ink on wash; dark: orange on onyx). Can open carries a dot glyph, Cut carries a cross.
- Access log entries carry the date of each event (sign-ins, returns, questions, reads), and "Marked to follow" is logged for the audit.
- Phone touch targets are 44 px or more.
