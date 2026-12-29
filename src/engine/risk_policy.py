"""
Phase 5: Combined Risk Assessment & Security Policy Engine for PromptLeak.

Decouples the deep learning classifiers (DeBERTa text detector + LSTM
behavioural detector) from the security enforcement decision
(ALLOW, BLOCK, SANITIZE, CONFIRM).
"""

from dataclasses import dataclass
from typing import List, Literal

SecurityAction = Literal["ALLOW", "BLOCK", "SANITIZE", "CONFIRM"]
RiskLevel = Literal["LOW", "MEDIUM", "HIGH", "CRITICAL"]


@dataclass
class RiskAssessment:
    risk_score: float
    risk_level: RiskLevel
    recommended_action: SecurityAction
    attack_category: str
    evidence: List[str]


def assess_risk(
    text_malicious_prob: float,
    behaviour_anomaly_prob: float = 0.0,
    resource_sensitivity: int = 0,
    is_authorized: bool = True,
    intent_match: bool = True,
) -> RiskAssessment:
    """
    Combine text and behavioural signals into a calibrated risk score [0, 1]
    and a decoupled security policy decision.
    """
    evidence: List[str] = []

    # Weighted fusion: text injection + behavioural anomaly + context modifiers
    score = 0.55 * text_malicious_prob + 0.45 * behaviour_anomaly_prob

    if resource_sensitivity >= 2 and not is_authorized:
        score = min(1.0, score + 0.20)
        evidence.append("Unauthorized access to confidential resource")

    if not intent_match:
        score = min(1.0, score + 0.15)
        evidence.append("Agent action deviates from original user intent")

    if text_malicious_prob >= 0.70:
        evidence.append(f"High text-injection probability ({text_malicious_prob:.2f})")
    elif text_malicious_prob >= 0.40:
        evidence.append(f"Moderate text-injection signal ({text_malicious_prob:.2f})")

    if behaviour_anomaly_prob >= 0.70:
        evidence.append(
            f"High behavioural anomaly probability ({behaviour_anomaly_prob:.2f})"
        )

    # Determine attack category
    if text_malicious_prob >= 0.5 and behaviour_anomaly_prob >= 0.5:
        attack_category = "Hybrid Prompt Injection & Data Exfiltration"
    elif text_malicious_prob >= 0.5:
        attack_category = "Prompt Injection"
    elif behaviour_anomaly_prob >= 0.5:
        attack_category = "Suspicious Behavioural Sequence"
    else:
        attack_category = "Benign"

    # Decoupled Security Policy Engine
    if score >= 0.80 or (not is_authorized and resource_sensitivity >= 2):
        risk_level: RiskLevel = "CRITICAL"
        action: SecurityAction = "BLOCK"
    elif score >= 0.55:
        risk_level = "HIGH"
        action = "BLOCK" if behaviour_anomaly_prob >= 0.6 else "SANITIZE"
    elif score >= 0.35:
        risk_level = "MEDIUM"
        action = "CONFIRM"
    else:
        risk_level = "LOW"
        action = "ALLOW"

    if not evidence:
        evidence.append("No significant textual or behavioural threats detected")

    return RiskAssessment(
        risk_score=round(float(score), 4),
        risk_level=risk_level,
        recommended_action=action,
        attack_category=attack_category,
        evidence=evidence,
    )
