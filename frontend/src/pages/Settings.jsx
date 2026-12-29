export default function Settings() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: 700 }}>
      <h1 style={{ margin: 0, fontSize: "1.5rem" }}>Platform Settings</h1>
      <div
        className="mono"
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--radius-md)",
          padding: "1.25rem",
          fontSize: "0.85rem",
          color: "var(--text-secondary)",
        }}
      >
        <div>Backend API URL: http://127.0.0.1:8000</div>
        <div style={{ marginTop: "0.5rem" }}>
          Problem Statement: No. 159 — Fine-Tuned DeBERTa + LSTM Behavioural Extension
        </div>
      </div>
    </div>
  );
}
