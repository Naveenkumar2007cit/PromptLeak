# PromptLeak Architecture

1. **Input Collection & Preprocessing:** Normalizes user prompts, RAG documents, and PDF text (PyMuPDF).
2. **Text Intelligence:** Fine-tuned DeBERTa (`microsoft/deberta-v3-base`) / local baseline classifies prompt injection.
3. **Behavioural Intelligence:** LSTM sequence detector evaluates agent tool-call and resource-access traces.
4. **Risk Assessment & Policy Engine:** Decoupled scoring and enforcement (`ALLOW`, `CONFIRM`, `SANITIZE`, `BLOCK`).
5. **FastAPI + React Dashboard:** Real-time analysis API and SOC monitoring UI.
