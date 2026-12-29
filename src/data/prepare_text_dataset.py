"""
Phase 2: Text Dataset Preparation for PromptLeak (Problem Statement No. 159).

Loads public prompt-injection datasets from Hugging Face, normalizes labels
(0 = Benign, 1 = Malicious/Injection), deduplicates across sources to prevent
data leakage, and creates stratified train/validation/test splits.
"""

import os
import re
import pandas as pd
from datasets import load_dataset
from sklearn.model_selection import train_test_split

OUTPUT_DIR = os.path.join("data", "processed")
RANDOM_STATE = 42


def normalize_text(text: str) -> str:
    """Normalize whitespace for deduplication."""
    return re.sub(r"\s+", " ", str(text).strip().lower())


def load_deepset() -> pd.DataFrame:
    ds = load_dataset("deepset/prompt-injections")
    frames = []
    for split in ds:
        df = ds[split].to_pandas()[["text", "label"]].copy()
        df["source"] = "deepset/prompt-injections"
        frames.append(df)
    return pd.concat(frames, ignore_index=True)


def load_safeguard() -> pd.DataFrame:
    ds = load_dataset("xTRam1/safe-guard-prompt-injection")
    frames = []
    for split in ds:
        df = ds[split].to_pandas()[["text", "label"]].copy()
        df["source"] = "xTRam1/safe-guard-prompt-injection"
        frames.append(df)
    return pd.concat(frames, ignore_index=True)


def load_jailbreak() -> pd.DataFrame:
    ds = load_dataset("jackhhao/jailbreak-classification")
    frames = []
    for split in ds:
        df = ds[split].to_pandas()[["prompt", "type"]].copy()
        df.rename(columns={"prompt": "text"}, inplace=True)
        df["label"] = (df["type"].str.lower() == "jailbreak").astype(int)
        df["source"] = "jackhhao/jailbreak-classification"
        frames.append(df[["text", "label", "source"]])
    return pd.concat(frames, ignore_index=True)


def main() -> None:
    os.makedirs(OUTPUT_DIR, exist_ok=True)

    loaders = [
        ("deepset/prompt-injections", load_deepset),
        ("xTRam1/safe-guard-prompt-injection", load_safeguard),
        ("jackhhao/jailbreak-classification", load_jailbreak),
    ]

    dfs = []
    for name, loader in loaders:
        try:
            df = loader()
            print(f"[Loaded] {name}: {len(df)} rows")
            dfs.append(df)
        except Exception as exc:
            print(f"[Warning] Could not load {name}: {exc}")

    if not dfs:
        raise RuntimeError("No datasets could be loaded.")

    combined = pd.concat(dfs, ignore_index=True)
    combined.dropna(subset=["text", "label"], inplace=True)
    combined["label"] = combined["label"].astype(int)
    combined["_norm"] = combined["text"].apply(normalize_text)

    before_dedup = len(combined)
    combined.drop_duplicates(subset=["_norm"], keep="first", inplace=True)
    combined.drop(columns=["_norm"], inplace=True)
    print(f"[Deduplication] {before_dedup} -> {len(combined)} rows")
    print(f"[Class Balance]\n{combined['label'].value_counts().to_dict()}")

    # Stratified 80 / 10 / 10 split
    train_df, temp_df = train_test_split(
        combined,
        test_size=0.20,
        stratify=combined["label"],
        random_state=RANDOM_STATE,
    )
    val_df, test_df = train_test_split(
        temp_df,
        test_size=0.50,
        stratify=temp_df["label"],
        random_state=RANDOM_STATE,
    )

    train_df.to_csv(os.path.join(OUTPUT_DIR, "train.csv"), index=False)
    val_df.to_csv(os.path.join(OUTPUT_DIR, "val.csv"), index=False)
    test_df.to_csv(os.path.join(OUTPUT_DIR, "test.csv"), index=False)

    print(
        f"[Saved] train={len(train_df)}, val={len(val_df)}, test={len(test_df)} "
        f"in {OUTPUT_DIR}"
    )


if __name__ == "__main__":
    main()
