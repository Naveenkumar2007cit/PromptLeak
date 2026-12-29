import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Code2, ArrowUpRight } from "lucide-react";

export function PromptLeakLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2L4 5.5V11.5C4 16.5 7.4 20.9 12 22C16.6 20.9 20 16.5 20 11.5V5.5L12 2Z"
        stroke="#38D9F5"
        strokeWidth="1.6"
        fill="rgba(56, 217, 245, 0.08)"
      />
      <path
        d="M9 12L11 14L15 10"
        stroke="#14B8A6"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { label: "Overview", to: "/#overview" },
    { label: "Technology", to: "/#technology" },
    { label: "Detection", to: "/#detection" },
    { label: "Research", to: "/research" },
    { label: "Documentation", to: "/research#architecture" },
  ];

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(8, 11, 16, 0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0.75rem 1.25rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        <Link
          to="/"
          style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontWeight: 600 }}
        >
          <PromptLeakLogo />
          <span style={{ letterSpacing: "-0.02em", fontSize: "1.05rem" }}>PromptLeak</span>
        </Link>

        <nav
          className="desktop-nav"
          style={{ display: "flex", alignItems: "center", gap: "1.5rem", fontSize: "0.875rem" }}
        >
          {links.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              style={{
                color:
                  location.pathname === item.to ? "var(--accent-cyan)" : "var(--text-secondary)",
                transition: "color 0.15s",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <a
            href="https://github.com/Naveenkumar2007cit/PromptLeak"
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
              fontSize: "0.85rem",
              color: "var(--text-secondary)",
              padding: "0.4rem 0.7rem",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <Code2 size={15} />
            <span>GitHub</span>
          </a>
          <Link
            to="/dashboard"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
              fontSize: "0.85rem",
              fontWeight: 600,
              color: "#080B10",
              background: "var(--accent-cyan)",
              padding: "0.45rem 0.85rem",
              borderRadius: "var(--radius-md)",
            }}
          >
            <span>Launch Dashboard</span>
            <ArrowUpRight size={15} />
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
            className="mobile-menu-btn"
            style={{
              display: "none",
              background: "transparent",
              border: "1px solid var(--border-subtle)",
              color: "var(--text-primary)",
              padding: "0.4rem",
              borderRadius: "var(--radius-md)",
            }}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          style={{
            padding: "0.75rem 1.25rem 1rem",
            borderTop: "1px solid var(--border-subtle)",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          {links.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => setOpen(false)}
              style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
