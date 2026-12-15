# Walkthrough 5: a lender's KYC request, from arrival to audit

Designer kind: directed. Direction: one clickable walkthrough of a single story (the brief named the kind but no direction; this is the reading taken).

## The idea

- Every answer carries its receipt. Each drafted line shows its source document, the place in it, and a confidence word with bars. One press opens the highlighted excerpt.
- The weak lines say why they are weak, in plain words (two chart versions disagree, an ID expired, no match).
- The count of lines to check is the hero of the request screen. It drops as the lead acts, and Release stays shut, with its reason, until it reaches 0.
- Colour is the seat. Blue is the Capital Markets lead and plum is Lender: Bank A, on the top band, the buttons and the step rail. A seat switch is impossible to miss.
- One state object drives both seats, so release settings change what the lender sees (watermark, download, end date).
- Every act writes the audit log as it happens. A live Activity column shows the latest 8 to the lead on wide screens. Step 9 is the full log, with filters by party. Both list oldest first.

## The steps

1. Open the new request (lead).
2. Check each drafted line: approve the 10 High lines, edit line 6 (use the v7 chart figures), reject line 10 (expired ID, marked to follow), attach a file to line 11, approve line 14.
3. Release the pack: who gets it, end date, watermark, view only.
4. Accept the confidentiality terms (lender).
5. See the pack: answers, files, "To follow", end date.
6. Open a watermarked document (the ownership chart).
7. Ask a question on it.
8. Answer from the index: a drafted answer with two cited sources, approve and send (lead).
9. Read the audit log.

The guide follows the person. An act that ends a step moves the guide on, across a seat change too, and says what happened in the guide (for example "Released at 09:25. You now sit in the lender's seat."). "See it as Bank A" is Next when the next step is in the lender's seat.

Next always works: when a step was skipped, Next does it with the scripted act and says so. Next never lands on a step already passed. Back restores the state from the start of the step before. The rail jumps to any step. Free explore drops the guide and leaves every control live; "Back to the guide" lands on the first step not yet done. Reset starts over.

When the count reaches 0, the access panel moves up, under the count, and the page scrolls to it. Its heading is "Pack access for Bank A", so it differs from the guide's "Release the pack".

Deep links: `#s=1` to `#s=9`, `t=light` or `t=dark`, `mode=explore&seat=lead|lender`, `x=offline` (the index cannot be reached; drafts paused, with Try again). Each step adds a browser history entry, so browser Back and a hand edit of the hash both move the walkthrough.

Sizes and themes drawn: 1440 and 1024 desktop, 375 phone. Light, dark, and match the device. At phone width every button, filter, seat toggle, checkbox row and source link is at least 44 px tall. Rail steps are at least 24 px tall on desktop.

## What it trades away

- One story only. The other two requests in the inbox do not open, and the index is a list, not a browser of folders and campuses.
- No bulk tools beyond "Approve the High lines": no reassign, no second approver, no comment threads.
- The phone layout keeps the guide and the tab bar fixed at the bottom. That puts Next in thumb reach. The guide text is never cut, so the bar takes about 180 to 200 px of an 812 px screen; the page keeps room for it at any height.
- Thirteen open rows each show Approve, Edit and Reject. That is fast to act on, but busy to scan before the bulk approve.
- The guide moves the seat for the person after release and after a question is sent. That keeps the story moving, but the lead does not stay on the release summary; it shows again in free explore or from the lead seat.

## Design choices

1. **Source and confidence on every line.** Gain: the lead trusts or checks a draft in one look. Loss: a wider row and more text. Pick: keep. Owner grant: no.
2. **Approve all High lines in one press.** Gain: 10 presses become one. Loss: it invites approval without reading. Hide it in Options. Pick: keep, as the step toward "standard answers go out without sign-off" in the outline. Owner grant: yes (it touches the rule that the approver signs off every answer).
3. **Live Activity column (wide screens only).** Gain: the audit log is visible while work happens, so it is never a surprise. Loss: 18rem of width; hidden below 1200 px. Hide it in Options. Pick: keep. Owner grant: no.
4. **Today and New notes (dashed).** Gain: shows what each part replaces (emailed PDF forms, Box links that never expire). Loss: clutter for a reader who knows the story. Hide them in Options. Pick: keep for the review only. Owner grant: no.
5. **Release opens only at 0 lines to check.** Gain: no pack goes out half checked. Loss: a lead cannot send a partial pack now and the rest later. Pick: keep. Owner grant: yes (a partial release may be a real need on a busy deal).
6. **A rejected line goes out as "To follow".** Gain: the lender sees the gap and that it is in hand. Loss: it shows the lender a weakness. The lead can untick it. Pick: keep, ticked by default. Owner grant: no.
7. **An attached file joins the index.** Gain: the next request finds it, toward one source of truth. Loss: a file chosen in a hurry enters the index unreviewed. Pick: keep. Owner grant: no.
8. **The lender asks on the document, not in a general inbox.** Gain: the question carries its context, and the index drafts from that file first. Loss: a question about no document has no place yet. Pick: keep, and add a general question later. Owner grant: no.
9. **Watermark names the seat and the date, not a person.** Gain: fits the sample rule (roles only). Loss: a real room should stamp the viewer's name and time. Pick: seat in the mockup. Owner grant: no.
