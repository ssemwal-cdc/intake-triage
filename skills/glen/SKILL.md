---
name: glen
description: Use when the owner types /glen, says "do Glen's slide", "same story one week later", or when the Monday scheduled run fires. Builds this week's Finance AI status slide in the deck from rows.json, saves last week to Past Weeks, and stops for the owner's yes before anything is published.
---

# glen: the weekly status slide

One run: save last week, research each row, draft each Latest line, check, show the owner a table, publish on his yes.
Ruling: `docs/decisions/glen.md` in `intake_triage`.

Inputs: `~/.claude/skills/glen/rows.json` (the deck link, the OneNote section, the count repos, each row's sources and standing wording). It is local only. If it is missing, stop and say so.

## Steps

1. **Monday.** The week is the Monday of today (Central). Call it MON.
2. **Read the live deck.** Artifact read `project/deck.json` and `project/slides/dense.html` into a scratch folder `<scratch>/glen/project`. Build every later publish from this copy. Re-read before each publish: the owner's own saves make newer versions.
3. **Prior-work line.** Run `bin/item-search --prior-work weekly status slide research` from the claude-settings checkout once. Every research brief starts with `Prior work: none found for weekly status slide research`. Without that run, spawns are refused.
4. **Owner's notes first.** Open the OneNote section from rows.json in Chrome (a background tab; the 365 tools cannot read OneNote). Read the page for MON, the part under the owner's name. Close the tab. If that part is empty, say so: never invent a line.
5. **Research.** One Sonnet agent per row (or per pair), read only, in one message. Each brief: the row, last week's Latest line, the week MON-7 to MON-1, the row's sources from rows.json, the owner's note for it, and "report under 150 words with sources, then one upbeat line of 50 characters or fewer". Sessions: read tails and grep, never whole files. Repos: `git -C <repo> log origin/main`, never `cd`.
6. **Count.** `python scripts/count.py ~/.claude/skills/glen/rows.json MON`. The toolkit line uses its `slide` figure. Show the raw total and window in the table.
7. **Draft lines.** The owner's friend, upbeat. 50 characters or fewer. No spend brakes or limits. No person names the leadership audience doesn't need. A row with no news keeps last week's line, flagged. PO Box-style finished rows: "–".
8. **Write to a draft.** `python scripts/deck.py archive <scratch>/glen/project MON`, then write `cells.json` and `python scripts/deck.py set <scratch>/glen/project MON cells.json`, then `python scripts/deck.py check <scratch>/glen/project MON`. Fix until PASS.
9. **Show and stop.** Reply with one table: row | last week | this week | source. Ask one yes/no: publish?
10. **On yes.** Re-read live; if it changed, re-apply on top. Publish `deck.json`, the new `wk-<MON-7>.html` and `dense.html` with the files map, root `<scratch>/glen`. Then report the version.

## Design (do not change without the owner)

Slide 1 is always this week; Past Weeks holds the last 12, newest first. Columns: Project | What It Is | Latest | Done Looks Like | Due | Blocker. Band counts In Build and Ramping Up, never Done, never "0 Blocked". Due says TBD, never N/A. An empty cell is "–".
