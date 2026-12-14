"""Count merged pull requests for the week before a Monday, across the repos in rows.json.

Usage: count.py <rows.json> <monday YYYY-MM-DD>
Prints one line per repo, the total, and the slide figure (total rounded down to 50).
Counts come from the GitHub REST pulls list (decision: counts from REST, never a search).
The repo names come from rows.json so no shell command carries them.
"""
import datetime as dt
import json
import subprocess
import sys

try:
    from zoneinfo import ZoneInfo
    CENTRAL = ZoneInfo("America/Chicago")
except Exception:  # Windows without tzdata: December is CST.
    CENTRAL = dt.timezone(dt.timedelta(hours=-6))


def window(monday: dt.date):
    end = dt.datetime.combine(monday, dt.time(0, 0), CENTRAL).astimezone(dt.timezone.utc)
    return end - dt.timedelta(days=7), end


def floor_to(n: int, step: int) -> int:
    return n - n % step


def merged_in(repo: str, start: dt.datetime, end: dt.datetime) -> int:
    out = subprocess.run(
        ["gh", "api", "--paginate", f"repos/{repo}/pulls?state=closed&per_page=100",
         "--jq", ".[] | .merged_at // empty"],
        capture_output=True, text=True, check=True).stdout
    n = 0
    for line in out.split():
        t = dt.datetime.fromisoformat(line.replace("Z", "+00:00"))
        if start <= t < end:
            n += 1
    return n


def main(argv):
    rows = json.load(open(argv[0], encoding="utf-8"))
    monday = dt.date.fromisoformat(argv[1])
    rule = rows.get("count", {})
    start, end = window(monday)
    total = 0
    for repo in rule.get("repos", []):
        n = merged_in(repo, start, end)
        total += n
        print(f"{repo} {n}")
    step = int(rule.get("round_down_to", 50))
    print(f"total {total} ({start:%Y-%m-%d %H:%MZ} to {end:%Y-%m-%d %H:%MZ})")
    print(f"slide {floor_to(total, step)}+")


if __name__ == "__main__":
    main(sys.argv[1:])
