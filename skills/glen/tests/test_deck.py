"""Checks for the weekly deck scripts. Run: python -m unittest discover -s skills/glen/tests"""
import datetime as dt
import json
import shutil
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).parent
sys.path.insert(0, str(HERE.parent / "scripts"))
import count  # noqa: E402
import deck  # noqa: E402

MON = dt.date(2026, 12, 14)


class DeckTest(unittest.TestCase):
    def setUp(self):
        self.dir = Path(tempfile.mkdtemp())
        shutil.copytree(HERE / "fixture", self.dir / "project")
        self.p = self.dir / "project"

    def tearDown(self):
        shutil.rmtree(self.dir)

    def order(self):
        return json.loads((self.p / "deck.json").read_text(encoding="utf-8"))["order"]

    def test_archive_saves_last_week_first(self):
        deck.archive(self.p, MON)
        self.assertEqual(self.order()[:2], ["dense", "wk-2026-12-07"])
        saved = (self.p / "slides" / "wk-2026-12-07.html").read_text(encoding="utf-8")
        self.assertIn('<section id="wk-2026-12-07"', saved)
        self.assertNotIn('id="dense', saved)

    def test_archive_twice_is_a_no_op(self):
        deck.archive(self.p, MON)
        self.assertIn("already saved", deck.archive(self.p, MON))
        self.assertEqual(self.order().count("wk-2026-12-07"), 1)

    def test_archive_keeps_twelve_weeks(self):
        for i in range(14):
            deck.archive(self.p, MON + dt.timedelta(days=7 * i))
        past = [s for s in self.order() if s.startswith("wk-")]
        self.assertEqual(len(past), 12)
        self.assertEqual(past[0], "wk-2027-03-08")

    def test_set_writes_latest_cell_only(self):
        deck.archive(self.p, MON)
        changed = deck.set_cells(self.p, MON, {"Alpha Row": "New alpha line"})
        self.assertEqual(changed, [("Alpha Row", "Old alpha line", "New alpha line")])
        html = (self.p / "slides" / "dense.html").read_text(encoding="utf-8")
        self.assertIn(">New alpha line<", html)
        self.assertIn(">Alpha what it is<", html)
        self.assertIn(">Alpha done looks like<", html)
        self.assertIn("Week of Dec 14", html)

    def test_set_refuses_long_line(self):
        with self.assertRaises(SystemExit):
            deck.set_cells(self.p, MON, {"Alpha Row": "x" * 51})

    def test_set_refuses_ruled_out_wording(self):
        with self.assertRaises(SystemExit):
            deck.set_cells(self.p, MON, {"Alpha Row": "Spend brakes set"})

    def test_set_refuses_unknown_row(self):
        with self.assertRaises(SystemExit):
            deck.set_cells(self.p, MON, {"No Such Row": "line"})

    def test_blank_line_becomes_dash(self):
        deck.set_cells(self.p, MON, {"Beta Row": "  "})
        html = (self.p / "slides" / "dense.html").read_text(encoding="utf-8")
        self.assertEqual(deck.cells_for(html, "Beta Row")[1], deck.DASH)

    def test_check_passes_after_archive_and_set(self):
        deck.archive(self.p, MON)
        deck.set_cells(self.p, MON, {"Alpha Row": "New alpha line"})
        self.assertEqual(deck.check(self.p, MON), [])

    def test_check_fails_without_archive(self):
        deck.set_cells(self.p, MON, {"Alpha Row": "New alpha line"})
        self.assertTrue(any("Past Weeks" in f for f in deck.check(self.p, MON)))

    def test_check_fails_on_band_mismatch(self):
        deck.archive(self.p, MON)
        deck.set_cells(self.p, MON, {})
        f = self.p / "slides" / "dense.html"
        f.write_text(f.read_text(encoding="utf-8").replace("1 In Build · 1 Ramping Up", "2 In Build · 0 Blocked"), encoding="utf-8")
        self.assertTrue(any("band" in x for x in deck.check(self.p, MON)))

    def test_check_fails_on_na(self):
        deck.archive(self.p, MON)
        deck.set_cells(self.p, MON, {})
        f = self.p / "slides" / "dense.html"
        f.write_text(f.read_text(encoding="utf-8").replace(">Q4 End<", ">N/A<"), encoding="utf-8")
        self.assertTrue(any("N/A" in x for x in deck.check(self.p, MON)))


    def test_check_fails_on_long_latest_but_not_long_what(self):
        deck.archive(self.p, MON)
        deck.set_cells(self.p, MON, {})
        f = self.p / "slides" / "dense.html"
        html = f.read_text(encoding="utf-8").replace(">Alpha what it is<", ">" + "w" * 60 + "<")
        f.write_text(html, encoding="utf-8")
        self.assertEqual(deck.check(self.p, MON), [])
        f.write_text(html.replace(">Old beta line<", ">" + "b" * 60 + "<"), encoding="utf-8")
        self.assertTrue(any("Beta Row" in x for x in deck.check(self.p, MON)))


class CountTest(unittest.TestCase):
    def test_window_is_monday_to_monday_central(self):
        start, end = count.window(MON)
        self.assertEqual(end.isoformat(), "2026-12-14T06:00:00+00:00")
        self.assertEqual(start.isoformat(), "2026-12-07T06:00:00+00:00")

    def test_floor(self):
        self.assertEqual(count.floor_to(394, 50), 350)
        self.assertEqual(count.floor_to(400, 50), 400)


if __name__ == "__main__":
    unittest.main()
