# Mockup 4: campus-first data room

Designer kind: directed. Direction: the room is the physical portfolio, not a folder tree.
Sample data only. The mockup uses the house tokens (4 px step, 8 px radius, system font), because the data room has no repo tokens yet.

## The idea

- The home screen is a table: one row per campus, one column per topic.
- A campus row opens into its buildings plus a "Campus-wide" row, for the substation, the parcel and the entity.
- Each cell shows complete, stale, missing, not indexed yet, or not held at this level. Each state has its own shape and colour.
- "Not indexed yet" is its own state, so a campus whose files still sit in Box never looks empty or complete.
- A deal room is a saved cut of that table: you tick campus rows and topic columns. The room follows the portfolio, and a new version reaches parties only after the owner publishes it.
- The gaps list is the same cut, filtered to stale, missing and not indexed cells. Launch stays off until each gap is closed or waived with a reason.
- The one bold element is the coverage table. The build, room and gaps screens reuse it, so the idea reads as one system.

## Screens and deep links

File: `mockup-4-campus.html`. Add `&t=dark` or `&t=light` to any link. With no theme in the link, the system setting applies.

1. Portfolio coverage: `#s=portfolio`. States: `#s=portfolio&state=loading`, `&state=failed`, `&state=empty`.
2. Campus drill-down: `#s=campus&c=dfw3`, with a site plan where you pick a building. Also `c=ord1`, `chi`, `yyz` (not indexed) and `mxp`.
3. Build a deal room: `#s=build`. It has deal-type presets, the table with checkboxes, parties with access and expiry, and live counts.
4. Deal room as the owner sees it: `#s=room&deal=abs` (live). A draft room is at `#s=room&deal=lender`.
5. Gaps before launch: `#s=gaps&deal=lender`, plus `deal=chi`, `deal=abs` (live) and `deal=new` (the room being built). Empty state: `#s=gaps&state=empty`.

Sizes drawn: 1440 px desktop with a side nav, and 375 px phone with a bottom tab bar. Below 44rem the table shows glyphs only.

## What it trades away

- **Folder browsing.** No one browses a folder tree. A document that fits no campus, building or topic needs a home, such as a corporate pseudo-campus.
- **Detail on the phone.** At 375 px the table shows state only, not counts. You open a campus to read the counts.
- **The fixed topic list.** The seven topics are the columns. A new topic adds a column, and past about nine the phone table stops fitting.
- **A familiar look.** Parties who are used to the bank's room may look for a folder index. The parties' own view is not drawn here.

## Choices

1. **Rows are campuses, then buildings, then a Campus-wide row.**
   - Gain: matches how the team talks about assets, and gives a building-level gap one obvious home.
   - Loss: corporate and entity papers need a place.
   - Pick: Campus-wide row for each campus, plus entity papers under the KYC topic. Owner grant: no.
2. **"Not indexed yet" is a fifth state.**
   - Gain: no false "empty" or "complete" while the Box migration runs.
   - Loss: one more glyph to learn.
   - Pick: keep it. Owner grant: no.
3. **A deal room is a live selection, and changes wait in a "Changes to publish" tray.**
   - Gain: no copied folders, and nothing reaches a party unseen.
   - Loss: the owner must publish each change.
   - Pick: tray. Hide it with the reviewer control "Hide changes to publish". Owner grant: yes (it sets how outside parties get updates).
4. **Launch is locked until each gap is closed or waived with a written reason.**
   - Gain: no room launches with a silent hole.
   - Loss: one more step before launch.
   - Pick: lock. Owner grant: yes (it adds a launch rule).
5. **Drafted answers inside the room, with sign-off by the Capital Markets lead only.**
   - Gain: shows the L1/L2 autofill with one approver.
   - Loss: the room screen gets long.
   - Pick: keep. The lead ticks the drafts they checked, presses "Approve selected (n)", then confirms "Send n answers to Lender: Bank A under your sign-off?". Each attachment is a preview link that opens a watermarked page in place. Hide the panel with "Hide drafted answers". Owner grant: no.
