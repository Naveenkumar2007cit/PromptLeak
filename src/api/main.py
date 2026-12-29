"""
Phase 6: FastAPI Backend for PromptLeak.

Exposes /health, /analyze, and /logs endpoints, integrating the Risk
Assessment & Security Policy Engine with in-memory event logging.
"""

from datetime import datetime, timezone
from typing import List, Optional
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from src.engine.risk_policy import assess_risk

app = FastAPI(
    title="PromptLeak Security API",
    description="Behavioral Deep Learning for Prompt-Injection and Data-Exfiltration Detection",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

EVENT_LOGS: List[dict] = []


class AnalyzeRequest(BaseModel):
    prompt: str = Field(..., min_length=1)
    text_malicious_prob: float = Field(0.0, ge=0.0, le=1.0)
    behaviour_anomaly_prob: float = Field(0.0, ge=0.0, le=1.0)
    resource_sensitivity: int = Field(0, ge=0, le=2)
    is_authorized: bool = True
    intent_match: bool = True


@app.get("/health")
def health():
    return {"status": "ok", "service": "PromptLeak"}


@app.post("/analyze")
def analyze(req: AnalyzeRequest):
    result = assess_risk(
        text_malicious_prob=req.text_malicious_prob,
        behaviour_anomaly_prob=req.behaviour_anomaly_prob,
        resource_sensitivity=req.resource_sensitivity,
        is_authorized=req.is_authorized,
        intent_match=req.intent_match,
    )
    event = {
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "prompt_preview": req.prompt[:120],
        "risk_score": result.risk_score,
        "risk_level": result.risk_level,
        "recommended_action": result.recommended_action,
        "attack_category": result.attack_category,
        "evidence": result.evidence,
    }
    EVENT_LOGS.insert(0, event)
    return event


@app.get("/logs")
def get_logs(limit: Optional[int] = 50):
    return {"logs": EVENT_LOGS[:limit]}
