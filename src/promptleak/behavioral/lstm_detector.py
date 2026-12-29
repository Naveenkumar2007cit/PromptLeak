"""LSTM-based behavioural sequence detector wrapper."""

import os
from typing import List
import torch
from src.models.train_lstm import BehaviouralLSTM, pad_sequences

LSTM_PATH = os.path.join("models", "checkpoints", "lstm_behavioural.pt")


class BehaviouralSequenceDetector:
    def __init__(self, model_path: str = LSTM_PATH):
        self.model = None
        if os.path.exists(model_path):
            m = BehaviouralLSTM()
            m.load_state_dict(torch.load(model_path, map_location="cpu"))
            m.eval()
            self.model = m

    @property
    def is_loaded(self) -> bool:
        return self.model is not None

    def predict_proba(self, sequence: List[List[int]]) -> float:
        if self.model is None or not sequence:
            return 0.0
        x = torch.tensor(pad_sequences([sequence]))
        with torch.no_grad():
            return float(torch.sigmoid(self.model(x)).item())
