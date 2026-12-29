export default function ModelPerformance() {
  const experiments = [
    {
      model: "Local Text Baseline (TF-IDF + LogReg)",
      dataset: "11,561 deduplicated prompts (test=1,157)",
      acc: "0.9818",
      f1: "0.9693",
      status: "Observed (Local CPU)",
    },
    {
      model: "Behavioural LSTM",
      dataset: "2,000 simulated agent traces (test=200)",
      acc: "1.0000",
      f1: "1.0000",
      status: "Observed (Simulated Data)",
    },
    {
      model: "Fine-Tuned DeBERTa-v3-base",
      dataset: "11,561 deduplicated prompts",
      acc: "Pending GPU Run",
      f1: "Pending GPU Run",
      status: "Script Ready (train_deberta.py)",
    },
    {
      model: "Combined Hybrid (DeBERTa + LSTM)",
      dataset: "Paired text + behavioural benchmark",
      acc: "Pending Evaluation",
      f1: "Pending Evaluation",
      status: "Planned (Phase 8)",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div>
        <h1 style={{ margin: 0, fontSize: "1.5rem" }}>Model Performance &amp; Evaluation</h1>
        <p style={{ margin: "0.25rem 0 0", color: "var(--text-secondary)", fontSize: "0.875rem" }}>
          All metrics below reflect actual observed runs; unexecuted experiments are explicitly marked as pending.
        </p>
      </div>

      <div
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--radius-md)",
          padding: "1.25rem",
          overflowX: "auto",
        }}
      >
        <table className="mono" style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.82rem" }}>
          <thead>
            <tr style={{ color: "var(--text-secondary)", borderBottom: "1px solid var(--border-subtle)", textAlign: "left" }}>
              <th style={{ padding: "0.6rem" }}>Model</th>
              <th style={{ padding: "0.6rem" }}>Dataset</th>
              <th style={{ padding: "0.6rem" }}>Accuracy</th>
              <th style={{ padding: "0.6rem" }}>F1-Score</th>
              <th style={{ padding: "0.6rem" }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {experiments.map((exp) => (
              <tr key={exp.model} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                <td style={{ padding: "0.6rem" }}>{exp.model}</td>
                <td style={{ padding: "0.6rem", color: "var(--text-secondary)" }}>{exp.dataset}</td>
                <td style={{ padding: "0.6rem", color: "var(--accent-cyan)" }}>{exp.acc}</td>
                <td style={{ padding: "0.6rem", color: "var(--accent-cyan)" }}>{exp.f1}</td>
                <td style={{ padding: "0.6rem" }}>{exp.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
