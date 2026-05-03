import React, { useState } from "react";
import { Link, useLocation } from "wouter";

const NAV = [
  { href: "/dashboard", label: "Tableau de bord", icon: "▦" },
  { href: "/tracker",   label: "Suivi quotidien",  icon: "◎" },
  { href: "/checkin",   label: "Check-in du jour",  icon: "✦" },
  { href: "/invoices",  label: "Factures",           icon: "◈" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [loc] = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>
      {/* Sidebar */}
      <aside style={{
        width: 220,
        background: "var(--surface)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        padding: "28px 0 20px",
        flexShrink: 0,
        position: "fixed",
        top: 0,
        left: 0,
        height: "100vh",
        zIndex: 50,
        transform: open ? "translateX(0)" : undefined,
      }} className="hidden md:flex">
        {/* Logo */}
        <div style={{ padding: "0 24px 32px" }}>
          <Link href="/">
            <span style={{ fontFamily: "var(--serif)", fontSize: 20, fontWeight: 600, color: "var(--brand-gold)", letterSpacing: "0.04em", cursor: "pointer" }}>
              DigitalFacture
            </span>
          </Link>
          <div style={{ fontSize: 10, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 4 }}>
            Maroc · الفاتورة الرقمية
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1 }}>
          {NAV.map(n => {
            const active = loc === n.href || loc.startsWith(n.href + "/");
            return (
              <Link key={n.href} href={n.href}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "11px 24px",
                  cursor: "pointer",
                  background: active ? "rgba(200,169,110,0.08)" : "transparent",
                  borderLeft: active ? "2px solid var(--brand-gold)" : "2px solid transparent",
                  color: active ? "var(--brand-gold)" : "var(--text-2)",
                  fontSize: 13,
                  fontFamily: "var(--sans)",
                  transition: "all 0.2s",
                  letterSpacing: "0.02em",
                }}>
                  <span style={{ fontSize: 15, width: 20, textAlign: "center" }}>{n.icon}</span>
                  {n.label}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div style={{ padding: "12px 24px", borderTop: "1px solid var(--border)" }}>
          <a href="/api/auth/logout" style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            color: "var(--text-3)",
            fontSize: 12,
            fontFamily: "var(--sans)",
            textDecoration: "none",
            letterSpacing: "0.04em",
          }}>
            <span>⎋</span> Se déconnecter
          </a>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, height: 56,
        background: "var(--surface)", borderBottom: "1px solid var(--border)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 20px", zIndex: 60,
      }} className="flex md:hidden">
        <Link href="/">
          <span style={{ fontFamily: "var(--serif)", fontSize: 18, color: "var(--brand-gold)", cursor: "pointer" }}>DigitalFacture</span>
        </Link>
        <button onClick={() => setOpen(!open)} style={{ background: "none", border: "none", color: "var(--text-1)", fontSize: 22, cursor: "pointer" }}>
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile sidebar overlay */}
      {open && (
        <div style={{ position: "fixed", inset: 0, zIndex: 55 }}>
          <div onClick={() => setOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)" }} />
          <aside style={{
            position: "absolute", top: 0, left: 0, width: 240, height: "100vh",
            background: "var(--surface)", borderRight: "1px solid var(--border)",
            display: "flex", flexDirection: "column", padding: "72px 0 20px",
          }}>
            <nav style={{ flex: 1 }}>
              {NAV.map(n => {
                const active = loc === n.href;
                return (
                  <Link key={n.href} href={n.href}>
                    <div onClick={() => setOpen(false)} style={{
                      display: "flex", alignItems: "center", gap: 10, padding: "12px 24px",
                      cursor: "pointer",
                      background: active ? "rgba(200,169,110,0.08)" : "transparent",
                      borderLeft: active ? "2px solid var(--brand-gold)" : "2px solid transparent",
                      color: active ? "var(--brand-gold)" : "var(--text-2)",
                      fontSize: 13, fontFamily: "var(--sans)",
                    }}>
                      <span style={{ fontSize: 15, width: 20, textAlign: "center" }}>{n.icon}</span>
                      {n.label}
                    </div>
                  </Link>
                );
              })}
            </nav>
            <div style={{ padding: "12px 24px", borderTop: "1px solid var(--border)" }}>
              <a href="/api/auth/logout" style={{ color: "var(--text-3)", fontSize: 12, textDecoration: "none" }}>⎋ Se déconnecter</a>
            </div>
          </aside>
        </div>
      )}

      {/* Main content */}
      <main style={{ flex: 1, marginLeft: 0, paddingTop: 56 }} className="md:ml-[220px] md:pt-0">
        <div style={{ padding: "32px 24px", maxWidth: 1100, margin: "0 auto" }}>
          {children}
        </div>
      </main>
    </div>
  );
}
