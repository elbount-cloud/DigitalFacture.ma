import React, { useEffect, useRef } from "react";
import { Link } from "wouter";

const gold = "#C8A96E";
const navy = "#0A1628";
const navyMid = "#1A2E4A";

const FEATURES = [
  {
    icon: "◈",
    title: "Factures Professionnelles",
    ar: "فواتير احترافية",
    desc: "Générez des factures conformes à la réglementation marocaine avec TVA, ICE, IF et numérotation automatique.",
  },
  {
    icon: "◎",
    title: "Suivi Quotidien",
    ar: "متابعة يومية",
    desc: "Enregistrez vos revenus collectés, appels clients, tâches accomplies et heures travaillées chaque jour.",
  },
  {
    icon: "✦",
    title: "Check-in Journalier",
    ar: "تسجيل الدخول اليومي",
    desc: "Rituels de réflexion matin et soir — objectifs, bilan, wins et priorités pour le lendemain.",
  },
  {
    icon: "▦",
    title: "Tableau de Bord",
    ar: "لوحة القيادة",
    desc: "Visualisez votre activité, vos factures en cours et vos performances sur une interface élégante.",
  },
];

const PLANS = [
  {
    name: "Starter",
    ar: "المبتدئ",
    price: "Gratuit",
    note: "Pour toujours",
    features: ["5 factures/mois", "Suivi quotidien", "Check-in journalier", "Export PDF"],
    cta: "Commencer",
    highlighted: false,
  },
  {
    name: "Pro",
    ar: "الاحترافي",
    price: "199 MAD",
    note: "par mois",
    features: ["Factures illimitées", "Tableau de bord avancé", "Numérotation personnalisée", "Multi-clients", "Support prioritaire"],
    cta: "Choisir Pro",
    highlighted: true,
  },
  {
    name: "Cabinet",
    ar: "المكتب",
    price: "Sur mesure",
    note: "contactez-nous",
    features: ["Utilisateurs multiples", "Intégration comptable", "API dédiée", "Formation incluse"],
    cta: "Nous contacter",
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
    }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function RevealDiv({ children, style, className }: { children: React.ReactNode; style?: React.CSSProperties; className?: string }) {
  const ref = useReveal();
  return <div ref={ref} className={`reveal${className ? " " + className : ""}`} style={style}>{children}</div>;
}

export default function Landing() {
  return (
    <div style={{ background: navy, minHeight: "100vh", overflowX: "hidden" }}>
      {/* Navbar */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(10,22,40,0.92)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(200,169,110,0.10)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 40px", height: 64,
      }}>
        <div style={{ fontFamily: "var(--serif)", fontSize: 22, fontWeight: 600, color: gold, letterSpacing: "0.04em" }}>
          DigitalFacture<span style={{ color: "rgba(200,169,110,0.4)", fontSize: 14 }}>.ma</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <a href="#features" style={{ color: "rgba(245,243,239,0.5)", fontSize: 13, textDecoration: "none", letterSpacing: "0.04em" }}>Fonctionnalités</a>
          <a href="#pricing" style={{ color: "rgba(245,243,239,0.5)", fontSize: 13, textDecoration: "none", letterSpacing: "0.04em" }}>Tarifs</a>
          <a href="/api/login" style={{
            background: "transparent",
            border: `1px solid rgba(200,169,110,0.35)`,
            color: gold, padding: "7px 20px", borderRadius: 4,
            fontSize: 13, textDecoration: "none", letterSpacing: "0.06em", fontFamily: "var(--sans)",
            transition: "all 0.2s",
          }}>Connexion</a>
          <Link href="/dashboard">
            <span style={{
              background: gold, color: navy, padding: "8px 22px", borderRadius: 4,
              fontSize: 13, fontWeight: 500, letterSpacing: "0.06em", cursor: "pointer",
              fontFamily: "var(--sans)",
            }}>Commencer</span>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", padding: "80px 24px 40px" }}>
        {/* Grid background */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `linear-gradient(rgba(200,169,110,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,0.03) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)",
        }} />
        {/* Glow */}
        <div style={{
          position: "absolute", width: 600, height: 600, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(200,169,110,0.07) 0%, transparent 70%)",
          top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        }} />

        <div style={{ textAlign: "center", maxWidth: 760, position: "relative", zIndex: 1 }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(200,169,110,0.08)", border: "1px solid rgba(200,169,110,0.18)",
            borderRadius: 100, padding: "6px 16px", marginBottom: 40,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: gold, display: "inline-block" }} className="pulse-dot" />
            <span style={{ color: gold, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "var(--sans)" }}>
              Plateforme de Facturation Marocaine
            </span>
          </div>

          {/* Arabic tagline */}
          <p style={{ fontFamily: "var(--ar)", fontSize: 16, color: "rgba(200,169,110,0.55)", letterSpacing: "0.04em", marginBottom: 20, direction: "rtl" }}>
            الفوترة الرقمية للمهنيين المغاربة
          </p>

          {/* Heading */}
          <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(42px, 7vw, 76px)", fontWeight: 500, lineHeight: 1.08, color: "rgba(245,243,239,0.94)", marginBottom: 28 }}>
            Votre Facturation,{" "}
            <span style={{ color: gold, fontStyle: "italic" }}>Sublimée.</span>
          </h1>

          <p style={{ fontSize: 17, color: "rgba(245,243,239,0.50)", lineHeight: 1.75, marginBottom: 48, maxWidth: 560, margin: "0 auto 48px", fontFamily: "var(--sans)" }}>
            Créez des factures conformes aux normes marocaines, suivez votre activité au quotidien et pilotez votre cabinet avec élégance.
          </p>

          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/dashboard">
              <span style={{
                display: "inline-block", background: gold, color: navy, padding: "14px 36px",
                borderRadius: 4, fontWeight: 500, fontSize: 14, letterSpacing: "0.08em",
                textTransform: "uppercase", cursor: "pointer", fontFamily: "var(--sans)",
                boxShadow: `0 0 40px rgba(200,169,110,0.25)`,
              }}>
                Commencer Gratuitement
              </span>
            </Link>
            <a href="#features" style={{
              display: "inline-block", background: "transparent",
              border: "1px solid rgba(200,169,110,0.25)", color: "rgba(245,243,239,0.65)",
              padding: "14px 36px", borderRadius: 4, fontSize: 14,
              letterSpacing: "0.08em", textTransform: "uppercase", textDecoration: "none",
              fontFamily: "var(--sans)",
            }}>
              Découvrir →
            </a>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 48, justifyContent: "center", marginTop: 72, flexWrap: "wrap" }}>
            {[
              { n: "100%", label: "Conforme DGI" },
              { n: "TVA", label: "Calcul automatique" },
              { n: "ICE / IF", label: "Champs métier" },
            ].map(s => (
              <div key={s.n} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "var(--serif)", fontSize: 28, color: gold, fontWeight: 500 }}>{s.n}</div>
                <div style={{ fontSize: 11, color: "rgba(245,243,239,0.35)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <RevealDiv style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ fontSize: 11, color: gold, letterSpacing: "0.14em", textTransform: "uppercase", fontFamily: "var(--sans)", marginBottom: 16 }}>Fonctionnalités</p>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(32px,5vw,52px)", color: "rgba(245,243,239,0.94)", fontWeight: 500 }}>
            Tout ce dont vous avez besoin,{" "}
            <span style={{ color: gold, fontStyle: "italic" }}>réuni.</span>
          </h2>
        </RevealDiv>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 24 }}>
          {FEATURES.map((f, i) => (
            <RevealDiv key={f.title} style={{ animationDelay: `${i * 0.1}s` }}>
              <div style={{
                background: "rgba(17,30,48,0.8)", border: "1px solid rgba(200,169,110,0.10)",
                borderRadius: 8, padding: "32px 28px", height: "100%",
                transition: "border-color 0.3s",
              }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(200,169,110,0.30)")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(200,169,110,0.10)")}
              >
                <div style={{ fontSize: 24, color: gold, marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: 22, color: "rgba(245,243,239,0.90)", fontWeight: 500, marginBottom: 6 }}>{f.title}</h3>
                <p style={{ fontFamily: "var(--ar)", fontSize: 12, color: "rgba(200,169,110,0.45)", direction: "rtl", marginBottom: 14 }}>{f.ar}</p>
                <p style={{ fontSize: 14, color: "rgba(245,243,239,0.45)", lineHeight: 1.7, fontFamily: "var(--sans)" }}>{f.desc}</p>
              </div>
            </RevealDiv>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={{ padding: "100px 24px", background: "rgba(17,30,48,0.5)" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <RevealDiv style={{ textAlign: "center", marginBottom: 64 }}>
            <p style={{ fontSize: 11, color: gold, letterSpacing: "0.14em", textTransform: "uppercase", fontFamily: "var(--sans)", marginBottom: 16 }}>Tarification</p>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(32px,5vw,52px)", color: "rgba(245,243,239,0.94)", fontWeight: 500 }}>
              Des plans adaptés à{" "}
              <span style={{ color: gold, fontStyle: "italic" }}>chaque ambition.</span>
            </h2>
          </RevealDiv>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 24, alignItems: "start" }}>
            {PLANS.map((p) => (
              <RevealDiv key={p.name}>
                <div style={{
                  background: p.highlighted ? "linear-gradient(135deg,rgba(200,169,110,0.12),rgba(200,169,110,0.04))" : "rgba(17,30,48,0.8)",
                  border: p.highlighted ? "1px solid rgba(200,169,110,0.40)" : "1px solid rgba(200,169,110,0.10)",
                  borderRadius: 8, padding: "36px 28px",
                  boxShadow: p.highlighted ? "0 0 60px rgba(200,169,110,0.12)" : "none",
                }}>
                  {p.highlighted && (
                    <div style={{
                      display: "inline-block", background: gold, color: navy,
                      fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase",
                      padding: "4px 12px", borderRadius: 100, marginBottom: 20,
                      fontFamily: "var(--sans)", fontWeight: 500,
                    }}>Recommandé</div>
                  )}
                  <div style={{ fontFamily: "var(--serif)", fontSize: 24, color: "rgba(245,243,239,0.90)", marginBottom: 4 }}>{p.name}</div>
                  <div style={{ fontFamily: "var(--ar)", fontSize: 11, color: "rgba(200,169,110,0.40)", marginBottom: 20, direction: "rtl" }}>{p.ar}</div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 36, color: gold, fontWeight: 500, marginBottom: 4 }}>{p.price}</div>
                  <div style={{ fontSize: 12, color: "rgba(245,243,239,0.35)", marginBottom: 28, fontFamily: "var(--sans)" }}>{p.note}</div>
                  <ul style={{ listStyle: "none", marginBottom: 32 }}>
                    {p.features.map(f => (
                      <li key={f} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "rgba(245,243,239,0.60)", marginBottom: 10, fontFamily: "var(--sans)" }}>
                        <span style={{ color: gold, fontSize: 12 }}>✓</span> {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/dashboard">
                    <div style={{
                      textAlign: "center", padding: "11px 0", borderRadius: 4, cursor: "pointer",
                      background: p.highlighted ? gold : "transparent",
                      border: p.highlighted ? "none" : "1px solid rgba(200,169,110,0.25)",
                      color: p.highlighted ? navy : gold,
                      fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase",
                      fontFamily: "var(--sans)", fontWeight: p.highlighted ? 500 : 400,
                    }}>
                      {p.cta}
                    </div>
                  </Link>
                </div>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "100px 24px", textAlign: "center" }}>
        <RevealDiv>
          <div style={{ maxWidth: 600, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(32px,5vw,52px)", color: "rgba(245,243,239,0.94)", fontWeight: 500, marginBottom: 24 }}>
              Prêt à facturer avec{" "}
              <span style={{ color: gold, fontStyle: "italic" }}>élégance ?</span>
            </h2>
            <p style={{ fontSize: 15, color: "rgba(245,243,239,0.45)", lineHeight: 1.7, marginBottom: 40, fontFamily: "var(--sans)" }}>
              Rejoignez les professionnels marocains qui ont adopté DigitalFacture pour une gestion financière sans friction.
            </p>
            <Link href="/dashboard">
              <span style={{
                display: "inline-block", background: gold, color: navy,
                padding: "15px 44px", borderRadius: 4, fontWeight: 500, fontSize: 14,
                letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer",
                fontFamily: "var(--sans)", boxShadow: "0 0 60px rgba(200,169,110,0.25)",
              }}>
                Créer mon compte gratuitement
              </span>
            </Link>
          </div>
        </RevealDiv>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(200,169,110,0.08)", padding: "32px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <span style={{ fontFamily: "var(--serif)", fontSize: 18, color: gold }}>DigitalFacture.ma</span>
        <p style={{ fontSize: 12, color: "rgba(245,243,239,0.25)", fontFamily: "var(--sans)" }}>
          © {new Date().getFullYear()} DigitalFacture. Tous droits réservés.
        </p>
        <p style={{ fontFamily: "var(--ar)", fontSize: 12, color: "rgba(200,169,110,0.35)", direction: "rtl" }}>صُنع بفخر في المغرب</p>
      </footer>
    </div>
  );
}
