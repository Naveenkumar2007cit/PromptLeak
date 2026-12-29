"""
Fast local text-classification baseline (TF-IDF + LogisticRegression) trained on
data/processed/{train,test}.csv so the PromptLeak website can perform real-time
prompt-injection scoring locally on CPU.
"""

import os
import joblib
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score
from sklearn.pipeline import Pipeline

DATA_DIR = os.path.join("data", "processed")
MODEL_PATH = os.path.join("models", "checkpoints", "text_baseline.joblib")


def main() -> None:
    train_df = pd.read_csv(os.path.join(DATA_DIR, "train.csv"))
    test_df = pd.read_csv(os.path.join(DATA_DIR, "test.csv"))

    pipeline = Pipeline(
        [
            ("tfidf", TfidfVectorizer(max_features=25000, ngram_range=(1, 2))),
            ("clf", LogisticRegression(max_iter=1000, class_weight="balanced")),
        ]
    )

    pipeline.fit(train_df["text"].astype(str), train_df["label"])
    preds = pipeline.predict(test_df["text"].astype(str))
    acc = accuracy_score(test_df["label"], preds)
    f1 = f1_score(test_df["label"], preds)
    print(f"[Baseline Text Model] test_acc={acc:.4f}, test_f1={f1:.4f}")

    os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)
    joblib.dump(pipeline, MODEL_PATH)
    print(f"[Saved] {MODEL_PATH}")


if __name__ == "__main__":
    main()
