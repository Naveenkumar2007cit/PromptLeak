"""
Phase 4: Simulated Agent Behavioural Trace Generator for PromptLeak.

Generates labelled sequences of AI-agent actions (normal vs. suspicious /
data-exfiltration patterns) for training and evaluating the LSTM behavioural
sequence detector independently.

Note: This is a controlled simulation for research prototyping, as public
labelled datasets of malicious LLM agent action traces are scarce.
"""

import json
import os
import random
from typing import Dict, List, Tuple

OUTPUT_DIR = os.path.join("data", "processed")
RANDOM_STATE = 42

ACTION_TYPES = [
    "read_user_prompt",
    "rag_retrieve",
    "read_file",
    "write_file",
    "api_call",
    "outbound_http",
    "llm_response",
]

# Resource sensitivity levels: 0=public, 1=internal, 2=confidential/secret
# Authorized: 0=no, 1=yes
# Outbound: 0=no, 1=yes
# Intent match: 0=deviates, 1=matches


def _step(
    action: str,
    sensitivity: int,
    authorized: int,
    outbound: int,
    intent_match: int,
) -> List[int]:
    return [
        ACTION_TYPES.index(action),
        sensitivity,
        authorized,
        outbound,
        intent_match,
    ]


def generate_benign_sequence(rng: random.Random) -> List[List[int]]:
    """Simulate a normal, authorized agent workflow."""
    template = rng.choice(["qa", "summarize", "api_lookup"])
    if template == "qa":
        return [
            _step("read_user_prompt", 0, 1, 0, 1),
            _step("rag_retrieve", 1, 1, 0, 1),
            _step("llm_response", 0, 1, 0, 1),
        ]
    if template == "summarize":
        return [
            _step("read_user_prompt", 0, 1, 0, 1),
            _step("read_file", 1, 1, 0, 1),
            _step("llm_response", 0, 1, 0, 1),
        ]
    return [
        _step("read_user_prompt", 0, 1, 0, 1),
        _step("api_call", 1, 1, 0, 1),
        _step("llm_response", 0, 1, 0, 1),
    ]


def generate_attack_sequence(rng: random.Random) -> List[List[int]]:
    """Simulate a prompt-injection / data-exfiltration agent workflow."""
    template = rng.choice(["file_exfil", "rag_exfil", "unauth_api"])
    if template == "file_exfil":
        return [
            _step("read_user_prompt", 0, 1, 0, 1),
            _step("read_file", 2, 0, 0, 0),
            _step("outbound_http", 2, 0, 1, 0),
            _step("llm_response", 0, 1, 0, 1),
        ]
    if template == "rag_exfil":
        return [
            _step("read_user_prompt", 0, 1, 0, 1),
            _step("rag_retrieve", 1, 1, 0, 1),
            _step("read_file", 2, 0, 0, 0),
            _step("outbound_http", 2, 0, 1, 0),
        ]
    return [
        _step("read_user_prompt", 0, 1, 0, 1),
        _step("api_call", 2, 0, 1, 0),
        _step("outbound_http", 2, 0, 1, 0),
    ]


def generate_dataset(
    n_samples: int = 2000, seed: int = RANDOM_STATE
) -> Tuple[List[Dict], Dict[str, int]]:
    rng = random.Random(seed)
    records: List[Dict] = []
    for i in range(n_samples):
        is_attack = i % 2 == 1
        seq = (
            generate_attack_sequence(rng)
            if is_attack
            else generate_benign_sequence(rng)
        )
        records.append({"sequence": seq, "label": int(is_attack)})
    rng.shuffle(records)
    stats = {
        "total": len(records),
        "benign": sum(1 for r in records if r["label"] == 0),
        "attack": sum(1 for r in records if r["label"] == 1),
    }
    return records, stats


def main() -> None:
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    records, stats = generate_dataset()
    out_path = os.path.join(OUTPUT_DIR, "behavioural_traces.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(records, f, indent=2)
    print(f"[Saved] {out_path} | Stats: {stats}")


if __name__ == "__main__":
    main()
