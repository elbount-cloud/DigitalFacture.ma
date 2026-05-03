import React, { useEffect, useState } from "react";
import AppLayout from "@/components/AppLayout";
import { useLocation } from "wouter";
import { invoicesApi, type Invoice, type InvoiceItem } from "@/lib/api";

const gold = "#C8A96E";

const inputStyle: React.CSSProperties = {
  width: "100%", background: "rgba(10,22,40,0.6)", border: "1px solid var(--border)",
  borderRadius: 4, padding: "10px 14px", color: "var(--text-1)", fontSize: 13,
  fontFamily: "var(--sans)", outline: "none", transition: "border-color 0.2s",
};

const TVA_RATES = [0, 7, 10, 14, 20];

function Field({ label, children, half }: { label: string; children: React.ReactNode; half?: boolean }) {
  return (
    <div style={{ gridColumn: half ? "span 1" : "span 2", marginBottom: 4 }}>
      <label style={{ display: "block", fontSize: 10, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--sans)", marginBottom: 6 }}>{label}</label>
      {children}
    </div>
  );
}

type ItemRow = { description: string; quantity: string; unitPriceHt: string; tvaRate: string };

const emptyItem = (): ItemRow => ({ description: "", quantity: "1", unitPriceHt: "", tvaRate: "20" });

function calcItem(item: ItemRow) {
  const qty = Number(item.quantity) || 0;
  const pu = Number(item.unitPriceHt) || 0;
  const tva = Number(item.tvaRate) || 0;
  const ht = qty * pu;
  const ttc = ht * (1 + tva / 100);
  return { ht, tva: ht * (tva / 100), ttc };
}

export default function InvoiceCreatorPage({ editId }: { editId?: number }) {
  const [, navigate] = useLocation();
  const [loading, setLoading] = useState(!!editId);
  const [saving, setSaving] = useState(false);

  const today = new Date().toISOString().split("T")[0];
  const due30 = new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0];

  const [form, setForm] = useState({
    clientName: "", clientEmail: "", clientAddress: "",
    clientIce: "", clientIf: "",
    issueDate: today, dueDate: due30,
    notes: "", status: "draft" as Invoice["status"],
  });
  const [items, setItems] = useState<ItemRow[]>([emptyItem()]);

  useEffect(() => {
    if (!editId) return;
    invoicesApi.get(editId)
      .then(d => {
        const inv = d.invoice;
        setForm({
          clientName: inv.clientName, clientEmail: inv.clientEmail ?? "",
          clientAddress: inv.clientAddress ?? "", clientIce: inv.clientIce ?? "",
          clientIf: inv.clientIf ?? "", issueDate: inv.issueDate,
          dueDate: inv.dueDate ?? due30, notes: inv.notes ?? "",
          status: inv.status,
        });
        setItems(inv.items.map(it => ({
          description: it.description,
          quantity: String(it.quantity),
          unitPriceHt: String(it.unitPriceHt),
          tvaRate: String(it.tvaRate),
        })));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [editId]);

  const f = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(p => ({ ...p, [field]: e.target.value }));

  function updateItem(idx: number, field: keyof ItemRow, value: string) {
    setItems(p => p.map((it, i) => i === idx ? { ...it, [field]: value } : it));
  }

  function addItem() { setItems(p => [...p, emptyItem()]); }
  function removeItem(idx: number) { setItems(p => p.filter((_, i) => i !== idx)); }

  const totalsHt = items.reduce((s, it) => s + calcItem(it).ht, 0);
  const totalsTva = items.reduce((s, it) => s + calcItem(it).tva, 0);
  const totalsTtc = items.reduce((s, it) => s + calcItem(it).ttc, 0);

  async function save() {
    if (!form.clientName.trim()) { alert("Le nom du client est obligatoire."); return; }
    if (items.some(it => !it.description || !it.unitPriceHt)) { alert("Veuillez remplir toutes les lignes de facturation."); return; }
    setSaving(true);
    try {
      const body = {
        ...form,
        clientEmail: form.clientEmail || null,
        clientAddress: form.clientAddress || null,
        clientIce: form.clientIce || null,
        clientIf: form.clientIf || null,
        dueDate: form.dueDate || null,
        notes: form.notes || null,
        items: items.map(it => ({
          description: it.description,
          quantity: Number(it.quantity),
          unitPriceHt: Number(it.unitPriceHt),
          tvaRate: Number(it.tvaRate),
        })),
      };
      if (editId) {
        await invoicesApi.update(editId, body);
      } else {
        await invoicesApi.create(body as Parameters<typeof invoicesApi.create>[0]);
      }
      navigate("/invoices");
    } catch (e: unknown) {
      alert(e instanceof Error ? e.message : "Erreur lors de la sauvegarde.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <AppLayout><p style={{ color: "var(--text-3)", fontFamily: "var(--sans)", fontSize: 13 }}>Chargement…</p></AppLayout>;

  return (
    <AppLayout>
      <div style={{ maxWidth: 880 }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 36, flexWrap: "wrap", gap: 12 }}>
          <div>
            <h1 style={{ fontFamily: "var(--serif)", fontSize: 36, fontWeight: 500, color: "var(--text-1)" }}>
              {editId ? "Modifier la facture" : "Nouvelle facture"}
            </h1>
            <p style={{ color: "var(--text-3)", fontSize: 13, fontFamily: "var(--sans)", marginTop: 4 }}>
              {editId ? "Mettez à jour les informations de la facture" : "Créez une facture professionnelle conforme aux normes marocaines"}
            </p>
          </div>
          {/* Status selector */}
          <select value={form.status} onChange={f("status")} style={{ ...inputStyle, width: "auto", paddingRight: 32 }}>
            <option value="draft">Brouillon</option>
            <option value="sent">Envoyée</option>
            <option value="paid">Payée</option>
            <option value="cancelled">Annulée</option>
          </select>
        </div>

        {/* Client + Meta info */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 28px" }}>
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "28px 24px", marginBottom: 20, gridColumn: "1" }}>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 18, color: "var(--text-1)", marginBottom: 20, fontWeight: 500 }}>Informations client</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
              <Field label="Nom / Raison sociale *"><input value={form.clientName} onChange={f("clientName")} placeholder="Client SARL" style={{ ...inputStyle }} onFocus={e => (e.target.style.borderColor = "var(--border-strong)")} onBlur={e => (e.target.style.borderColor = "var(--border)")} /></Field>
              <Field label="Email" half><input value={form.clientEmail} onChange={f("clientEmail")} type="email" placeholder="client@example.ma" style={inputStyle} onFocus={e => (e.target.style.borderColor = "var(--border-strong)")} onBlur={e => (e.target.style.borderColor = "var(--border)")} /></Field>
              <Field label="ICE" half><input value={form.clientIce} onChange={f("clientIce")} placeholder="000000000000000" style={inputStyle} onFocus={e => (e.target.style.borderColor = "var(--border-strong)")} onBlur={e => (e.target.style.borderColor = "var(--border)")} /></Field>
              <Field label="IF" half><input value={form.clientIf} onChange={f("clientIf")} placeholder="Identifiant Fiscal" style={inputStyle} onFocus={e => (e.target.style.borderColor = "var(--border-strong)")} onBlur={e => (e.target.style.borderColor = "var(--border)")} /></Field>
              <Field label="Adresse"><textarea value={form.clientAddress} onChange={f("clientAddress")} rows={2} placeholder="Adresse complète…" style={{ ...inputStyle, resize: "vertical" }} onFocus={e => (e.target.style.borderColor = "var(--border-strong)")} onBlur={e => (e.target.style.borderColor = "var(--border)")} /></Field>
            </div>
          </div>

          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "28px 24px", marginBottom: 20, gridColumn: "2" }}>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 18, color: "var(--text-1)", marginBottom: 20, fontWeight: 500 }}>Dates</h2>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 10, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--sans)", marginBottom: 6 }}>Date d'émission</label>
              <input type="date" value={form.issueDate} onChange={f("issueDate")} style={inputStyle} onFocus={e => (e.target.style.borderColor = "var(--border-strong)")} onBlur={e => (e.target.style.borderColor = "var(--border)")} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 10, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--sans)", marginBottom: 6 }}>Date d'échéance</label>
              <input type="date" value={form.dueDate} onChange={f("dueDate")} style={inputStyle} onFocus={e => (e.target.style.borderColor = "var(--border-strong)")} onBlur={e => (e.target.style.borderColor = "var(--border)")} />
            </div>
          </div>
        </div>

        {/* Line items */}
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "28px 24px", marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 18, color: "var(--text-1)", fontWeight: 500 }}>Lignes de facturation</h2>
          </div>

          {/* Column headers */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 80px 110px 100px 110px 36px", gap: 8, marginBottom: 10 }}>
            {["Description", "Qté", "PU HT (MAD)", "TVA %", "Total TTC", ""].map(h => (
              <div key={h} style={{ fontSize: 10, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--sans)" }}>{h}</div>
            ))}
          </div>

          {items.map((it, idx) => {
            const { ttc } = calcItem(it);
            return (
              <div key={idx} style={{ display: "grid", gridTemplateColumns: "1fr 80px 110px 100px 110px 36px", gap: 8, marginBottom: 10, alignItems: "center" }}>
                <input value={it.description} onChange={e => updateItem(idx, "description", e.target.value)} placeholder="Description du service ou produit" style={inputStyle} onFocus={e => (e.target.style.borderColor = "var(--border-strong)")} onBlur={e => (e.target.style.borderColor = "var(--border)")} />
                <input type="number" min="0" value={it.quantity} onChange={e => updateItem(idx, "quantity", e.target.value)} style={{ ...inputStyle, textAlign: "center" }} onFocus={e => (e.target.style.borderColor = "var(--border-strong)")} onBlur={e => (e.target.style.borderColor = "var(--border)")} />
                <input type="number" min="0" step="0.01" value={it.unitPriceHt} onChange={e => updateItem(idx, "unitPriceHt", e.target.value)} placeholder="0.00" style={inputStyle} onFocus={e => (e.target.style.borderColor = "var(--border-strong)")} onBlur={e => (e.target.style.borderColor = "var(--border)")} />
                <select value={it.tvaRate} onChange={e => updateItem(idx, "tvaRate", e.target.value)} style={{ ...inputStyle, paddingRight: 8 }}>
                  {TVA_RATES.map(r => <option key={r} value={r}>{r}%</option>)}
                </select>
                <div style={{ fontFamily: "var(--serif)", fontSize: 15, color: gold, textAlign: "right", paddingRight: 4 }}>
                  {ttc.toFixed(2)}
                </div>
                <button onClick={() => removeItem(idx)} disabled={items.length === 1} style={{ background: "none", border: "none", color: items.length === 1 ? "var(--text-3)" : "rgba(200,60,60,0.6)", cursor: items.length === 1 ? "not-allowed" : "pointer", fontSize: 16, padding: 4 }}>✕</button>
              </div>
            );
          })}

          <button onClick={addItem} style={{
            background: "none", border: "1px dashed var(--border)", color: "var(--text-3)",
            padding: "10px 20px", borderRadius: 4, cursor: "pointer", fontSize: 12,
            letterSpacing: "0.06em", fontFamily: "var(--sans)", marginTop: 8, width: "100%",
            transition: "border-color 0.2s, color 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--border-strong)"; e.currentTarget.style.color = gold; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-3)"; }}
          >
            + Ajouter une ligne
          </button>
        </div>

        {/* Totals + Notes */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20, marginBottom: 28 }}>
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "24px" }}>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 18, color: "var(--text-1)", fontWeight: 500, marginBottom: 16 }}>Notes</h2>
            <textarea value={form.notes} onChange={f("notes")} rows={4} placeholder="Conditions de paiement, mentions légales, remerciements…" style={{ ...inputStyle, resize: "vertical" }} onFocus={e => (e.target.style.borderColor = "var(--border-strong)")} onBlur={e => (e.target.style.borderColor = "var(--border)")} />
          </div>

          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "24px" }}>
            <div style={{ marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid var(--border)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 12, color: "var(--text-3)", fontFamily: "var(--sans)" }}>Total HT</span>
                <span style={{ fontFamily: "var(--serif)", fontSize: 16, color: "var(--text-1)" }}>{totalsHt.toFixed(2)} MAD</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 12, color: "var(--text-3)", fontFamily: "var(--sans)" }}>Total TVA</span>
                <span style={{ fontFamily: "var(--serif)", fontSize: 16, color: "var(--text-1)" }}>{totalsTva.toFixed(2)} MAD</span>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 13, color: gold, fontFamily: "var(--sans)", fontWeight: 500 }}>Total TTC</span>
              <span style={{ fontFamily: "var(--serif)", fontSize: 24, color: gold, fontWeight: 500 }}>{totalsTtc.toFixed(2)} MAD</span>
            </div>
          </div>
        </div>

        {/* Save button */}
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button onClick={save} disabled={saving} style={{
            background: gold, color: "#0A1628", border: "none",
            padding: "13px 40px", borderRadius: 4, fontSize: 13, fontWeight: 500,
            letterSpacing: "0.08em", textTransform: "uppercase",
            cursor: saving ? "not-allowed" : "pointer", fontFamily: "var(--sans)", opacity: saving ? 0.7 : 1,
          }}>
            {saving ? "Sauvegarde…" : editId ? "Mettre à jour" : "Créer la facture"}
          </button>
          <button onClick={() => navigate("/invoices")} style={{
            background: "none", border: "1px solid var(--border)", color: "var(--text-3)",
            padding: "13px 24px", borderRadius: 4, fontSize: 13, cursor: "pointer", fontFamily: "var(--sans)",
          }}>Annuler</button>
        </div>
      </div>
    </AppLayout>
  );
}
