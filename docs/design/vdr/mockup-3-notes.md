# Mockup 3: deal room portal (directed)

Designer kind: directed. Direction: a bank-grade deal room, seen by the invited party.

## The idea

1. The room is a record, not a folder. Every document has a fixed number (4.2) for the life of the room, so the lender and Compass point to the same page.
2. The party always sees its own terms: what it may do (read on screen), until when, and that Compass sees what it opens.
3. Entry is a ceremony: an invitation with a security-print frame, then the agreement, then the room. No document opens before the click-through.
4. Every question hangs off a document and a page. The answer comes back to that page.
5. The owner panel is one screen per party: sections and rights, end date, people, activity heat, access log.
6. Colour: cool paper with an intaglio green, like a printed security. Content type is a serif (Source Serif 4). The app frame uses the system font.
7. Box shows folders and links. This room shows numbers, terms and a trail.

## Screens

Each screen has a deep link. Add `&t=dark` or `&t=light` to any link to set the theme. Without it, the page follows the system setting.

| Screen | Deep link | States |
|---|---|---|
| 1 Invitation and NDA | `#s=invite` | one |
| 2 Party home | `#s=home` | `st=empty`, `st=loading`, `st=failed`, `st=expired` |
| 3 Numbered index | `#s=index` | search with no match (type in the box) |
| 4 Document viewer, watermarked, read on screen only, with page jump and zoom | `#s=viewer` | `st=failed` |
| 5 Ask a question tied to a page | `#s=ask` | one |
| 6 Owner controls for one party | `#s=controls` | one |

Other flags: `hide=c1,c2,...` hides design choices. `notes=off` hides the dashed Today/New tags.
Sizes: desktop, and phone down to 375 px. At 52rem and below, the rail becomes a top bar and a bottom tab bar.

## What it trades away

- Free browsing. A fixed index asks Compass to keep the numbers stable, so every re-cut of the room costs index work.
- Speed for the party. View-only and watermarks slow down a lender who wants to work offline. Download rights are set per section to soften this.
- Openness. The party sees its own trail line and the approval step. Some owners prefer to say less.
- Desk feel. The serif and the security-print frame lean formal. A team that wants a plain work tool may find it stiff.

## Design choices

Each choice has a checkbox under "Design choices" in the page header. Untick it to hide that choice.

1. **Security-print invitation frame** (`c1`). A guilloche border on the invitation card. Gain: the first screen feels like a bank instrument, not a link to a folder. Loss: decoration on one screen, and it is drawn in script, so it is absent with scripts off. Pick: keep.
2. **Since-your-last-visit digest** (`c2`). The home lists changes since the party's last visit: new documents, new versions, answers. Gain: a returning lender sees what is new in 5 seconds. Loss: the room must track a last visit for each person. Pick: keep.
3. **Access terms on every page** (`c3`). A thin bar under the header: the rights, the end date with days left, and that Compass sees what you open. Gain: the party never has to ask what it may do. Loss: one more line on every page. When it is hidden, the "Rights" row shows in the home and viewer cards instead, so the label shows once. Pick: keep.
4. **Questions pinned to a page area** (`c4`). A question marks a row or area on the page, with a numbered badge. Gain: no "which figure did you mean" round trip. Loss: the viewer needs a mark tool, which costs build time. Pick: keep. Owner grant: yes (it is a new feature beyond the L1/L2 outline).
5. **The party sees the approval step** (`c5`). The question track shows "Lead approves" before "Answered". Gain: the lender knows why an answer takes a day. Loss: it shows an inside step to outside parties. Pick: keep. Owner grant: yes (it shows the approval step to outside parties).
6. **Activity heat for the owner** (`c6`). Sections against the last 14 days, marked by reading time (hollow, hatched, then three solid steps), with a table view. Gain: Capital Markets sees where a lender is spending time, and what it has not opened. Loss: it records time per page for each person, which the agreement must state. Pick: keep. Owner grant: yes (logging reading time needs a line in the NDA).
7. **The index shows a gap for unshared sections** (`c7`). The line "Section 5 is not shared with you" holds the gap in the numbers. Gain: the numbers stay the same for every party, so "6.2" means one thing to everyone. Loss: the party learns that a section exists. Hide it and the gap is silent. Pick: keep, with the line hidden for a party that should not know. Owner grant: yes (it tells a party that a section exists).

