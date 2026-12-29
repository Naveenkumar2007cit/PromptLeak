import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { fetchLogs } from "../services/api";

const SAMPLE_SERIES = [
  { time: "09:00", safe: 120, threats: 4, suspicious: 7 },
  { time: "10:00", safe: 145, threats: 8, suspicious: 11 },
  { time: "11:00", safe: 132, threats: 3, suspicious: 5 },
  { time: "12:00", safe: 168, threats: 12, suspicious: 15 },
  { time: "13:00", safe: 154, threats: 6, suspicious: 9 },
  { time: "14:00", safe: 190, threats: 9, suspicious: 12 },
];

export default function Dashboard() {
  const { health } = useOutletContext();
  const [logs, setLogs] = useState([]);
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    if (health?.online) {
      fetchLogs(25)
        .then((d) => setLogs(d.logs || []))
        .catch(() => {});
    }
  }, [health]);

  const filteredLogs =
    filter === "ALL"
      ? logs
      : logs.filter((l) => l.risk_level === filter);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: "1.5rem" }}>Security Operations Overview</h1>
          <p style={{ margin: "0.2rem 0 0", color: "var(--text-secondary)", fontSize: "0.875rem" }}>
            Overview metrics below are clearly labelled sample telemetry; live events populate from FastAPI when online.
          </p>
        </div>
      </div>

      {/* Overview Metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0.85rem" }}>
        {[
          { label: "Total Prompts (Sample)", value: "1,284", color: "var(--text-primary)" },
          { label: "Threats Detected (Sample)", value: "42", color: "var(--status-critical)" },
          { label: "Safe Requests (Sample)", value: "1,183", color: "var(--status-safe)" },
          { label: "Suspicious Agent Acts (Sample)", value: "59", color: "var(--status-warning)" },
          { label: "Detection Rate (Sample)", value: "96.4%", color: "var(--accent-cyan)" },
        ].map((m) => (
          <div
            key={m.label}
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-md)",
              padding: "1rem",
            }}
          >
            <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginBottom: "0.35rem" }}>
              {m.label}
            </div>
            <div className="mono" style={{ fontSize: "1.45rem", fontWeight: 700, color: m.color }}>
              {m.value}
            </div>
          </div>
        ))}
      </div>

      {/* Threat Activity Graph + Model Health */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1rem" }}>
        <div
          style={{
            background: "var(--bg-surface)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "var(--radius-md)",
            padding: "1.15rem",
          }}
        >
          <div style={{ fontSize: "0.9rem", fontWeight: 600, marginBottom: "0.85rem" }}>
            Threat Activity (Sample Time-Series)
          </div>
          <div style={{ width: "100%", height: 220 }}>
            <ResponsiveContainer>
              <AreaChart data={SAMPLE_SERIES}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "#0D1118",
                    border: "1px solid rgba(148,163,184,0.2)",
                    fontSize: 12,
                  }}
                />
                <Area type="monotone" dataKey="safe" stroke="#22C55E" fill="rgba(34,197,94,0.12)" />
                <Area type="monotone" dataKey="suspicious" stroke="#F59E0B" fill="rgba(245,158,11,0.12)" />
                <Area type="monotone" dataKey="threats" stroke="#EF4444" fill="rgba(239,68,68,0.15)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div
          style={{
            background: "var(--bg-surface)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "var(--radius-md)",
            padding: "1.15rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.65rem",
          }}
        >
          <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>Model Health (Honest Status)</div>
          {[
            { k: "API Connectivity", v: health?.online ? "Connected" : "Offline (Demo Mode)" },
            { k: "Text Classifier", v: health?.text_model_loaded ? "Loaded (Baseline)" : "Not Loaded" },
            { k: "Behavioural LSTM", v: health?.lstm_model_loaded ? "Loaded" : "Not Loaded" },
            { k: "DeBERTa Fine-Tune", v: "Pending GPU Run" },
          ].map((row) => (
            <div
              key={row.k}
              className="mono"
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "0.78rem",
                padding: "0.45rem 0",
                borderBottom: "1px solid var(--border-subtle)",
              }}
            >
              <span style={{ color: "var(--text-secondary)" }}>{row.k}</span>
              <span style={{ color: "var(--accent-cyan)" }}>{row.v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Security Events */}
      <div
        id="events"
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--radius-md)",
          padding: "1.15rem",
          overflowX: "auto",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.85rem" }}>
          <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>Recent Security Events</div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="mono"
            style={{
              background: "var(--bg-primary)",
              color: "var(--text-primary)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-sm)",
              padding: "0.3rem 0.6rem",
              fontSize: "0.78rem",
            }}
          >
            <option value="ALL">All Risk Levels</option>
            <option value="CRITICAL">CRITICAL</option>
            <option value="HIGH">HIGH</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="LOW">LOW</option>
          </select>
        </div>

        {filteredLogs.length === 0 ? (
          <div style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
            No live events recorded yet. Run an analysis in the Prompt Scanner to populate logs.
          </div>
        ) : (
          <table className="mono" style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" }}>
            <thead>
              <tr style={{ color: "var(--text-secondary)", borderBottom: "1px solid var(--border-subtle)", textAlign: "left" }}>
                <th style={{ padding: "0.5rem" }}>Timestamp</th>
                <th style={{ padding: "0.5rem" }}>Category</th>
                <th style={{ padding: "0.5rem" }}>Risk</th>
                <th style={{ padding: "0.5rem" }}>Action</th>
                <th style={{ padding: "0.5rem" }}>Prompt Preview</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((l, i) => (
                <tr key={i} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                  <td style={{ padding: "0.5rem" }}>{new Date(l.timestamp).toLocaleTimeString()}</td>
                  <td style={{ padding: "0.5rem" }}>{l.attack_category}</td>
                  <td style={{ padding: "0.5rem" }}>{l.risk_level} ({l.risk_score})</td>
                  <td style={{ padding: "0.5rem" }}>{l.recommended_action}</td>
                  <td style={{ padding: "0.5rem", maxWidth: 280, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {l.prompt_preview}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
