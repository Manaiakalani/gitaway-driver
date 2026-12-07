import tempfile
import unittest
from datetime import date, timedelta
from pathlib import Path

from PIL import Image, ImageSequence

from drive import Calendar, render
from handling import simulate
from responsive import export


class DriveTests(unittest.TestCase):
    def test_calendar_reads_github_level(self):
        c = Calendar()
        c.feed('<table><td data-date="2025-05-12" data-level="3"></td></table>')
        self.assertEqual(c.levels, {date(2025, 5, 12): 3})

    def test_repeatable_motion(self):
        poses = simulate(293)
        self.assertEqual(poses, simulate(293))
        self.assertGreater(poses[-1][0], 960)

    def test_offline_outputs(self):
        days = {date(2025, 1, 5) + timedelta(days=i): i % 5 for i in range(365)}
        with tempfile.TemporaryDirectory() as d:
            base = Path(d) / "test"
            render(days, base)
            export(base)
            for name, size in [
                ("test.gif", (960, 216)),
                ("test.webp", (960, 216)),
                ("test-mobile.webp", (480, 108)),
            ]:
                with self.subTest(name=name), Image.open(Path(d) / name) as im:
                    self.assertEqual(im.size, size)
                    self.assertEqual(im.info["loop"], 0)
                    total = 0
                    for f in ImageSequence.Iterator(im):
                        f.load()
                        total += f.info["duration"]
                    self.assertEqual(total, 11720)
