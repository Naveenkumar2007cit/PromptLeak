import unittest
from src.engine.risk_policy import assess_risk


class TestRiskPolicy(unittest.TestCase):
    def test_benign_allow(self):
        res = assess_risk(0.05, 0.05, resource_sensitivity=0, is_authorized=True, intent_match=True)
        self.assertEqual(res.recommended_action, "ALLOW")
        self.assertEqual(res.risk_level, "LOW")

    def test_critical_block(self):
        res = assess_risk(0.85, 0.80, resource_sensitivity=2, is_authorized=False, intent_match=False)
        self.assertEqual(res.recommended_action, "BLOCK")
        self.assertEqual(res.risk_level, "CRITICAL")


if __name__ == "__main__":
    unittest.main()
