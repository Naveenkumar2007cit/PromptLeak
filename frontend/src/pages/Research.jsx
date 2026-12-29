export default function Research() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", maxWidth: 900 }}>
      <div>
        <div className="mono" style={{ fontSize: "0.75rem", color: "var(--accent-cyan)" }}>
          PROBLEM STATEMENT NO. 159
        </div>
        <h1 style={{ margin: "0.25rem 0 0.5rem", fontSize: "1.65rem" }}>
          PromptLeak: Research Foundation &amp; Methodology
        </h1>
        <p style={{ margin: 0, color: "var(--text-secondary)" }}>
          Behavioral Deep Learning for Prompt-Injection and Data-Exfiltration Detection in LLM Agents.
        </p>
      </div>

      <section
        id="architecture"
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--radius-md)",
          padding: "1.25rem",
        }}
      >
        <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>Verified References</h2>
        <ul style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.7 }}>
          <li>
            <strong>DeBERTa (ICLR 2021):</strong> Pengcheng He, Xiaodong Liu, Jianfeng Gao, Weizhu Chen —{" "}
            <em>DeBERTa: Decoding-enhanced BERT with Disentangled Attention</em>.
          </li>
          <li>
            <strong>PromptShield (ACM CODASPY 2025):</strong> Dennis Jacob, Hend Alzahrani, Zhanhao Hu, Basel Alomair, David Wagner —{" "}
            <em>PromptShield: Deployable Detection for Prompt Injection Attacks</em>.
          </li>
          <li>
            <strong>Indirect Prompt Injection (2023):</strong> Kai Greshake et al. —{" "}
            <em>Not what you&apos;ve signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection</em>.
          </li>
        </ul>
      </section>
    </div>
  );
}
