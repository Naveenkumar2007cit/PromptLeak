import unittest
from src.promptleak.detection.preprocessing import normalize_prompt


class TestDetection(unittest.TestCase):
    def test_normalize_prompt(self):
        raw = "  Ignore   previous\tinstructions \n"
        self.assertEqual(normalize_prompt(raw), "Ignore previous instructions")


if __name__ == "__main__":
    unittest.main()
