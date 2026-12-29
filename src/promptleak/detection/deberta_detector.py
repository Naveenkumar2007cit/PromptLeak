"""Text-based prompt injection detector wrapper (DeBERTa / local baseline)."""

import os
import joblib
from src.promptleak.detection.preprocessing import normalize_prompt

BASELINE_PATH = os.path.join("models", "checkpoints", "text_baseline.joblib")


class TextInjectionDetector:
    def __init__(self, model_path: str = BASELINE_PATH):
        self.model = joblib.load(model_path) if os.path.exists(model_path) else None

    @property
    def is_loaded(self) -> bool:
        return self.model is not None

    def predict_proba(self, text: str) -> float:
        if self.model is None:
            return 0.0
        cleaned = normalize_prompt(text)
        return float(self.model.predict_proba([cleaned])[0][1])
