# PromptLeak — Literature Review & Research Foundation

## 1. Core Papers

### Paper 1: DeBERTa
- **Title:** DeBERTa: Decoding-enhanced BERT with Disentangled Attention
- **Authors:** Pengcheng He, Xiaodong Liu, Jianfeng Gao, Weizhu Chen
- **Year / Venue:** 2021, ICLR
- **Problem Addressed:** Improving transformer language representations over BERT/RoBERTa.
- **Methodology:** Disentangled attention (separating content and relative position embeddings) and an enhanced mask decoder.
- **Relevance to PromptLeak:** Serves as the primary text-classification backbone (`microsoft/deberta-v3-base`) for Problem Statement No. 159.

### Paper 2: PromptShield
- **Title:** PromptShield: Deployable Detection for Prompt Injection Attacks
- **Authors:** Dennis Jacob, Hend Alzahrani, Zhanhao Hu, Basel Alomair, David Wagner
- **Year / Venue:** 2025, ACM CODASPY (Fifteenth ACM Conference on Data and Application Security and Privacy)
- **Problem Addressed:** Existing prompt injection detectors often suffer from high false-positive rates (FPR) or lack realistic application-structured benchmarks.
- **Methodology:** Introduces the PromptShield benchmark covering conversational and application-structured data, and evaluates fine-tuned detectors in low-FPR regimes.
- **Relevance to PromptLeak:** Motivates evaluating PromptLeak not just on accuracy/F1, but specifically on **False Positive Rate (FPR)** and **False Negative Rate (FNR)** in realistic application contexts.

### Paper 3: Indirect Prompt Injection
- **Title:** Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection
- **Authors:** Kai Greshake, Sahar Abdelnabi, Shailesh Mishra, Christoph Endres, Thorsten Holz, Mario Fritz
- **Year / Venue:** 2023, ACM AISec / arXiv
- **Problem Addressed:** Demonstrates how malicious instructions hidden in external content (webpages, emails, documents) can hijack LLM-integrated applications and trigger unauthorized actions.
- **Relevance to PromptLeak:** Directly motivates PromptLeak's hybrid architecture—detecting attacks that originate in external content and manifest through agent tool calls and data exfiltration.

## 2. Research Gap & Contribution
Text-only classifiers inspect prompts in isolation and can miss multi-step or indirect attacks where the malicious intent only becomes evident in the **sequence of agent actions** (e.g., unexpected file reads followed by outbound network requests). PromptLeak investigates whether combining fine-tuned DeBERTa (text) with an LSTM-based behavioural sequence detector (actions) improves detection over text-only baselines.
