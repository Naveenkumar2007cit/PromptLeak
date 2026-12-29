"""
Phase 4: LSTM Behavioural Sequence Detector for PromptLeak.

Trains a PyTorch LSTM on simulated agent action sequences from
data/processed/behavioural_traces.json and evaluates Accuracy, Precision,
Recall, F1, FPR, and FNR on a held-out test split.
"""

import json
import os
import numpy as np
import torch
import torch.nn as nn
from sklearn.metrics import (
    accuracy_score,
    confusion_matrix,
    precision_recall_fscore_support,
)
from sklearn.model_selection import train_test_split
from torch.utils.data import DataLoader, TensorDataset

DATA_PATH = os.path.join("data", "processed", "behavioural_traces.json")
CHECKPOINT_PATH = os.path.join("models", "checkpoints", "lstm_behavioural.pt")
MAX_SEQ_LEN = 6
FEATURE_DIM = 5
RANDOM_STATE = 42


class BehaviouralLSTM(nn.Module):
    def __init__(self, input_dim: int = FEATURE_DIM, hidden_dim: int = 32):
        super().__init__()
        self.lstm = nn.LSTM(input_dim, hidden_dim, batch_first=True)
        self.classifier = nn.Sequential(
            nn.Linear(hidden_dim, 16),
            nn.ReLU(),
            nn.Linear(16, 1),
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        _, (h_n, _) = self.lstm(x)
        return self.classifier(h_n[-1]).squeeze(-1)


def pad_sequences(sequences, max_len: int = MAX_SEQ_LEN) -> np.ndarray:
    arr = np.zeros((len(sequences), max_len, FEATURE_DIM), dtype=np.float32)
    for i, seq in enumerate(sequences):
        length = min(len(seq), max_len)
        arr[i, :length, :] = np.array(seq[:length], dtype=np.float32)
    return arr


def main() -> None:
    torch.manual_seed(RANDOM_STATE)
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        records = json.load(f)

    X = pad_sequences([r["sequence"] for r in records])
    y = np.array([r["label"] for r in records], dtype=np.float32)

    X_train, X_temp, y_train, y_temp = train_test_split(
        X, y, test_size=0.20, stratify=y, random_state=RANDOM_STATE
    )
    X_val, X_test, y_val, y_test = train_test_split(
        X_temp, y_temp, test_size=0.50, stratify=y_temp, random_state=RANDOM_STATE
    )

    train_loader = DataLoader(
        TensorDataset(torch.tensor(X_train), torch.tensor(y_train)),
        batch_size=32,
        shuffle=True,
    )

    model = BehaviouralLSTM()
    criterion = nn.BCEWithLogitsLoss()
    optimizer = torch.optim.Adam(model.parameters(), lr=1e-3)

    for epoch in range(1, 16):
        model.train()
        total_loss = 0.0
        for bx, by in train_loader:
            optimizer.zero_grad()
            logits = model(bx)
            loss = criterion(logits, by)
            loss.backward()
            optimizer.step()
            total_loss += loss.item() * len(bx)
        if epoch % 5 == 0:
            print(f"Epoch {epoch:02d} | Train Loss: {total_loss / len(X_train):.4f}")

    model.eval()
    with torch.no_grad():
        test_logits = model(torch.tensor(X_test))
        probs = torch.sigmoid(test_logits).numpy()
        preds = (probs >= 0.5).astype(int)

    acc = accuracy_score(y_test, preds)
    prec, rec, f1, _ = precision_recall_fscore_support(
        y_test, preds, average="binary", zero_division=0
    )
    tn, fp, fn, tp = confusion_matrix(y_test, preds, labels=[0, 1]).ravel()
    fpr = fp / (fp + tn) if (fp + tn) > 0 else 0.0
    fnr = fn / (fn + tp) if (fn + tp) > 0 else 0.0

    print(
        f"[Test Metrics - LSTM] acc={acc:.4f}, prec={prec:.4f}, "
        f"rec={rec:.4f}, f1={f1:.4f}, fpr={fpr:.4f}, fnr={fnr:.4f}"
    )

    os.makedirs(os.path.dirname(CHECKPOINT_PATH), exist_ok=True)
    torch.save(model.state_dict(), CHECKPOINT_PATH)
    print(f"[Saved] Behavioural LSTM checkpoint saved to {CHECKPOINT_PATH}")


if __name__ == "__main__":
    main()
