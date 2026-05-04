import React, { useEffect, useState } from "react";
import AppLayout from "@/components/AppLayout";
import { Link } from "wouter";
import type { Invoice, DailyTracker } from "@/lib/api";
import { invoicesApi, trackersApi } from "@/lib/api";

function StatCard({ icon, label, value, sub }: { icon: string; label: string; value: string | number; sub?: string }) {
  return (
    <div style={{
      background: "var(--surface)", border: "1px solid var(--border)",
      borderRadius: 10, padding: "22px 24px",
      boxShadow: "var(--shadow-card)",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <span style={{ fontSize: 11, color: "var(--text-3)", letterSpacing: "0.10em", textTransform: "uppercase", fontFamily: "'DM Sans', system-ui, sans-serif" }}>{label}</span>
        <span style={{ fontSize: 20, color: "var(--brand-gold)" }}>{icon}</span>
      </div>
      <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 30, color: "var(--text-1)", fontWeight: 500 }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 4, fontFamily: "'DM Sans', system-ui, sans-serif" }}>{sub}</div>}
    </div>
  );
}

const statusLabel: Record<string, string> = {
  draft: "Brouillon", sent: "Envoyée", paid: "Payée", cancelled: "Annulée",
};
const statusColor: Record<string, string> = {
  draft:     "rgba(200,169,110,0.28)",
  sent:      "rgba(80,140,255,0.45)",
  paid:      "rgba(30,160,80,0.50)",
  cancelled: "rgba(200,60,60,0.45)",
};

