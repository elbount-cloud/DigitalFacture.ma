import React, { useEffect, useRef } from "react";
import { Link } from "wouter";
import { useTheme } from "@/contexts/ThemeContext";

const FEATURES = [
  {
    icon: "◈",
    title: "Factures Professionnelles",
    desc: "Générez des factures conformes à la réglementation marocaine : TVA, ICE, IF et numérotation automatique.",
  },
  {
    icon: "◎",
    title: "Suivi Quotidien",
    desc: "Enregistrez vos revenus collectés, appels clients, tâches accomplies et heures travaillées chaque jour.",
  },
  {
    icon: "▦",
    title: "Tableau de Bord",
    desc: "Visualisez votre activité et vos factures en cours sur une interface claire et élégante.",
  },
  {
    icon: "⚡",
    title: "Export & Partage",
    desc: "Partagez vos factures par email ou WhatsApp. Export PDF prêt à imprimer en un clic.",
  },
];

const PLANS = [
  {
    key: "gratuit",
    name: "Pack GRATUIT",
    badge: null,
    price: "0",
    period: "DH / mois",
    features: [
      "Jusqu'à 49 factures par mois",
      "Gestion des clients",
      "Export PDF basique",
      "Support par email",
    ],
    cta: "Commencer gratuitement",
    highlighted: false,
  },
  {
    key: "pro",
    name: "Pack PROFESSIONNEL",
    badge: "Le plus populaire",
    price: "79",
    oldPrice: "100",
    period: "DH / mois",
    features: [
      "Factures et Devis Illimités",
      "Personnalisation du Logo",
      "Relances automatiques par WhatsApp",
      "Tableau de bord des revenus (Rizq)",
      "Support Prioritaire",
    ],
    cta: "Choisir le Pro",
    highlighted: true,
  },
  {
    key: "elite",
    name: "Pack ELITE",
    badge: null,
    price: "199",
    period: "DH / mois",
    features: [
      "Tout ce qui est dans Pro",
      "Multi-utilisateurs (Collaborateurs)",
      "Gestion des dépenses et charges",
      "Statistiques avancées",
      "Export Comptable (DGI Ready)",
      "Accompagnement dédié",
    ],
    cta: "Choisir l'Elite",
    highlighted: false,
  },
];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("visible"); obs.disconnect(); }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function RevealDiv({ children, style, delay = 0 }: { children: React.ReactNode; style?: React.CSSProperties; delay?: number }) {
  const ref = useReveal();
  return (
    <div ref={ref} className="reveal" style={{ animationDelay: `${delay}s`, ...style }}>
      {children}
    </div>
  );
}

function ThemeToggleBtn() {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      title={theme === "dark" ? "Mode clair" : "Mode sombre"}
      style={{
        background: "var(--brand-gold-pale)",
        border: "1px solid var(--border-strong)",
        color: "var(--brand-gold)", borderRadius: 7,
        width: 32, height: 32, cursor: "pointer", fontSize: 14,
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
      }}
    >
      {theme === "dark" ? "☀" : "◑"}
    </button>
  );
}

