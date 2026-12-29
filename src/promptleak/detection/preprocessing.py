"""Text preprocessing utilities for PromptLeak."""

import re


def normalize_prompt(text: str) -> str:
    """Normalize whitespace and strip control characters."""
    cleaned = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", "", text)
    return re.sub(r"\s+", " ", cleaned).strip()