export default function Dashboard() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [tracker, setTracker] = useState<DailyTracker | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      invoicesApi.list().then(d => setInvoices(d.invoices)).catch(() => {}),
      trackersApi.today().then(d => setTracker(d.tracker)).catch(() => {}),
    ]).finally(() => setLoading(false));
  }, []);

  const paid    = invoices.filter(i => i.status === "paid");
  const pending = invoices.filter(i => i.status === "sent");
  const totalPaid    = paid.reduce((s, i) => s + Number(i.totalTtc), 0);
  const totalPending = pending.reduce((s, i) => s + Number(i.totalTtc), 0);

  const today = new Date().toLocaleDateString("fr-MA", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <AppLayout>
      {/* Header */}
      <div style={{ marginBottom: 36 }}>
        <p style={{ fontSize: 11, color: "var(--brand-gold)", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "'DM Sans', system-ui, sans-serif", marginBottom: 8 }}>{today}</p>
        <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "clamp(28px, 5vw, 38px)", fontWeight: 500, color: "var(--text-1)" }}>Tableau de bord</h1>
        <p style={{ color: "var(--text-3)", fontSize: 13, fontFamily: "'DM Sans', system-ui, sans-serif", marginTop: 4 }}>Vue d'ensemble de votre activité</p>
      </div>

      {/* Quick actions */}
      <div style={{ display: "flex", gap: 10, marginBottom: 36, flexWrap: "wrap" }}>
        <Link href="/invoices/new">
          <span style={{
            display: "inline-block", background: "var(--brand-gold)", color: "var(--bg)",
            padding: "10px 22px", borderRadius: 7, fontSize: 13, fontWeight: 600,
            letterSpacing: "0.06em", cursor: "pointer", fontFamily: "'DM Sans', system-ui, sans-serif",
          }}>+ Nouvelle facture</span>
        </Link>
        <Link href="/tracker">
          <span style={{
            display: "inline-block", background: "transparent", border: "1px solid var(--border-strong)",
            color: "var(--brand-gold)", padding: "10px 22px", borderRadius: 7, fontSize: 13,
            letterSpacing: "0.06em", cursor: "pointer", fontFamily: "'DM Sans', system-ui, sans-serif",
          }}>◎ Saisir mon suivi</span>
        </Link>
        <Link href="/invoices">
          <span style={{
            display: "inline-block", background: "transparent", border: "1px solid var(--border)",
            color: "var(--text-2)", padding: "10px 22px", borderRadius: 7, fontSize: 13,
            letterSpacing: "0.06em", cursor: "pointer", fontFamily: "'DM Sans', system-ui, sans-serif",
          }}>◈ Toutes les factures</span>
        </Link>
      </div>

      {loading ? (
        <div style={{ color: "var(--text-3)", fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 13 }}>Chargement…</div>
      ) : (
        <>
          {/* Stats grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14, marginBottom: 36 }}>
            <StatCard icon="◈" label="Revenus encaissés"  value={`${totalPaid.toFixed(0)} MAD`}    sub={`${paid.length} facture(s) payée(s)`} />
            <StatCard icon="⏳" label="En attente"         value={`${totalPending.toFixed(0)} MAD`} sub={`${pending.length} facture(s) en cours`} />
            <StatCard icon="📋" label="Total factures"     value={invoices.length}                   sub="toutes périodes" />
            <StatCard icon="◎" label="Suivi aujourd'hui"  value={tracker ? "✓ Complété" : "À saisir"} sub={tracker ? `${tracker.hoursWorked ?? "—"}h travaillées` : "Aucune saisie"} />
          </div>

          {/* Today's tracker summary */}
          {tracker && (
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "22px 24px", marginBottom: 28, boxShadow: "var(--shadow-card)" }}>
              <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 22, color: "var(--text-1)", marginBottom: 18, fontWeight: 500 }}>Suivi d'aujourd'hui</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 20 }}>
                {[
                  { label: "Revenus collectés", value: `${tracker.revenueCollected ?? "—"} MAD` },
                  { label: "Factures envoyées", value: tracker.invoicesSent ?? "—" },
                  { label: "Clients appelés",   value: tracker.clientsCalled ?? "—" },
                  { label: "Tâches complétées", value: tracker.tasksCompleted ?? "—" },
                  { label: "Heures travaillées",value: `${tracker.hoursWorked ?? "—"}h` },
                ].map(d => (
                  <div key={d.label}>
                    <div style={{ fontSize: 10, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Sans', system-ui, sans-serif", marginBottom: 6 }}>{d.label}</div>
                    <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 24, color: "var(--brand-gold)", fontWeight: 500 }}>{d.value}</div>
                  </div>
                ))}
              </div>
              {tracker.notes && (
                <p style={{ fontSize: 13, color: "var(--text-2)", fontFamily: "'DM Sans', system-ui, sans-serif", marginTop: 16, borderTop: "1px solid var(--border)", paddingTop: 16, lineHeight: 1.6 }}>{tracker.notes}</p>
              )}
            </div>
          )}

          {/* Recent invoices */}
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "22px 24px", boxShadow: "var(--shadow-card)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
              <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 22, color: "var(--text-1)", fontWeight: 500 }}>Factures récentes</h2>
              <Link href="/invoices">
                <span style={{ fontSize: 12, color: "var(--brand-gold)", cursor: "pointer", letterSpacing: "0.06em", fontFamily: "'DM Sans', system-ui, sans-serif" }}>Voir tout →</span>
              </Link>
            </div>
            {invoices.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px 0", color: "var(--text-3)", fontFamily: "'DM Sans', system-ui, sans-serif", fontSize: 13 }}>
                Aucune facture —{" "}
                <Link href="/invoices/new">
                  <span style={{ color: "var(--brand-gold)", cursor: "pointer" }}>Créer votre première facture</span>
                </Link>
              </div>
            ) : (
              <div>
                {invoices.slice(0, 6).map(inv => (
                  <Link key={inv.id} href={`/invoices/${inv.id}/edit`}>
                    <div style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      padding: "12px 0", borderBottom: "1px solid var(--border)", cursor: "pointer",
                    }}
                      onMouseEnter={e => (e.currentTarget.style.opacity = "0.7")}
                      onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                        <span style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: 12, color: "var(--brand-gold)", flexShrink: 0 }}>{inv.invoiceNumber}</span>
                        <span style={{ fontSize: 13, color: "var(--text-1)", fontFamily: "'DM Sans', system-ui, sans-serif", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{inv.clientName}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 14, flexShrink: 0 }}>
                        <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 17, color: "var(--text-1)" }}>{Number(inv.totalTtc).toFixed(2)} MAD</span>
                        <span style={{
                          fontSize: 10, padding: "3px 10px", borderRadius: 100,
                          background: statusColor[inv.status] ?? "var(--border)",
                          color: "var(--text-1)", letterSpacing: "0.08em", textTransform: "uppercase",
                          fontFamily: "'DM Sans', system-ui, sans-serif", flexShrink: 0,
                        }}>{statusLabel[inv.status]}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </AppLayout>
  );
}
