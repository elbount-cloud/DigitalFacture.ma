import React, { useEffect, useState } from "react";
import AppLayout from "@/components/AppLayout";
import { Link } from "wouter";
import { invoicesApi, type Invoice } from "@/lib/api";

const gold = "#C8A96E";

const statusLabel: Record<string, string> = {
  draft: "Brouillon", sent: "Envoyée", paid: "Payée", cancelled: "Annulée",
};
const statusColor: Record<string, string> = {
  draft: "rgba(200,169,110,0.25)",
  sent: "rgba(100,160,255,0.35)",
  paid: "rgba(30,138,76,0.45)",
  cancelled: "rgba(200,60,60,0.35)",
};
const statusTextColor: Record<string, string> = {
  draft: gold,
  sent: "#80A8FF",
  paid: "#5BD98E",
  cancelled: "#FF7070",
};

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [deleting, setDeleting] = useState<number | null>(null);

  useEffect(() => {
    invoicesApi.list()
      .then(d => setInvoices(d.invoices))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === "all" ? invoices : invoices.filter(i => i.status === filter);

  const totals = {
    all: invoices.length,
    draft: invoices.filter(i => i.status === "draft").length,
    sent: invoices.filter(i => i.status === "sent").length,
    paid: invoices.filter(i => i.status === "paid").length,
  };
  const totalPaid = invoices.filter(i => i.status === "paid").reduce((s, i) => s + Number(i.totalTtc), 0);
  const totalPending = invoices.filter(i => i.status === "sent").reduce((s, i) => s + Number(i.totalTtc), 0);

  async function deleteInvoice(id: number) {
    if (!confirm("Supprimer cette facture ?")) return;
    setDeleting(id);
    try {
      await invoicesApi.delete(id);
      setInvoices(p => p.filter(i => i.id !== id));
    } catch { alert("Erreur lors de la suppression."); }
    finally { setDeleting(null); }
  }

  return (
    <AppLayout>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
        <div>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: 36, fontWeight: 500, color: "var(--text-1)" }}>Factures</h1>
          <p style={{ color: "var(--text-3)", fontSize: 13, fontFamily: "var(--sans)", marginTop: 4 }}>Gérez vos factures et suivez vos paiements</p>
        </div>
        <Link href="/invoices/new">
          <span style={{
            display: "inline-block", background: gold, color: "#0A1628",
            padding: "11px 28px", borderRadius: 4, fontSize: 13, fontWeight: 500,
            letterSpacing: "0.06em", cursor: "pointer", fontFamily: "var(--sans)",
          }}>+ Nouvelle facture</span>
        </Link>
      </div>

      {/* Summary cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 16, marginBottom: 32 }}>
        {[
          { label: "Total factures", value: invoices.length, icon: "◈" },
          { label: "Encaissé", value: `${totalPaid.toFixed(0)} MAD`, icon: "✓", color: "#5BD98E" },
          { label: "En attente", value: `${totalPending.toFixed(0)} MAD`, icon: "⏳", color: "#80A8FF" },
          { label: "Brouillons", value: totals.draft, icon: "✎" },
        ].map(s => (
          <div key={s.label} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "20px 22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ fontSize: 10, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--sans)" }}>{s.label}</span>
              <span style={{ color: s.color ?? gold, fontSize: 14 }}>{s.icon}</span>
            </div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 24, color: s.color ?? "var(--text-1)" }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 20, borderBottom: "1px solid var(--border)", paddingBottom: 0 }}>
        {[
          { key: "all", label: `Toutes (${totals.all})` },
          { key: "draft", label: `Brouillons (${totals.draft})` },
          { key: "sent", label: `Envoyées (${totals.sent})` },
          { key: "paid", label: `Payées (${totals.paid})` },
        ].map(t => (
          <button key={t.key} onClick={() => setFilter(t.key)} style={{
            background: "none", border: "none", borderBottom: filter === t.key ? `2px solid ${gold}` : "2px solid transparent",
            color: filter === t.key ? gold : "var(--text-3)", padding: "10px 16px",
            fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase",
            cursor: "pointer", fontFamily: "var(--sans)", transition: "all 0.2s", marginBottom: -1,
          }}>{t.label}</button>
        ))}
      </div>

      {/* Table */}
      {loading ? (
        <div style={{ color: "var(--text-3)", fontFamily: "var(--sans)", fontSize: 13, padding: "40px 0" }}>Chargement…</div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-3)", fontFamily: "var(--sans)" }}>
          <div style={{ fontSize: 32, marginBottom: 16 }}>◈</div>
          <p style={{ fontSize: 14, marginBottom: 8 }}>Aucune facture trouvée</p>
          <Link href="/invoices/new">
            <span style={{ color: gold, fontSize: 13, cursor: "pointer" }}>Créer votre première facture →</span>
          </Link>
        </div>
      ) : (
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden" }}>
          {/* Table header */}
          <div style={{
            display: "grid", gridTemplateColumns: "120px 1fr 120px 120px 100px 80px",
            padding: "12px 20px", borderBottom: "1px solid var(--border)",
            gap: 12,
          }}>
            {["N°", "Client", "Date", "Échéance", "Montant TTC", "Statut"].map(h => (
              <div key={h} style={{ fontSize: 10, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--sans)" }}>{h}</div>
            ))}
          </div>

          {filtered.map(inv => (
            <div key={inv.id} style={{
              display: "grid", gridTemplateColumns: "120px 1fr 120px 120px 100px 80px",
              padding: "14px 20px", borderBottom: "1px solid var(--border)", gap: 12,
              alignItems: "center", cursor: "pointer", transition: "background 0.15s",
            }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(200,169,110,0.03)")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >
              <Link href={`/invoices/${inv.id}/edit`}>
                <span style={{ fontFamily: "var(--ui)", fontSize: 12, color: gold, letterSpacing: "0.04em" }}>{inv.invoiceNumber}</span>
              </Link>
              <Link href={`/invoices/${inv.id}/edit`}>
                <div>
                  <div style={{ fontSize: 13, color: "var(--text-1)", fontFamily: "var(--sans)" }}>{inv.clientName}</div>
                  {inv.clientEmail && <div style={{ fontSize: 11, color: "var(--text-3)", fontFamily: "var(--sans)" }}>{inv.clientEmail}</div>}
                </div>
              </Link>
              <span style={{ fontSize: 12, color: "var(--text-2)", fontFamily: "var(--ui)" }}>{inv.issueDate}</span>
              <span style={{ fontSize: 12, color: "var(--text-2)", fontFamily: "var(--ui)" }}>{inv.dueDate ?? "—"}</span>
              <span style={{ fontFamily: "var(--serif)", fontSize: 15, color: "var(--text-1)" }}>{Number(inv.totalTtc).toFixed(2)}</span>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{
                  fontSize: 10, padding: "3px 8px", borderRadius: 100,
                  background: statusColor[inv.status],
                  color: statusTextColor[inv.status],
                  letterSpacing: "0.06em", textTransform: "uppercase", fontFamily: "var(--sans)",
                }}>{statusLabel[inv.status]}</span>
                <button
                  onClick={() => deleteInvoice(inv.id)}
                  disabled={deleting === inv.id}
                  style={{ background: "none", border: "none", color: "rgba(200,60,60,0.5)", cursor: "pointer", fontSize: 13, padding: "2px 4px" }}
                  title="Supprimer"
                >✕</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AppLayout>
  );
}
