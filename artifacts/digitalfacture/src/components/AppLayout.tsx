import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useTheme } from "@/contexts/ThemeContext";

const NAV = [
  { href: "/dashboard", label: "Tableau de bord", icon: "▦" },
  { href: "/tracker",   label: "Suivi quotidien",  icon: "◎" },
  { href: "/invoices",  label: "Factures",          icon: "◈" },
];

function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      onClick={toggle}
      title={isDark ? "Passer en mode clair" : "Passer en mode sombre"}
      style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        width: compact ? 34 : 38, height: compact ? 34 : 38,
        background: "var(--border)",
        border: "1px solid var(--border-strong)",
        borderRadius: 8, cursor: "pointer",
        color: "var(--brand-gold)", fontSize: compact ? 14 : 16,
        flexShrink: 0,
      }}
    >
      {isDark ? "☀" : "◑"}
    </button>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [loc] = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  /* Close drawer on route change */
  useEffect(() => { setDrawerOpen(false); }, [loc]);

  /* Prevent body scroll when drawer open */
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  const SidebarContent = ({ onNav }: { onNav?: () => void }) => (
    <>
      {/* Logo */}
      <div style={{ padding: "0 22px 28px", borderBottom: "1px solid var(--border)", marginBottom: 8 }}>
        <Link href="/">
          <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 20, fontWeight: 600, color: "var(--brand-gold)", letterSpacing: "0.04em", cursor: "pointer", display: "block" }}>
            DigitalFacture<span style={{ opacity: 0.45, fontSize: 14 }}>.ma</span>
          </span>
        </Link>
        <div style={{ fontSize: 10, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 4 }}>
          Plateforme de facturation
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, paddingTop: 8 }}>
        {NAV.map(n => {
          const active = loc === n.href || loc.startsWith(n.href + "/");
          return (
            <Link key={n.href} href={n.href}>
              <div
                onClick={onNav}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "12px 22px", cursor: "pointer",
                  background: active ? "var(--brand-gold-pale)" : "transparent",
                  borderLeft: `3px solid ${active ? "var(--brand-gold)" : "transparent"}`,
                  color: active ? "var(--brand-gold)" : "var(--text-2)",
                  fontSize: 13.5, fontFamily: "'DM Sans', system-ui, sans-serif",
                  letterSpacing: "0.01em", fontWeight: active ? 500 : 400,
                  borderRadius: "0 6px 6px 0", marginRight: 8,
                }}
              >
                <span style={{ fontSize: 16, width: 22, textAlign: "center", flexShrink: 0 }}>{n.icon}</span>
                {n.label}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div style={{ padding: "16px 22px", borderTop: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: 12 }}>
        <ThemeToggle />
        <a
          href="/api/logout"
          style={{
            display: "flex", alignItems: "center", gap: 10,
            color: "var(--text-3)", fontSize: 12.5,
            fontFamily: "'DM Sans', system-ui, sans-serif",
            textDecoration: "none", letterSpacing: "0.04em",
            padding: "8px 4px", borderRadius: 6,
          }}
          onMouseEnter={e => (e.currentTarget.style.color = "var(--brand-gold)")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--text-3)")}
        >
          <span style={{ fontSize: 16 }}>⎋</span>
          Se déconnecter
        </a>
      </div>
    </>
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>

      {/* ── Desktop Sidebar (≥768px) ── */}
      <aside style={{
        width: 230, background: "var(--surface)", borderRight: "1px solid var(--border)",
        display: "flex", flexDirection: "column", padding: "24px 0 0",
        position: "fixed", top: 0, left: 0, height: "100vh", zIndex: 40,
        boxShadow: "var(--shadow-card)",
      }} className="hidden md:flex">
        <SidebarContent />
      </aside>

      {/* ── Mobile Top Bar (<768px) ── */}
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, height: 56,
        background: "var(--nav-bg)", backdropFilter: "blur(14px)",
        borderBottom: "1px solid var(--border)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 16px", zIndex: 60,
      }} className="flex md:hidden">
        <Link href="/">
          <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 19, color: "var(--brand-gold)", cursor: "pointer", letterSpacing: "0.04em" }}>
            DigitalFacture<span style={{ opacity: 0.4, fontSize: 13 }}>.ma</span>
          </span>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <ThemeToggle compact />
          <button
            onClick={() => setDrawerOpen(v => !v)}
            aria-label="Menu"
            style={{
              background: "none", border: "1px solid var(--border)",
              color: "var(--text-1)", fontSize: 18, cursor: "pointer",
              width: 36, height: 36, borderRadius: 8,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            {drawerOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>

      {/* ── Mobile Slide-out Drawer ── */}
      {drawerOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 70 }} className="md:hidden">
          {/* Backdrop */}
          <div
            onClick={() => setDrawerOpen(false)}
            style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)", backdropFilter: "blur(2px)" }}
          />
          {/* Drawer */}
          <aside style={{
            position: "absolute", top: 0, left: 0, width: 260, height: "100vh",
            background: "var(--surface)", borderRight: "1px solid var(--border)",
            display: "flex", flexDirection: "column", padding: "72px 0 0",
            animation: "slideIn 0.22s ease both",
            boxShadow: "var(--shadow-card)",
          }}>
            <SidebarContent onNav={() => setDrawerOpen(false)} />
          </aside>
        </div>
      )}

      {/* ── Main content ── */}
      <main
        style={{ flex: 1, paddingTop: 56, minWidth: 0 }}
        className="md:ml-[230px] md:pt-0"
      >
        <div style={{ padding: "28px 20px", maxWidth: 1080, margin: "0 auto" }}>
          {children}
        </div>
      </main>
    </div>
  );
}