6. **A site plan on the campus screen.**
   - Gain: you pick a building where it is on the site.
   - Loss: each campus needs a plan drawing, and this mockup draws a generic grid.
   - Pick: keep. Each building is a tile button with its state glyph, so the plan does not lean on colour alone. A substation tile holds the campus-wide papers. Plan text is 12 px or larger on the phone. Hide it with "Hide site plan" to get a chip row instead. Owner grant: no.
7. **Deal-type presets (ABS issue, Lender pack, Campus sale, Blank) pre-tick rows and columns.**
   - Gain: a new room starts in seconds.
   - Loss: the presets are guesses until Capital Markets confirms them.
   - Pick: keep. Owner grant: no.

## Reviewer fixes (owner, 16:13 CST Dec 14 2026)

Source: reviews/m4.md (6 of 20 checks passed).

1. Roll-up cells: the worst known state (Complete, Stale, Missing) wins and shows a count, such as 24/24. "Not indexed yet" shows only when every held building is not indexed, and it has no count. "Not held" shows only when no building holds the topic.
2. A building under construction counts as "Not held yet" for the topics it cannot have. Its detail says why. Example: DFW III Bldg 4. Only a building marked under construction gives that reason. Any other building says "Not held: no document of this topic belongs to this building." Example: YYZ Bldg 3, Lease.
3. Room on the phone: the sign-off queue comes first, before the alert, the slice, the parties and the log. The header button reads "7 wait for your sign-off" and jumps to the queue. On the desktop the queue sits under the slice, beside the tray and the log.
4. Attachments are preview links. Approval is "Approve selected" with one confirm step (choice 5).
5. Form field borders use `--line-strong` (light #7A8691, dark #6E7D8B), which gives 3:1 or more against the surface.
6. The Access select on the build screen stacks full width under 30rem.
7. Site-plan tiles carry the state glyph, and plan text is 12 px or larger (choice 6).
8. The "not held" dash uses `--muted`.
9. Coarse pointer: buttons, chips, links, toggles, crumbs, row pickers, row expanders, campus links, labels and fields are 44 px or more. Checkboxes are 22 px inside a 44 px label. Exception: the table's column checkboxes are 44 px tall and as wide as the column. On the phone a long campus name wraps to two lines instead of being cut off.
10. A cell left out of the room fades only its glyph: 0.75 opacity in light, 0.62 in dark. Glyphs keep 3:1 or more (lowest: light Stale 3.3:1). The count keeps full `--muted` at 4.5:1 or more.
11. The room alert counts gaps by state: "This room has 4 gaps: 1 missing, 3 out of date."
12. Each gap row starts with its topic, then the gap, then the campus, the building and the topic owner's role to ask.
13. The reviewer bar starts closed below 64rem, so the product shows first on the phone.

## Critique pass (impeccable, degraded)

DEGRADED: single-context (no sub-agent tool, so both assessments ran one after the other here). PRODUCT.md and DESIGN.md do not exist, so the review read only the brief context.

- Fixed: the live-room alert said items "went out of date after launch", which the data cannot prove. It now says "are out of date or missing".
- Fixed: a draft room titled its request panel "Requests from Lender: Bank A" on every deal. A draft now shows "Requests".
- Fixed: "Edit selection" opened an unrelated new room. It now loads that deal's own selection, under the title "Edit deal room".
- Fixed: the gaps legend listed Complete and Not held, which never show there. It now lists only the states on the screen.
- Fixed: on the phone the main action was out of thumb reach. The build screen now has a bar above the tab bar.
- Fixed: the failed-read state drew the table with every cell unknown, which looked like "not indexed". It now shows only the alert and Try again.
- Kept: label_once counts the topic names more than once on the gaps screen. Each gap row starts with its topic, so the repeat is row data, not a repeated label.
- Kept: the detector flagged the striped Missing glyph as decoration. It is a hatch that means "missing", so this is a false positive.
- Open: the parties' own view, and the access-log filters, are not drawn.
