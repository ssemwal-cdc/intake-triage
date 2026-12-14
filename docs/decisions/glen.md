# Weekly status slide for the manager, one command

Status: ruled 2026-12-14 by the owner. Skill `glen` in `skills/glen/`.
Kind: build
Plan: skills/glen/SKILL.md#steps (windows)

- Ruled 2026-12-14 14:00 CST: one short command, `/glen`, that builds the week's slide in one run.
- Ruled 2026-12-14 14:28 CST: the skill lives in this repo, and the owner's sessions for it start here.
- Ruled 2026-12-14 14:28 CST: run it every Monday at 09:30 Central as a local scheduled task, since it needs the owner's computer (Chrome for OneNote, local session transcripts, checkouts, `gh`).
- The run never publishes on its own. It drafts, checks, shows the table, and publishes only on the owner's yes. The deck is shared with the whole org.
- Versioning (ruled 2026-12-03): slide 1 is always this week. Before a week's first edit, slide 1 is copied to `wk-<last Monday>` at the top of Past Weeks. Twelve past weeks are kept.
- Tone (ruled 2026-12-07): the owner's friend, upbeat. Never mention spend brakes or limits; the toolkit row shows output (ruled 2026-11-30). No person names the leadership audience doesn't need.
- First source for every row is the owner's part of the manager's Weekly Agenda OneNote page for the week (owner pointed to it 2026-12-14). Then Teams chats, emails, sessions and repos.
- Toolkit figure (owner, 2026-12-14 14:24 CST, "say 350" for a week of 394): merged PRs across the repos in rows.json, Monday to Monday Central, rounded down to 50. The table shows the raw total so the owner can correct it.
- This repo is public. The real sources (people, chats, links) live in a local `rows.json`, never committed.
- Slide design (owner rulings 2026-11-23 to 2026-12-09): header strip #dfe5e8 with navy Barlow caps and a 3px navy rule; columns Project | What It Is | Latest | Done Looks Like | Due | Blocker, widths 4 x 1fr + 108px + 108px; third header reads "Latest"; group labels "Executive Asks" then "Finance AI Builds" in 250px slate boxes; no diagonals; Due left, Blocker centred; teal In Build, amber Ramping Up, gray Done; Done rows drop the subtext and Due reads Done; band counts exclude Done and never show 0 Blocked; Due says TBD, never N/A; an empty cell is "–".
- Comments on the deck get a reply in their thread plus one line in the session; threads are never resolved unless the owner asks.
- Checks (`skills/glen/tests`) run locally, like `request-slide`; CI does not run them.
