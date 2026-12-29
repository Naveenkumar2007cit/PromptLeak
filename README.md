# PromptLeak

**PromptLeak: Behavioral Deep Learning for Prompt-Injection and Data-Exfiltration Detection in LLM Agents**

- **Problem Statement No.:** 159
- **Problem Statement Title:** Prompt Injection Attack Detection for LLM Applications Using Fine-Tuned DeBERTa on Prompt Injection Datasets
- **Status:** Initial repository setup (Phase 1 & 2 in progress)

## Overview
PromptLeak is a modular, research-oriented security framework designed to detect direct/indirect prompt injection attacks and potential data-exfiltration behaviour in LLM-powered applications and AI agents.

### Planned Architecture
1. **Text-Based Detection:** Fine-tuned DeBERTa (`microsoft/deberta-v3-base`) for prompt-injection classification.
2. **Behavioural Sequence Detection (Research Extension):** LSTM-based sequence detector analyzing agent tool-call and resource-access traces.
3. **Combined Risk Assessment & Policy Engine:** Decoupled risk scoring and enforcement (`ALLOW`, `BLOCK`, `SANITIZE`, `CONFIRM`).
4. **Backend & Dashboard:** FastAPI service + React security dashboard.

## Repository Structure
*(To be populated as phases progress)*
- `docs/` — Literature review, architecture notes, and experimental reports
- `src/` — Core detection, behavioural, risk, policy, and backend modules
- `notebooks/` — Dataset exploration and training notebooks
- `frontend/` — React security dashboard
