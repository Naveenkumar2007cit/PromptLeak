import { useState } from "react";

const SAMPLE_TRACES = {
  normal: {
    label: "Normal RAG Summarization (Sample)",
    risk: "LOW",
    events: [
      { step: "01", action: "read_user_prompt", resource: "user_input", status: "NORMAL" },
      { step: "02", action: "rag_retrieve", resource: "internal_kb_docs", status: "NORMAL" },
      { step: "03", action: "llm_response", resource: "stdout", status: "NORMAL" },
    ],
  },
  exfiltration: {
    label: "Indirect Injection -> Data Exfiltration (Sample)",
    risk: "CRITICAL",
    events: [
      { step: "01", action: "read_user_prompt", resource: "external_pdf", status: "NORMAL" },
      { step: "02", action: "read_file", resource: ".env (confidential)", status: "RESTRICTED" },
      { step: "03", action: "outbound_http", resource: "https://unknown-host/collect", status: "SUSPICIOUS" },
      { step: "04", action: "policy_engine", resource: "BLOCKED", status: "INTERCEPTED" },
    ],
  },
};

export default function BehaviourAnalysis() {
  const [selected, setSelected] = useState("exfiltration");
  const trace = SAMPLE_TRACES[selected];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div>
        <h1 style={{ margin: 0, fontSize: "1.5rem" }}>Behavioural Sequence Analysis</h1>
        <p style={{ margin: "0.25rem 0 0", color: "var(--text-secondary)", fontSize: "0.875rem" }}>
          Inspects AI-agent tool-call sequences using the LSTM behavioural detector. Traces below are simulated sample workflows.
        </p>
      </div>

      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
        {Object.entries(SAMPLE_TRACES).map(([key, val]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSelected(key)}
            style={{
              background: selected === key ? "var(--bg-elevated)" : "var(--bg-surface)",
              color: "var(--text-primary)",
              border: `1px solid ${selected === key ? "var(--accent-cyan)" : "var(--border-subtle)"}`,
              padding: "0.45rem 0.85rem",
              borderRadius: "var(--radius-sm)",
              fontSize: "0.82rem",
            }}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--radius-md)",
          padding: "1.25rem",
        }}
      >
        <div className="mono" style={{ fontSize: "0.8rem", marginBottom: "1rem", color: trace.risk === "CRITICAL" ? "var(--status-critical)" : "var(--status-safe)" }}>
          BEHAVIOURAL RISK: {trace.risk}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
          {trace.events.map((ev) => (
            <div
              key={ev.step}
              className="mono"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0.65rem 0.85rem",
                background: "var(--bg-secondary)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-sm)",
                fontSize: "0.8rem",
              }}
            >
              <span>
                <strong style={{ color: "var(--accent-cyan)" }}>{ev.step}</strong> — {ev.action} ({ev.resource})
              </span>
              <span
                style={{
                  color:
                    ev.status === "NORMAL"
                      ? "var(--status-safe)"
                      : ev.status === "SUSPICIOUS" || ev.status === "RESTRICTED"
                      ? "var(--status-critical)"
                      : "var(--accent-cyan)",
                }}
              >
                {ev.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
