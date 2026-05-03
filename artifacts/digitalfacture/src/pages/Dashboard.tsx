import React, { useEffect, useState } from "react";
import AppLayout from "@/components/AppLayout";
import { Link } from "wouter";
import type { Invoice, DailyTracker, DailyCheckin } from "@/lib/api";
import { invoicesApi, trackersApi, checkinsApi } from "@/lib/api";

const gold = "#C8A96E";

function StatCard({ icon, label, value, sub }: { icon: string; label: string; value: string | number; sub?: string }) {
  return (
    <div style={{
      background: "var(--surface)", border: "1px solid var(--border)",
      borderRadius: 8, padding: "24px 28px",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <span style={{ fontSize: 11, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--sans)" }}>{label}</span>
        <span style={{ fontSize: 18, color: gold }}>{icon}</span>
      </div>
      <div style={{ fontFamily: "var(--serif)", fontSize: 32, color: "var(--text-1)", fontWeight: 500 }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 4, fontFamily: "var(--sans)" }}>{sub}</div>}
    </div>
  );
}

const statusLabel: Record<string, string> = {
  draft: "Brouillon", sent: "Envoyée", paid: "Payée", cancelled: "Annulée",
};
const statusColor: Record<string, string> = {
  draft: "rgba(200,169,110,0.35)", sent: "rgba(100,160,255,0.5)", paid: "rgba(30,138,76,0.6)", cancelled: "rgba(200,60,60,0.5)",
};

export default function Dashboard() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [tracker, setTracker] = useState<DailyTracker | null>(null);
  const [checkins, setCheckins] = useState<DailyCheckin[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      invoicesApi.list().then(d => setInvoices(d.invoices)).catch(() => {}),
      trackersApi.today().then(d => setTracker(d.tracker)).catch(() => {}),
      checkinsApi.today().then(d => setCheckins(d.checkins)).catch(() => {}),
    ]).finally(() => setLoading(false));
  }, []);

  const paid = invoices.filter(i => i.status === "paid");
  const totalPaid = paid.reduce((s, i) => s + Number(i.totalTtc), 0);
  const pending = invoices.filter(i => i.status === "sent");
  const totalPending = pending.reduce((s, i) => s + Number(i.totalTtc), 0);

  const today = new Date().toLocaleDateString("fr-MA", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <AppLayout>
      {/* Header */}
      <div style={{ marginBottom: 40 }}>
        <p style={{ fontSize: 11, color: gold, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "var(--sans)", marginBottom: 8 }}>{today}</p>
        <h1 style={{ fontFamily: "var(--serif)", fontSize: 36, fontWeight: 500, color: "var(--text-1)" }}>Tableau de bord</h1>
        <p style={{ color: "var(--text-3)", fontSize: 13, fontFamily: "var(--sans)", marginTop: 4 }}>Vue d'ensemble de votre activité</p>
      </div>

      {/* Quick actions */}
      <div style={{ display: "flex", gap: 12, marginBottom: 40, flexWrap: "wrap" }}>
        <Link href="/invoices/new">
          <span style={{
            display: "inline-block", background: gold, color: "#0A1628",
            padding: "10px 24px", borderRadius: 4, fontSize: 13, fontWeight: 500,
            letterSpacing: "0.06em", cursor: "pointer", fontFamily: "var(--sans)",
          }}>+ Nouvelle facture</span>
        </Link>
        <Link href="/tracker">
          <span style={{
            display: "inline-block", background: "transparent", border: "1px solid var(--border-strong)",
            color: gold, padding: "10px 24px", borderRadius: 4, fontSize: 13,
            letterSpacing: "0.06em", cursor: "pointer", fontFamily: "var(--sans)",
          }}>Saisir mon suivi</span>
        </Link>
        <Link href="/checkin">
          <span style={{
            display: "inline-block", background: "transparent", border: "1px solid var(--border)",
            color: "var(--text-2)", padding: "10px 24px", borderRadius: 4, fontSize: 13,
            letterSpacing: "0.06em", cursor: "pointer", fontFamily: "var(--sans)",
          }}>Check-in du jour</span>
        </Link>
      </div>

      {/* Stats grid */}
      {loading ? (
        <div style={{ color: "var(--text-3)", fontFamily: "var(--sans)", fontSize: 13 }}>Chargement…</div>
      ) : (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 16, marginBottom: 40 }}>
            <StatCard icon="◈" label="Revenus encaissés" value={`${totalPaid.toFixed(2)} MAD`} sub={`${paid.length} facture(s)`} />
            <StatCard icon="⏳" label="En attente" value={`${totalPending.toFixed(2)} MAD`} sub={`${pending.length} en cours`} />
            <StatCard icon="📋" label="Total factures" value={invoices.length} sub="ce mois" />
            <StatCard icon="◎" label="Suivi aujourd'hui" value={tracker ? "✓ Complété" : "À saisir"} sub={tracker ? `${tracker.hoursWorked ?? "—"}h travaillées` : ""} />
            <StatCard icon="✦" label="Check-ins" value={checkins.length > 0 ? `${checkins.length} / 2` : "0 / 2"} sub={checkins.length === 2 ? "Complet ✓" : "En attente"} />
          </div>

          {/* Today's tracker summary */}
          {tracker && (
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "24px 28px", marginBottom: 32 }}>
              <h2 style={{ fontFamily: "var(--serif)", fontSize: 20, color: "var(--text-1)", marginBottom: 20 }}>Suivi d'aujourd'hui</h2>
              <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
                {[
                  { label: "Revenus collectés", value: `${tracker.revenueCollected ?? "—"} MAD` },
                  { label: "Factures envoyées", value: tracker.invoicesSent ?? "—" },
                  { label: "Clients appelés", value: tracker.clientsCalled ?? "—" },
                  { label: "Tâches complétées", value: tracker.tasksCompleted ?? "—" },
                  { label: "Heures travaillées", value: `${tracker.hoursWorked ?? "—"}h` },
                ].map(d => (
                  <div key={d.label}>
                    <div style={{ fontSize: 10, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--sans)", marginBottom: 4 }}>{d.label}</div>
                    <div style={{ fontFamily: "var(--serif)", fontSize: 22, color: gold }}>{d.value}</div>
                  </div>
                ))}
              </div>
              {tracker.notes && (
                <p style={{ fontSize: 13, color: "var(--text-2)", fontFamily: "var(--sans)", marginTop: 16, borderTop: "1px solid var(--border)", paddingTop: 16 }}>{tracker.notes}</p>
              )}
            </div>
          )}

          {/* Recent invoices */}
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "24px 28px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ fontFamily: "var(--serif)", fontSize: 20, color: "var(--text-1)" }}>Factures récentes</h2>
              <Link href="/invoices">
                <span style={{ fontSize: 12, color: gold, cursor: "pointer", letterSpacing: "0.06em", fontFamily: "var(--sans)" }}>Voir tout →</span>
              </Link>
            </div>
            {invoices.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px 0", color: "var(--text-3)", fontFamily: "var(--sans)", fontSize: 13 }}>
                Aucune facture — <Link href="/invoices/new"><span style={{ color: gold, cursor: "pointer" }}>Créer votre première facture</span></Link>
              </div>
            ) : (
              <div>
                {invoices.slice(0, 5).map(inv => (
                  <Link key={inv.id} href={`/invoices/${inv.id}/edit`}>
                    <div style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      padding: "12px 0", borderBottom: "1px solid var(--border)", cursor: "pointer",
                      transition: "opacity 0.2s",
                    }}
                      onMouseEnter={e => (e.currentTarget.style.opacity = "0.7")}
                      onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
                    >
                      <div>
                        <span style={{ fontFamily: "var(--ui)", fontSize: 13, color: gold, marginRight: 12 }}>{inv.invoiceNumber}</span>
                        <span style={{ fontSize: 13, color: "var(--text-1)", fontFamily: "var(--sans)" }}>{inv.clientName}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                        <span style={{ fontFamily: "var(--serif)", fontSize: 16, color: "var(--text-1)" }}>{Number(inv.totalTtc).toFixed(2)} MAD</span>
                        <span style={{
                          fontSize: 10, padding: "3px 10px", borderRadius: 100,
                          background: statusColor[inv.status] ?? "var(--border)",
                          color: "rgba(245,243,239,0.80)", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "var(--sans)",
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