Other choices, not hideable:

8. **Download is a dashed control, not absent.** It says why it is off, on hover and on focus, and a press answers beside it. Gain: the party learns the rule at the place it hits it. Loss: one dead-looking button in the toolbar. Pick: keep.
9. **Rights are per section, with three levels.** The levels are read on screen, read and print, and download watermarked. View only is the default for every outside party. Owner grant: yes (default rights for outside parties).
10. **One status line per screen, naming only what is not normal.** Nothing new shows "All is well." Pick: keep.

## Data and tokens

- All names, dates and figures are samples. Parties are named by role. Campus code DFW III is a public code. Figures read "00 MW (sample)".
- No repo tokens exist for this product, so the page uses the house tokens: a 4 px step, an 8 px radius, colours named by role, and the system font for the frame.
- The device list for the repo is unknown (`layout.py devices` printed "unknown"). Drawn at 1280 px and 375 px.

## Critique (impeccable)

DEGRADED: single-context (a designer cannot spawn sub-agents). Assessment A (design review) ran first, then Assessment B (the detector scan). Not run: the live-server overlay and the critique snapshot (`critique-storage` is refused for a designer). Nielsen scores: not scored.

Fixed:
- Text on the document page was 4.0:1 on paper. It is now darker.
- The invitation frame clipped the "Accept" tooltip. The clip is removed.
- The NDA heading skipped from h1 to h3. It is now h2.
- The index columns did not line up between sections, and the column labels repeated in every section. There is now one column header and fixed column widths.
- The step words of the question track showed on every card. Only the current step shows its word now. The other steps are dots with a name for screen readers.
- The "Access ends" date field gave no answer on change. It now answers beside the field.
- "About" repeated on the home question cards. It is removed, because the document number already says it.

## Reviewer fixes (review m3, owner ask 14 Dec 16:13 CST)

The review failed the viewer and the controls at 390 px, light and dark. Changes:

1. Phone viewer. The page now fills the width, edge to edge. The stage scrolls inside itself and allows pinch zoom. Zoom is back in the toolbar: minus, the level, plus (100, 125, 150, 200 %). "Ask about this page" is a full-width toolbar button. The floating button is gone. At 375 px the table text is 11 px at 100 % and the page never scrolls sideways.
2. Thumbnail strip. A jump control reads "Page [3] of 8". The strip fades at the edge that has more pages.
3. Controls on phone. The heat grid labels every other day, each label two columns wide. Selects are 44 px high. The switch has a 52 by 44 px hit area.
4. Heat legend. The levels differ by pattern, not shade only: none is hollow, under 5 minutes is hatched, the rest are solid in three steps. Each swatch has its text label.
5. Index. Filter chips are 44 px high. Each status dot carries its word: New, New version, Opened. The separate legend is removed.
6. Invitation. "Tick the box to continue." shows under the disabled button, in both themes.
7. Home. The answer is a neutral banner. Amber is kept for the access end date only. The "Ask for more time" button moved from the access card into the amber banner.
8. Controls. "people" shows once: the card title is "Team at Bank A (3)". The party header no longer counts people.

Second read, small fixes:

9. The banner links "Read the answer" and "Ask for more time" are 44 px buttons.
10. The viewer's page and zoom buttons are at least 44 px wide.
11. The heat-grid section names wrap to two lines. They are not cut off.
12. Index rows with no status say "Not opened", with a dashed dot.

Checked after the fixes: no console errors. No sideways scroll at 375 and 390 px, every screen and state, light and dark. Renders at 1280 light for all six screens, and the invitation at 375 dark. The label-once check passes on every render.

Not fixed, judged false alarms:
- `cramped-padding` on the invitation card, the page stage and the console bar. They use a fluid padding token that the scan does not resolve. Renders show 16 px or more.
- `cramped-padding` on log and people rows. These are rows with a divider, with 8 px above and below.

## Input needed

- Items 4, 5, 6, 7 and 9 carry Owner grant: yes.
- Should the party see the room's full section list, with gaps marked, or only what it may open (item 7)?
- Should the activity heat show reading time per person, or per party only (item 6)?
