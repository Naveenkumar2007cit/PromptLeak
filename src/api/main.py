"""
Phase 6: FastAPI Backend for PromptLeak.

Exposes /health, /analyze, and /logs endpoints, integrating real-time text
classification (local baseline or fine-tuned DeBERTa), the trained LSTM
behavioural detector, and the Risk Assessment & Security Policy Engine.
"""

import os
from datetime import datetime, timezone
from typing import List, Optional

import joblib
import torch
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from src.engine.risk_policy import assess_risk
from src.models.train_lstm import BehaviouralLSTM, pad_sequences

TEXT_MODEL_PATH = os.path.join("models", "checkpoints", "text_baseline.joblib")
LSTM_MODEL_PATH = os.path.join("models", "checkpoints", "lstm_behavioural.pt")

text_model = joblib.load(TEXT_MODEL_PATH) if os.path.exists(TEXT_MODEL_PATH) else None

lstm_model = BehaviouralLSTM()
if os.path.exists(LSTM_MODEL_PATH):
    lstm_model.load_state_dict(torch.load(LSTM_MODEL_PATH, map_location="cpu"))
    lstm_model.eval()
else:
    lstm_model = None

app = FastAPI(
    title="PromptLeak Security API",
    description="Behavioral Deep Learning for Prompt-Injection and Data-Exfiltration Detection",
    version="0.2.0",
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
    text_malicious_prob: Optional[float] = Field(None, ge=0.0, le=1.0)
    behaviour_anomaly_prob: Optional[float] = Field(None, ge=0.0, le=1.0)
    action_sequence: Optional[List[List[int]]] = None
    resource_sensitivity: int = Field(0, ge=0, le=2)
    is_authorized: bool = True
    intent_match: bool = True


@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "PromptLeak",
        "text_model_loaded": text_model is not None,
        "lstm_model_loaded": lstm_model is not None,
    }


@app.post("/analyze")
def analyze(req: AnalyzeRequest):
    if req.text_malicious_prob is not None:
        text_prob = req.text_malicious_prob
    elif text_model is not None:
        text_prob = float(text_model.predict_proba([req.prompt])[0][1])
    else:
        text_prob = 0.0

    if req.behaviour_anomaly_prob is not None:
        behav_prob = req.behaviour_anomaly_prob
    elif lstm_model is not None and req.action_sequence:
        x = torch.tensor(pad_sequences([req.action_sequence]))
        with torch.no_grad():
            behav_prob = float(torch.sigmoid(lstm_model(x)).item())
    else:
        behav_prob = 0.0

    result = assess_risk(
        text_malicious_prob=text_prob,
        behaviour_anomaly_prob=behav_prob,
        resource_sensitivity=req.resource_sensitivity,
        is_authorized=req.is_authorized,
        intent_match=req.intent_match,
    )
    event = {
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "prompt_preview": req.prompt[:120],
        "text_malicious_prob": round(text_prob, 4),
        "behaviour_anomaly_prob": round(behav_prob, 4),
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