export default function Landing() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", overflowX: "hidden" }}>

      {/* ── Navbar ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "var(--nav-bg)", backdropFilter: "blur(14px)",
        borderBottom: "1px solid var(--border)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 clamp(12px, 3vw, 48px)", height: 54,
      }}>
        {/* Logo — truncated on tiny screens */}
        <span style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(16px, 4vw, 21px)", fontWeight: 600,
          color: "var(--brand-gold)", letterSpacing: "0.04em",
          whiteSpace: "nowrap", flexShrink: 0,
        }}>
          DigitalFacture<span style={{ opacity: 0.4, fontSize: "clamp(11px, 2.5vw, 14px)" }}>.ma</span>
        </span>

        {/* Right cluster — stays compact on mobile */}
        <div style={{ display: "flex", alignItems: "center", gap: "clamp(5px, 1.5vw, 12px)", flexShrink: 0 }}>
          {/* Desktop-only nav links */}
          <a href="#fonctionnalites" style={{ color: "var(--text-2)", fontSize: 13, textDecoration: "none", letterSpacing: "0.04em", display: "none" }} className="lg:block">Fonctionnalités</a>
          <a href="#tarifs" style={{ color: "var(--text-2)", fontSize: 13, textDecoration: "none", letterSpacing: "0.04em", display: "none" }} className="lg:block">Tarifs</a>

          {/* Single theme toggle */}
          <ThemeToggleBtn />

          {/* Connexion — icon on mobile, text on tablet+ */}
          <a href="/api/login" style={{
            background: "transparent",
            border: "1px solid var(--border-strong)",
            color: "var(--brand-gold)",
            padding: "clamp(5px, 1vw, 7px) clamp(8px, 2vw, 16px)",
            borderRadius: 6,
            fontSize: "clamp(11px, 2vw, 13px)",
            textDecoration: "none", letterSpacing: "0.05em",
            fontFamily: "'DM Sans', system-ui, sans-serif",
            whiteSpace: "nowrap",
          }}>Connexion</a>

          {/* Commencer CTA */}
          <Link href="/dashboard">
            <span style={{
              display: "inline-block",
              background: "var(--brand-gold)",
              color: isDark ? "#0D1B2A" : "#fff",
              padding: "clamp(5px, 1vw, 8px) clamp(10px, 2vw, 18px)",
              borderRadius: 6,
              fontSize: "clamp(11px, 2vw, 13px)",
              fontWeight: 600, letterSpacing: "0.05em", cursor: "pointer",
              fontFamily: "'DM Sans', system-ui, sans-serif",
              whiteSpace: "nowrap",
            }}>Commencer</span>
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", padding: "80px 24px 60px" }}>
        {/* Grid background */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%)",
          opacity: 0.5,
        }} />
        <div style={{
          position: "absolute", width: 700, height: 700, borderRadius: "50%",
          background: `radial-gradient(circle, ${isDark ? "rgba(200,169,110,0.07)" : "rgba(200,169,110,0.10)"} 0%, transparent 70%)`,
          top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        }} />

        <div style={{ textAlign: "center", maxWidth: 780, position: "relative", zIndex: 1 }} className="animate-fadeup">
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "var(--brand-gold-pale)", border: "1px solid var(--border-strong)",
            borderRadius: 100, padding: "6px 18px", marginBottom: 40,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--brand-gold)", display: "inline-block" }} className="pulse-dot" />
            <span style={{ color: "var(--brand-gold)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
              Plateforme de Facturation Marocaine
            </span>
          </div>

          {/* Heading */}
          <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(44px, 7vw, 80px)", fontWeight: 500, lineHeight: 1.06, color: "var(--text-1)", marginBottom: 28 }}>
            Votre Facturation,{" "}
            <em style={{ color: "var(--brand-gold)" }}>Sublimée.</em>
          </h1>

          <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "var(--text-2)", lineHeight: 1.75, marginBottom: 48, maxWidth: 560, marginInline: "auto", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
            Créez des factures professionnelles conformes aux normes marocaines, suivez votre activité au quotidien et pilotez votre cabinet avec élégance.
          </p>

          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/dashboard">
              <span style={{
                display: "inline-block", background: "var(--brand-gold)", color: isDark ? "#1a1a3c" : "#fff",
                padding: "14px 38px", borderRadius: 8, fontWeight: 600, fontSize: 14,
                letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer",
                fontFamily: "'DM Sans', system-ui, sans-serif",
                boxShadow: "0 0 40px rgba(200,169,110,0.30)",
              }}>
                Commencer Gratuitement
              </span>
            </Link>
            <a href="#tarifs" style={{
              display: "inline-block", background: "transparent",
              border: "1px solid var(--border-strong)", color: "var(--text-2)",
              padding: "14px 36px", borderRadius: 8, fontSize: 14,
              letterSpacing: "0.08em", textTransform: "uppercase", textDecoration: "none",
              fontFamily: "'DM Sans', system-ui, sans-serif",
            }}>
              Voir les tarifs →
            </a>
          </div>

          {/* Stats row */}
          <div style={{ display: "flex", gap: 48, justifyContent: "center", marginTop: 72, flexWrap: "wrap" }}>
            {[
              { n: "100%", label: "Conforme DGI" },
              { n: "TVA", label: "Calcul automatique" },
              { n: "ICE / IF", label: "Champs métier" },
            ].map(s => (
              <div key={s.n} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 30, color: "var(--brand-gold)", fontWeight: 500 }}>{s.n}</div>
                <div style={{ fontSize: 11, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 4, fontFamily: "'DM Sans', system-ui, sans-serif" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="fonctionnalites" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <RevealDiv style={{ textAlign: "center", marginBottom: 60 }}>
          <p style={{ fontSize: 11, color: "var(--brand-gold)", letterSpacing: "0.14em", textTransform: "uppercase", fontFamily: "'DM Sans', system-ui, sans-serif", marginBottom: 16 }}>Fonctionnalités</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(32px, 5vw, 54px)", color: "var(--text-1)", fontWeight: 500 }}>
            Tout ce dont vous avez besoin,{" "}
            <em style={{ color: "var(--brand-gold)" }}>réuni.</em>
          </h2>
        </RevealDiv>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
          {FEATURES.map((f, i) => (
            <RevealDiv key={f.title} delay={i * 0.08}>
              <div style={{
                background: "var(--surface)", border: "1px solid var(--border)",
                borderRadius: 12, padding: "30px 26px", height: "100%",
                boxShadow: "var(--shadow-card)", cursor: "default",
              }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--border-strong)")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border)")}
              >
                <div style={{ fontSize: 26, color: "var(--brand-gold)", marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 22, color: "var(--text-1)", fontWeight: 500, marginBottom: 12 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.7, fontFamily: "'DM Sans', system-ui, sans-serif" }}>{f.desc}</p>
              </div>
            </RevealDiv>
          ))}
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="tarifs" style={{ padding: "100px 24px", background: "var(--surface-2)" }}>
        <div style={{ maxWidth: 1040, margin: "0 auto" }}>
          <RevealDiv style={{ textAlign: "center", marginBottom: 60 }}>
            <p style={{ fontSize: 11, color: "var(--brand-gold)", letterSpacing: "0.14em", textTransform: "uppercase", fontFamily: "'DM Sans', system-ui, sans-serif", marginBottom: 16 }}>Tarification</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(32px, 5vw, 54px)", color: "var(--text-1)", fontWeight: 500 }}>
              Des plans adaptés à{" "}
              <em style={{ color: "var(--brand-gold)" }}>chaque ambition.</em>
            </h2>
          </RevealDiv>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, alignItems: "start" }}>
            {PLANS.map((p, i) => (
              <RevealDiv key={p.key} delay={i * 0.1}>
                <div style={{
                  background: p.highlighted ? "var(--surface)" : "var(--bg)",
                  border: `1px solid ${p.highlighted ? "var(--border-strong)" : "var(--border)"}`,
                  borderRadius: 14, padding: "36px 28px",
                  boxShadow: p.highlighted ? "var(--shadow-card)" : "none",
                  position: "relative",
                }}>
                  {p.badge && (
                    <div style={{
                      position: "absolute", top: -13, left: "50%", transform: "translateX(-50%)",
                      background: "var(--brand-gold)", color: isDark ? "#1a1a3c" : "#fff",
                      fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase",
                      padding: "4px 16px", borderRadius: 100,
                      fontFamily: "'DM Sans', system-ui, sans-serif", fontWeight: 600,
                      whiteSpace: "nowrap",
                    }}>{p.badge}</div>
                  )}

                  <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 22, color: "var(--text-1)", marginBottom: 6, fontWeight: 500 }}>{p.name}</div>

                  <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 4 }}>
                    {p.oldPrice && (
                      <span style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: 16, color: "var(--text-3)", textDecoration: "line-through" }}>{p.oldPrice}</span>
                    )}
                    <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 42, color: "var(--brand-gold)", fontWeight: 500 }}>{p.price}</span>
                    <span style={{ fontSize: 13, color: "var(--text-3)", fontFamily: "'DM Sans', system-ui, sans-serif" }}>{p.period}</span>
                  </div>

                  <div style={{ height: 1, background: "var(--border)", margin: "20px 0" }} />

                  <ul style={{ listStyle: "none", marginBottom: 28 }}>
                    {p.features.map(f => (
                      <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13.5, color: "var(--text-2)", marginBottom: 11, fontFamily: "'DM Sans', system-ui, sans-serif", lineHeight: 1.5 }}>
                        <span style={{ color: "var(--brand-gold)", fontSize: 14, marginTop: 1, flexShrink: 0 }}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link href="/dashboard">
                    <div style={{
                      textAlign: "center", padding: "12px 0", borderRadius: 8, cursor: "pointer",
                      background: p.highlighted ? "var(--brand-gold)" : "transparent",
                      border: p.highlighted ? "none" : "1px solid var(--border-strong)",
                      color: p.highlighted ? (isDark ? "#1a1a3c" : "#fff") : "var(--brand-gold)",
                      fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase",
                      fontFamily: "'DM Sans', system-ui, sans-serif", fontWeight: p.highlighted ? 600 : 400,
                    }}
                      onMouseEnter={e => !p.highlighted && (e.currentTarget.style.background = "var(--brand-gold-pale)")}
                      onMouseLeave={e => !p.highlighted && (e.currentTarget.style.background = "transparent")}
                    >
                      {p.cta}
                    </div>
                  </Link>
                </div>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "100px 24px", textAlign: "center" }}>
        <RevealDiv>
          <div style={{ maxWidth: 620, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(32px, 5vw, 54px)", color: "var(--text-1)", fontWeight: 500, marginBottom: 24 }}>
              Prêt à facturer avec{" "}
              <em style={{ color: "var(--brand-gold)" }}>élégance ?</em>
            </h2>
            <p style={{ fontSize: 16, color: "var(--text-2)", lineHeight: 1.7, marginBottom: 40, fontFamily: "'DM Sans', system-ui, sans-serif" }}>
              Rejoignez les professionnels marocains qui ont adopté DigitalFacture pour une gestion financière sans friction.
            </p>
            <Link href="/dashboard">
              <span style={{
                display: "inline-block", background: "var(--brand-gold)",
                color: isDark ? "#1a1a3c" : "#fff",
                padding: "16px 48px", borderRadius: 8, fontWeight: 600, fontSize: 14,
                letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer",
                fontFamily: "'DM Sans', system-ui, sans-serif",
                boxShadow: "0 0 60px rgba(200,169,110,0.25)",
              }}>
                Créer mon compte gratuitement
              </span>
            </Link>
          </div>
        </RevealDiv>
      </section>

      {/* ── Footer ── */}
      <footer style={{
        borderTop: "1px solid var(--border)", padding: "28px clamp(16px, 4vw, 48px)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: 16,
      }}>
        <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 18, color: "var(--brand-gold)" }}>DigitalFacture.ma</span>
        <p style={{ fontSize: 12, color: "var(--text-3)", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
          © {new Date().getFullYear()} DigitalFacture — Tous droits réservés.
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 12, color: "var(--text-3)", fontFamily: "'DM Sans', system-ui, sans-serif" }}>Fabriqué avec fierté au Maroc</span>
          <ThemeToggleBtn />
        </div>
      </footer>
    </div>
  );
}
