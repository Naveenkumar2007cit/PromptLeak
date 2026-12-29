import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import {
  Activity,
  BarChart3,
  BookOpen,
  FileSearch,
  LayoutDashboard,
  Menu,
  Settings,
  ShieldAlert,
  X,
} from "lucide-react";
import { PromptLeakLogo } from "../components/navigation/Navbar";
import { checkHealth } from "../services/api";

const NAV_ITEMS = [
  { label: "Overview", to: "/dashboard", icon: LayoutDashboard },
  { label: "Prompt Scanner", to: "/scanner", icon: FileSearch },
  { label: "Behaviour Analysis", to: "/behaviour", icon: Activity },
  { label: "Security Events", to: "/dashboard#events", icon: ShieldAlert },
  { label: "Model Performance", to: "/performance", icon: BarChart3 },
  { label: "Research & Docs", to: "/research", icon: BookOpen },
  { label: "Settings", to: "/settings", icon: Settings },
];

export default function DashboardLayout() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [health, setHealth] = useState({ online: false });

  useEffect(() => {
    checkHealth().then(setHealth);
  }, []);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg-primary)" }}>
      {/* Sidebar */}
      <aside
        style={{
          width: 240,
          background: "var(--bg-secondary)",
          borderRight: "1px solid var(--border-subtle)",
          padding: "1.25rem 0.85rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
        className={sidebarOpen ? "sidebar open" : "sidebar"}
      >
        <div>
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              padding: "0 0.5rem 1.25rem",
              borderBottom: "1px solid var(--border-subtle)",
              marginBottom: "1rem",
              fontWeight: 600,
            }}
          >
            <PromptLeakLogo />
            <span>PromptLeak</span>
          </Link>

          <nav style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.65rem",
                    padding: "0.55rem 0.75rem",
                    borderRadius: "var(--radius-md)",
                    fontSize: "0.875rem",
                    color: active ? "var(--accent-cyan)" : "var(--text-secondary)",
                    background: active ? "rgba(56, 217, 245, 0.08)" : "transparent",
                  }}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div
          className="mono"
          style={{
            padding: "0.75rem",
            borderRadius: "var(--radius-md)",
            background: "var(--bg-surface)",
            border: "1px solid var(--border-subtle)",
            fontSize: "0.75rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginBottom: "0.25rem" }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: health.online ? "var(--status-safe)" : "var(--status-warning)",
              }}
            />
            <span>{health.online ? "API: ONLINE" : "API: DEMO MODE"}</span>
          </div>
          <div style={{ color: "var(--text-muted)" }}>
            {health.online ? "FastAPI Connected" : "Start uvicorn for live inference"}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <header
          style={{
            height: 56,
            borderBottom: "1px solid var(--border-subtle)",
            background: "var(--bg-secondary)",
            padding: "0 1.25rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <button
              type="button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="mobile-menu-btn"
              style={{
                display: "none",
                background: "transparent",
                border: "1px solid var(--border-subtle)",
                color: "var(--text-primary)",
                padding: "0.35rem",
                borderRadius: "var(--radius-sm)",
              }}
            >
              {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
            <span className="mono" style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
              SOC MONITOR // PROBLEM STATEMENT 159
            </span>
          </div>

          <Link
            to="/"
            style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}
          >
            Back to Landing
          </Link>
        </header>

        <main style={{ padding: "1.5rem", maxWidth: 1200, width: "100%", margin: "0 auto" }}>
          <Outlet context={{ health }} />
        </main>
      </div>
    </div>
  );
}
