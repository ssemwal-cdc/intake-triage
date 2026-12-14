"""Edit and check the weekly status deck (a Slides artifact's project folder).

Commands:
  archive  <project_dir> <monday YYYY-MM-DD>   copy slide 1 to wk-<last Monday>, keep 12 past weeks
  set      <project_dir> <monday> <cells.json> write the week heading and each row's Latest line
  check    <project_dir> <monday>              run the slide checks; exit 1 on any failure

cells.json: {"Row Name": "new Latest line", ...}. Row names are the <h3> text on slide 1.
"""
import datetime as dt
import json
import re
import sys
from pathlib import Path

MAX_LINE = 50
KEEP_WEEKS = 12
DASH = "–"
# Wording the owner ruled off the slide: spend brakes and limits never appear.
BANNED = ("brake", "spend limit", "load limit", "cost limit", "budget cap")
COLOURS = {"#2f6f62": "In Build", "#b8641e": "Ramping Up", "#9aa5ab": "Done"}
# The wide text cells (What It Is, Latest, Done Looks Like) carry line-height:1.3.
CELL = re.compile(r'(<p style="[^"]*line-height:1\.3[^"]*">)(.*?)(</p>)', re.S)
HEADING = re.compile(r"(Status Update · Week of )([A-Z][a-z]{2} \d{1,2})")


def week_label(monday: dt.date) -> str:
    return f"{monday:%b} {monday.day}"


def prev_id(monday: dt.date) -> str:
    return f"wk-{monday - dt.timedelta(days=7):%Y-%m-%d}"


def _paths(project: Path):
    return project / "deck.json", project / "slides" / "dense.html"


def archive(project: Path, monday: dt.date) -> str:
    deck_path, dense_path = _paths(project)
    deck = json.loads(deck_path.read_text(encoding="utf-8"))
    prev = prev_id(monday)
    if prev in deck["order"]:
        return f"already saved: {prev}"
    html = dense_path.read_text(encoding="utf-8")
    for old, new in (('<section id="dense"', f'<section id="{prev}"'),
                     ('id="dense-grid"', f'id="{prev}-grid"')):
        if html.count(old) != 1:
            raise SystemExit(f"archive: expected one {old!r} on slide 1, found {html.count(old)}")
        html = html.replace(old, new)
    (project / "slides" / f"{prev}.html").write_text(html, encoding="utf-8")
    past = [prev] + [s for s in deck["order"] if s.startswith("wk-")]
    dropped = past[KEEP_WEEKS:]
    deck["order"] = ["dense"] + past[:KEEP_WEEKS]
    deck["sections"]["s2"]["start"] = prev
    deck_path.write_text(json.dumps(deck), encoding="utf-8")
    return f"saved {prev}; dropped {dropped or 'none'}"


def row_span(html: str, name: str):
    tag = f">{escape(name)}</h3>"
    if html.count(tag) != 1:
        raise SystemExit(f"row {name!r}: expected one heading, found {html.count(tag)}")
    start = html.index(tag)
    nxt = html.find("<h3", start + len(tag))
    return start, (nxt if nxt != -1 else len(html))


def cells_for(html: str, name: str) -> list:
    """The row's What It Is, Latest and Done Looks Like text."""
    a, b = row_span(html, name)
    return [unescape(m.group(2)) for m in CELL.finditer(html[a:b])][:3]


def set_cells(project: Path, monday: dt.date, cells: dict) -> list:
    _, dense_path = _paths(project)
    html = dense_path.read_text(encoding="utf-8")
    if len(HEADING.findall(html)) != 1:
        raise SystemExit("set: expected one 'Week of' heading")
    html = HEADING.sub(lambda m: m.group(1) + week_label(monday), html)
    changed = []
    for name, line in cells.items():
        line = line.strip() or DASH
        problem = line_problem(line)
        if problem:
            raise SystemExit(f"row {name!r}: {problem}")
        a, b = row_span(html, name)
        block = html[a:b]
        found = list(CELL.finditer(block))
        if len(found) < 3:
            raise SystemExit(f"row {name!r}: expected What / Latest / Done cells, found {len(found)}")
        m = found[1]
        old = m.group(2)
        block = block[: m.start(2)] + escape(line) + block[m.end(2):]
        html = html[:a] + block + html[b:]
        changed.append((name, unescape(old), line))
    dense_path.write_text(html, encoding="utf-8")
    return changed


def escape(s: str) -> str:
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def unescape(s: str) -> str:
    return s.replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&")


def line_problem(line: str):
    if len(line) > MAX_LINE:
        return f"line is {len(line)} characters; the limit is {MAX_LINE}"
    low = line.lower()
    for word in BANNED:
        if word in low:
            return f"line uses ruled-out wording {word!r}"
    return None


def check(project: Path, monday: dt.date) -> list:
    deck_path, dense_path = _paths(project)
    html = dense_path.read_text(encoding="utf-8")
    deck = json.loads(deck_path.read_text(encoding="utf-8"))
    fails = []
    heads = [h[1] for h in HEADING.findall(html)]
    if heads != [week_label(monday)]:
        fails.append(f"heading says {heads}, expected {week_label(monday)}")
    prev = prev_id(monday)
    past = [s for s in deck["order"] if s.startswith("wk-")]
    if not past or past[0] != prev or deck["sections"]["s2"]["start"] != prev:
        fails.append(f"last week {prev} is not first in Past Weeks")
    if len(past) > KEEP_WEEKS:
        fails.append(f"{len(past)} past weeks kept; the limit is {KEEP_WEEKS}")
    if re.search(r'<p style="[^"]*">\s*</p>', html):
        fails.append("an empty cell (write a dash)")
    if re.search(r">\s*N/A\s*<", html):
        fails.append("a cell says N/A (write TBD)")
    # Only the Latest line is held to the limit; What It Is and Done Looks Like are owner-set.
    for name in re.findall(r"<h3[^>]*>(.*?)</h3>", html):
        cells = cells_for(html, unescape(name))
        p = line_problem(cells[1]) if len(cells) > 1 else "row has no Latest cell"
        if p:
            fails.append(f"{unescape(name)}: {p}")
    counts = {}
    for colour in re.findall(r'border-left:4px solid (#[0-9a-f]{6})">\s*<div', html):
        label = COLOURS.get(colour)
        if label:
            counts[label] = counts.get(label, 0) + 1
    band = re.search(r'white-space:nowrap[^>]*>([^<]*)</p>', html)
    got = band.group(1).strip() if band else None
    want = " · ".join(f"{counts[k]} {k}" for k in ("In Build", "Ramping Up") if counts.get(k))
    if got != want:
        fails.append(f"band says {got!r}, rows say {want!r}")
    return fails


def main(argv):
    if len(argv) < 3:
        raise SystemExit(__doc__)
    cmd, project, monday = argv[0], Path(argv[1]), dt.date.fromisoformat(argv[2])
    if monday.weekday() != 0:
        raise SystemExit(f"{monday} is not a Monday")
    if cmd == "archive":
        print(archive(project, monday))
    elif cmd == "set":
        cells = json.loads(Path(argv[3]).read_text(encoding="utf-8"))
        for name, old, new in set_cells(project, monday, cells):
            print(f"{name} | {old} | {new}")
    elif cmd == "check":
        fails = check(project, monday)
        print("PASS" if not fails else "FAIL\n- " + "\n- ".join(fails))
        return 1 if fails else 0
    else:
        raise SystemExit(__doc__)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
