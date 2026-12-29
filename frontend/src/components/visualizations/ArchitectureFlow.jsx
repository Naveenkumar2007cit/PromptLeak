import { useState } from "react";
import { ArrowDown, ShieldAlert, ShieldCheck } from "lucide-react";

const STAGES = [
  {
    id: "input",
    label: "USER INPUT / EXTERNAL CONTENT",
    detail: "Collects user prompts, retrieved RAG documents, PDFs, and external web text.",
  },
  {
    id: "processing",
    label: "INPUT PROCESSING",
    detail: "Extracts text (PyMuPDF), normalizes formatting, and tokenizes sequences.",
  },
  {
    id: "deberta",
    label: "DEBERTA TEXT DETECTOR",
    detail: "Fine-tuned transformer classifies direct/indirect prompt injection attempts.",
  },
  {
    id: "lstm",
    label: "BEHAVIOURAL LSTM ANALYSIS",
    detail: "Evaluates agent tool-call sequences, file access, and outbound requests.",
  },
  {
    id: "risk",
    label: "RISK ASSESSMENT",
    detail: "Fuses text confidence, behavioural anomaly score, and resource sensitivity.",
  },
  {
    id: "policy",
    label: "SECURITY POLICY ENGINE",
    detail: "Decoupled enforcement layer mapping risk levels to policy actions.",
  },
  {
    id: "decision",
    label: "FINAL SECURITY DECISION",
    detail: "Outputs ALLOW, CONFIRM, SANITIZE, or BLOCK with supporting evidence.",
  },
];

export default function ArchitectureFlow() {
  const [selected, setSelected] = useState(STAGES[2]);
  const [mode, setMode] = useState("threat");

  const activeColor = mode === "threat" ? "var(--status-critical)" : "var(--status-safe)";

  return (
    <div
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-lg)",
        padding: "1.5rem",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.75rem",
          marginBottom: "1.25rem",
        }}
      >
        <div className="mono" style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
          SYSTEM PIPELINE — INTERACTIVE FLOW
        </div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button
            type="button"
            onClick={() => setMode("safe")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
              padding: "0.35rem 0.7rem",
              fontSize: "0.8rem",
              borderRadius: "var(--radius-sm)",
              border: `1px solid ${mode === "safe" ? "var(--status-safe)" : "var(--border-subtle)"}`,
              background: mode === "safe" ? "rgba(34,197,94,0.12)" : "var(--bg-elevated)",
              color: "var(--text-primary)",
            }}
          >
            <ShieldCheck size={14} color="#22C55E" />
            Safe Path
          </button>
          <button
            type="button"
            onClick={() => setMode("threat")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
              padding: "0.35rem 0.7rem",
              fontSize: "0.8rem",
              borderRadius: "var(--radius-sm)",
              border: `1px solid ${mode === "threat" ? "var(--status-critical)" : "var(--border-subtle)"}`,
              background: mode === "threat" ? "rgba(239,68,68,0.12)" : "var(--bg-elevated)",
              color: "var(--text-primary)",
            }}
          >
            <ShieldAlert size={14} color="#EF4444" />
            Threat Intercept Path
          </button>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(240px, 1fr) minmax(240px, 1fr)",
          gap: "1.5rem",
          alignItems: "start",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.35rem" }}>
          {STAGES.map((stage, idx) => {
            const isSelected = selected.id === stage.id;
            return (
              <div key={stage.id} style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <button
                  type="button"
                  onClick={() => setSelected(stage)}
                  className="mono"
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "0.6rem 0.85rem",
                    fontSize: "0.78rem",
                    borderRadius: "var(--radius-sm)",
                    background: isSelected ? "var(--bg-elevated)" : "var(--bg-secondary)",
                    border: `1px solid ${isSelected ? activeColor : "var(--border-subtle)"}`,
                    color: "var(--text-primary)",
                  }}
                >
                  <span style={{ color: "var(--text-muted)", marginRight: "0.5rem" }}>
                    0{idx + 1}
                  </span>
                  {stage.label}
                </button>
                {idx < STAGES.length - 1 && (
                  <ArrowDown size={14} style={{ color: activeColor, margin: "0.15rem 0", opacity: 0.75 }} />
                )}
              </div>
            );
          })}
        </div>

        <div
          style={{
            background: "var(--bg-secondary)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "var(--radius-md)",
            padding: "1.25rem",
          }}
        >
          <div className="mono" style={{ fontSize: "0.75rem", color: activeColor, marginBottom: "0.5rem" }}>
            STAGE INSPECTOR
          </div>
          <h3 style={{ margin: "0 0 0.5rem", fontSize: "1.05rem" }}>{selected.label}</h3>
          <p style={{ margin: "0 0 1rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
            {selected.detail}
          </p>
          <div
            className="mono"
            style={{
              fontSize: "0.78rem",
              padding: "0.65rem",
              borderRadius: "var(--radius-sm)",
              background: "var(--bg-primary)",
              border: "1px solid var(--border-subtle)",
              color: mode === "threat" ? "#FCA5A5" : "#86EFAC",
            }}
          >
            {mode === "threat"
              ? "SIMULATED PATH: Malicious instruction + unauthorized file read -> BLOCK"
              : "SIMULATED PATH: Benign summarization + authorized RAG -> ALLOW"}
          </div>
        </div>
      </div>
    </div>
  );
}
