# Deal room mockup 1 (blind designer)

## The idea

1. The room is organised around two questions, not folders: "who can see what" and "what is waiting for my sign-off".
2. Home opens with one sentence: the count of drafted answers that wait for the approver. Below it Home shows only exceptions: items that need the approver, and request lists that still have open items. A fully answered list and the party table do not show on Home.
3. The index is a campus by topic grid (Corporate, DFW III, ORD I, CHI, YYZ, MXP against KYC, power, leases, title, construction, equipment, models). One cell lists its documents. A "needed" mark (icon plus count) flags a cell that an open request needs but the index lacks. On a phone the campus chips and the topic list carry the same mark, and the open cell names the missing document with an "Add it" control.
4. Each party has its own mark (shape plus colour). An access strip on every document row shows each party's right: filled is download, ring is view only, dash is no access.
5. The document view has "See it as". A party preview sits in a frame headed "What Bank B sees", with that party's stamp, rights and page control. A note above the frame says the owner's access controls are paused, with "Back to your view". The access list and checkboxes are dimmed and disabled while previewing, and each says why. For a party with no access the frame shows what that party sees (nothing), and the grant button sits in the owner's note, outside the frame.
6. Q&A drafts each answer from the index, cites the source documents, and shows how often that answer was approved with no edit. Nothing goes out without the approver.
7. Activity is the audit log, with a "not normal" list on top, filters, and export. The mark on each row always shows who acted: a dark square for the owner's team, the party's own mark for a party. The party an act touched is named in the text, and the party filter finds it.

## Review fixes (owner, 2026-12-14 16:13 CST)

- Party preview framed as "What <party> sees"; owner controls dimmed and disabled while previewing.
- Index "needed" mark is larger, has an icon and a word, and shows in the phone chips and topic list.
- Home shows only exceptions.
- "Page 1 of 48" is now a page control: previous, a page number field, next.
- Activity marks mean the actor on every row, with a legend line.
- Activity alerts stack on a phone (button below the text).
- Headings balance their lines; paragraphs avoid orphans.
- Search placeholder gives an example.
- Skip link to the content.
- Repeated Approve, Edit, Return and Undo buttons carry the item number in their accessible names.
- Controls are at least 44 px tall at phone width.
- Kept as they are, by owner ruling: one-at-a-time approve, and the five-mark access strip.

## Screens and deep links

- Home: `#s=home`
- Index: `#s=index`. Empty state: `#s=index&state=empty`.
- Document view, owner: `#s=doc`. As a view-only party: `#s=doc&as=b`. As a party with no access: `#s=doc&as=c`.
- Q&A: `#s=qa`. Other lists: `#s=qa&req=counsel`, `#s=qa&req=auditor` (all answered). Empty: `#s=qa&state=empty`.
- Activity (audit): `#s=activity` (alias `#s=audit`). Failed read: `#s=activity&state=error`.
- Theme: add `&t=dark` or `&t=light`. With neither, the system setting decides.
- Sizes: desktop (rail) above 64rem, phone (bottom tab bar) below. Checked at 1440 px and 375 px.

## Choices (gain, loss, pick)

1. Home leads with a sentence, not a tile grid. Gain: the approver sees the one job first. Loss: less room for room-wide figures. Pick: keep.
2. Campus by topic grid for the index (option, can be hidden). Gain: matches how lenders ask ("power docs for DFW III"), shows gaps at a glance. Loss: a document that spans campuses needs one home cell; the grid does not fit a phone, so the phone gets campus chips and a topic list. Pick: keep.
3. Access strip on every row (option, can be hidden). Gain: rights are visible without opening a settings page, the main gap the owner saw in the old deal room. Loss: the reader learns five marks; the strip order line and tooltips carry the names. Pick: keep, cap at about six parties per room.
4. "See it as a party" with a per-party stamp, in a labelled frame. Gain: the owner checks a watermark and a view-only rule before a party does, and never mistakes the preview for the owner view. Loss: one more control row, and access edits wait until the owner goes back. Pick: keep.
5. Drafted answers show cited documents and an approval history line. Gain: the approver judges trust per answer. Loss: longer cards on a phone. Pick: keep.
6. Future switch "Send standard answers without sign-off" (option, can be hidden), drawn off with its rule (20 approvals in a row with no edit). Owner grant: yes. This changes who signs off.
7. Duplicates are merged into one copy, with the source paths behind a disclosure. Gain: one source of truth. Loss: the merge rule (newest signed version wins) must be right. Owner grant: yes, for the merge rule.
8. Parties cannot see the activity log. Owner grant: yes.

## What it trades away

- No folder tree. A person who thinks in folders must use search or the grid.
- No bulk approve. Each answer is approved one at a time, on purpose.
- Party identity rests on five marks. A room with many parties needs another treatment.
- Home has no party table now. On a phone, "Add a party" and the party list are not on Home; a party screen is out of scope for this mockup.
- Chrome uses the system font only. The document page uses a system serif so it reads as a document.
