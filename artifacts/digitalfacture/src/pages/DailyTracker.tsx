import React, { useEffect, useState } from "react";
import AppLayout from "@/components/AppLayout";
import { trackersApi, type DailyTracker } from "@/lib/api";

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <label style={{ display: "block", fontSize: 11, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--sans)", marginBottom: 8 }}>{label}</label>
      {hint && <p style={{ fontSize: 12, color: "var(--text-3)", marginBottom: 8, fontFamily: "var(--sans)" }}>{hint}</p>}
      {children}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "var(--input-bg)",
  border: "1px solid var(--border)",
  borderRadius: 6,
  padding: "11px 14px",
  color: "var(--text-1)",
  fontSize: 14,
  fontFamily: "var(--sans)",
  outline: "none",
};

export default function DailyTrackerPage() {
  const today = new Date().toISOString().split("T")[0];
  const [tracker, setTracker] = useState<DailyTracker | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    revenueCollected: "", invoicesSent: "", clientsCalled: "",
    tasksCompleted: "", hoursWorked: "", notes: "",
  });

  useEffect(() => {
    trackersApi.today()
      .then(d => {
        if (d.tracker) {
          setTracker(d.tracker);
          setForm({
            revenueCollected: d.tracker.revenueCollected ?? "",
            invoicesSent: String(d.tracker.invoicesSent ?? ""),
            clientsCalled: String(d.tracker.clientsCalled ?? ""),
            tasksCompleted: String(d.tracker.tasksCompleted ?? ""),
            hoursWorked: d.tracker.hoursWorked ?? "",
            notes: d.tracker.notes ?? "",
          });
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const f = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [field]: e.target.value }));

  async function save() {
    setSaving(true);
    try {
      const d = await trackersApi.upsert({
        date: today,
        revenueCollected: form.revenueCollected || null,
        invoicesSent: form.invoicesSent ? Number(form.invoicesSent) : null,
        clientsCalled: form.clientsCalled ? Number(form.clientsCalled) : null,
        tasksCompleted: form.tasksCompleted ? Number(form.tasksCompleted) : null,
        hoursWorked: form.hoursWorked || null,
        notes: form.notes || null,
      } as Parameters<typeof trackersApi.upsert>[0]);
      setTracker(d.tracker);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      alert("Erreur lors de la sauvegarde.");
    } finally {
      setSaving(false);
    }
  }

  const todayLabel = new Date().toLocaleDateString("fr-MA", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <AppLayout>
      <div style={{ maxWidth: 700 }}>
        <div style={{ marginBottom: 36 }}>
          <p style={{ fontSize: 11, color: "var(--brand-gold)", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "var(--sans)", marginBottom: 8 }}>{todayLabel}</p>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(28px, 5vw, 38px)", fontWeight: 500, color: "var(--text-1)" }}>Suivi quotidien</h1>
          <p style={{ color: "var(--text-3)", fontSize: 13, fontFamily: "var(--sans)", marginTop: 4 }}>
            {tracker ? "Mise à jour de votre suivi d'aujourd'hui" : "Enregistrez votre activité de la journée"}
          </p>
        </div>

        {loading ? (
          <p style={{ color: "var(--text-3)", fontFamily: "var(--sans)", fontSize: 13 }}>Chargement…</p>
        ) : (
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "32px 28px", boxShadow: "var(--shadow-card)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0 24px" }}>
              <Field label="Revenus collectés (MAD)" hint="Total encaissé aujourd'hui">
                <input
                  type="number" step="0.01" placeholder="0.00"
                  value={form.revenueCollected} onChange={f("revenueCollected")}
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = "var(--border-strong)")}
                  onBlur={e => (e.target.style.borderColor = "var(--border)")}
                />
              </Field>
              <Field label="Factures envoyées" hint="Nombre de factures">
                <input
                  type="number" min="0" placeholder="0"
                  value={form.invoicesSent} onChange={f("invoicesSent")}
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = "var(--border-strong)")}
                  onBlur={e => (e.target.style.borderColor = "var(--border)")}
                />
              </Field>
              <Field label="Clients appelés" hint="Appels commerciaux">
                <input
                  type="number" min="0" placeholder="0"
                  value={form.clientsCalled} onChange={f("clientsCalled")}
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = "var(--border-strong)")}
                  onBlur={e => (e.target.style.borderColor = "var(--border)")}
                />
              </Field>
              <Field label="Tâches complétées" hint="Tâches finalisées">
                <input
                  type="number" min="0" placeholder="0"
                  value={form.tasksCompleted} onChange={f("tasksCompleted")}
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = "var(--border-strong)")}
                  onBlur={e => (e.target.style.borderColor = "var(--border)")}
                />
              </Field>
            </div>

            <Field label="Heures travaillées">
              <input
                type="number" step="0.5" min="0" max="24" placeholder="8.0"
                value={form.hoursWorked} onChange={f("hoursWorked")}
                style={{ ...inputStyle, maxWidth: 160 }}
                onFocus={e => (e.target.style.borderColor = "var(--border-strong)")}
                onBlur={e => (e.target.style.borderColor = "var(--border)")}
              />
            </Field>

            <Field label="Notes libres" hint="Observations, retours client, priorités…">
              <textarea
                rows={4} placeholder="Notes du jour…"
                value={form.notes} onChange={f("notes")}
                style={{ ...inputStyle, resize: "vertical" }}
                onFocus={e => (e.target.style.borderColor = "var(--border-strong)")}
                onBlur={e => (e.target.style.borderColor = "var(--border)")}
              />
            </Field>

            <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 8 }}>
              <button
                onClick={save} disabled={saving}
                style={{
                  background: "var(--brand-gold)", color: "var(--bg)", border: "none",
                  padding: "12px 32px", borderRadius: 7, fontSize: 13, fontWeight: 600,
                  letterSpacing: "0.08em", textTransform: "uppercase",
                  cursor: saving ? "not-allowed" : "pointer",
                  fontFamily: "var(--sans)", opacity: saving ? 0.7 : 1,
                }}
              >
                {saving ? "Sauvegarde…" : tracker ? "Mettre à jour" : "Enregistrer"}
              </button>
              {saved && (
                <span style={{ color: "var(--ok)", fontSize: 13, fontFamily: "var(--sans)" }}>✓ Sauvegardé</span>
              )}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
