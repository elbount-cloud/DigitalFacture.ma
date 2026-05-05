import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useTheme } from "@/contexts/ThemeContext";

const NAV = [
  { href: "/dashboard", label: "Tableau de bord", icon: "▦" },
  { href: "/tracker",   label: "Suivi quotidien",  icon: "◎" },
  { href: "/invoices",  label: "Factures",          icon: "◈" },
];

const TOP_H = 52; // px — height of the universal top bar
const SIDE_W = 224; // px — desktop sidebar width

/* ── Branded logout overlay ── */
function LogoutOverlay() {
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "#0D1B2A",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 28,
    }}>
      {/* Spinner ring */}
      <div style={{
        width: 52, height: 52, borderRadius: "50%",
        border: "2px solid rgba(200,169,110,0.20)",
        borderTopColor: "#C8A96E",
        animation: "spin 0.9s linear infinite",
      }} />
      <div style={{ textAlign: "center" }}>
        <div style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: 22, color: "#C8A96E", letterSpacing: "0.04em", marginBottom: 8,
        }}>DigitalFacture<span style={{ opacity: 0.4, fontSize: 15 }}>.ma</span></div>
        <div style={{
          fontFamily: "'DM Sans', system-ui, sans-serif",
          fontSize: 12, color: "rgba(245,241,234,0.40)",
          letterSpacing: "0.12em", textTransform: "uppercase",
        }}>Déconnexion en cours…</div>
      </div>
    </div>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [loc] = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  /* Close drawer on route change */
  useEffect(() => { setDrawerOpen(false); }, [loc]);

  /* Lock body scroll when drawer is open */
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  function handleLogout(e: React.MouseEvent) {
    e.preventDefault();
    setLoggingOut(true);
    /* Small delay so branded screen renders before browser navigates */
    setTimeout(() => { window.location.href = "/api/logout"; }, 600);
  }

  /* ── Shared sidebar nav content ── */
  const SidebarNav = ({ onNav }: { onNav?: () => void }) => (
    <>
      {/* Logo block */}
      <div style={{ padding: "0 20px 22px", borderBottom: "1px solid var(--border)", marginBottom: 6 }}>
        <Link href="/">
          <span style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 19, fontWeight: 600, color: "var(--brand-gold)",
            letterSpacing: "0.04em", cursor: "pointer", display: "block",
          }}>
            DigitalFacture<span style={{ opacity: 0.4, fontSize: 13 }}>.ma</span>
          </span>
        </Link>
        <div style={{ fontSize: 10, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 3 }}>
          Plateforme de facturation
        </div>
      </div>

      {/* Nav links */}
      <nav style={{ flex: 1, paddingTop: 6 }}>
        {NAV.map(n => {
          const active = loc === n.href || loc.startsWith(n.href + "/");
          return (
            <Link key={n.href} href={n.href}>
              <div
                onClick={onNav}
                style={{
                  display: "flex", alignItems: "center", gap: 11,
                  padding: "11px 20px", cursor: "pointer",
                  background: active ? "var(--brand-gold-pale)" : "transparent",
                  borderLeft: `3px solid ${active ? "var(--brand-gold)" : "transparent"}`,
                  color: active ? "var(--brand-gold)" : "var(--text-2)",
                  fontSize: 13.5, fontFamily: "'DM Sans', system-ui, sans-serif",
                  letterSpacing: "0.01em", fontWeight: active ? 500 : 400,
                  borderRadius: "0 6px 6px 0", marginRight: 8,
                }}
              >
                <span style={{ fontSize: 15, width: 20, textAlign: "center", flexShrink: 0 }}>{n.icon}</span>
                {n.label}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Logout only — NO theme toggle here */}
      <div style={{ padding: "14px 20px", borderTop: "1px solid var(--border)" }}>
        <button
          onClick={handleLogout}
          style={{
            display: "flex", alignItems: "center", gap: 10,
            background: "none", border: "none", cursor: "pointer",
            color: "var(--text-3)", fontSize: 12.5,
            fontFamily: "'DM Sans', system-ui, sans-serif",
            letterSpacing: "0.04em", padding: "6px 0", width: "100%", textAlign: "left",
          }}
          onMouseEnter={e => (e.currentTarget.style.color = "var(--brand-gold)")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--text-3)")}
        >
          <span style={{ fontSize: 15 }}>⎋</span>
          Se déconnecter
        </button>
      </div>
    </>
  );

  return (
    <>
      {loggingOut && <LogoutOverlay />}

      <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>

        {/* ── Universal Top Bar (all screen sizes) ── */}
        <header style={{
          position: "fixed", top: 0, left: 0, right: 0, height: TOP_H,
          background: "var(--nav-bg)", backdropFilter: "blur(16px)",
          borderBottom: "1px solid var(--border)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 16px", zIndex: 60,
        }}>
          {/* Left: logo (mobile) or spacer (desktop, sidebar has logo) */}
          <div className="flex md:hidden">
            <Link href="/">
              <span style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 18, color: "var(--brand-gold)", cursor: "pointer", letterSpacing: "0.04em",
              }}>
                DigitalFacture<span style={{ opacity: 0.4, fontSize: 12 }}>.ma</span>
              </span>
            </Link>
          </div>
          <div className="hidden md:block" style={{ width: SIDE_W - 16 }} />

          {/* Right: theme toggle + hamburger (mobile) */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {/* ── SINGLE theme toggle, top-right, always visible ── */}
            <button
              onClick={toggle}
              title={isDark ? "Mode clair" : "Mode sombre"}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                width: 34, height: 34,
                background: "var(--brand-gold-pale)",
                border: "1px solid var(--border-strong)",
                borderRadius: 8, cursor: "pointer",
                color: "var(--brand-gold)", fontSize: 15, flexShrink: 0,
              }}
            >
              {isDark ? "☀" : "◑"}
            </button>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setDrawerOpen(v => !v)}
              aria-label="Menu"
              className="flex md:hidden"
              style={{
                background: "none", border: "1px solid var(--border)",
                color: "var(--text-1)", fontSize: 18, cursor: "pointer",
                width: 34, height: 34, borderRadius: 8,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              {drawerOpen ? "✕" : "☰"}
            </button>
          </div>
        </header>

        {/* ── Desktop Sidebar (≥768px, permanent) ── */}
        <aside style={{
          width: SIDE_W, background: "var(--surface)", borderRight: "1px solid var(--border)",
          display: "flex", flexDirection: "column",
          padding: `${TOP_H + 20}px 0 0`,
          position: "fixed", top: 0, left: 0, height: "100vh", zIndex: 40,
          boxShadow: "var(--shadow-card)",
        }} className="hidden md:flex">
          <SidebarNav />
        </aside>

        {/* ── Mobile Slide-out Drawer (hidden by default) ── */}
        {drawerOpen && (
          <div
            style={{ position: "fixed", inset: 0, zIndex: 70 }}
            className="md:hidden"
          >
            {/* Dim backdrop — tap to close */}
            <div
              onClick={() => setDrawerOpen(false)}
              style={{
                position: "absolute", inset: 0,
                background: "rgba(0,0,0,0.58)", backdropFilter: "blur(3px)",
              }}
            />
            {/* Drawer panel */}
            <aside style={{
              position: "absolute", top: 0, left: 0,
              width: 260, height: "100vh",
              background: "var(--surface)", borderRight: "1px solid var(--border)",
              display: "flex", flexDirection: "column",
              paddingTop: TOP_H + 16,
              animation: "slideIn 0.20s ease both",
              boxShadow: "var(--shadow-card)",
            }}>
              <SidebarNav onNav={() => setDrawerOpen(false)} />
            </aside>
          </div>
        )}

        {/* ── Main content area ── */}
        <main
          style={{ flex: 1, paddingTop: TOP_H, minWidth: 0 }}
          className="md:ml-[224px]"
        >
          <div style={{ padding: "28px 20px", maxWidth: 1080, margin: "0 auto" }}>
            {children}
          </div>
        </main>
      </div>
    </>
  );
}
