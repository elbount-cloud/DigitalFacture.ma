import React, { useEffect, useState } from "react";
import AppLayout from "@/components/AppLayout";
import { checkinsApi, type DailyCheckin } from "@/lib/api";

const gold = "#C8A96E";

const inputStyle: React.CSSProperties = {
  width: "100%", background: "rgba(10,22,40,0.6)", border: "1px solid var(--border)",
  borderRadius: 4, padding: "11px 14px", color: "var(--text-1)", fontSize: 14,
  fontFamily: "var(--sans)", outline: "none", transition: "border-color 0.2s",
};

const MOODS = ["😔", "😐", "🙂", "😊", "🌟"];

type CheckinType = "morning" | "evening";

function Section({ title, ar, children }: { title: string; ar: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 40 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24, paddingBottom: 12, borderBottom: "1px solid var(--border)" }}>
        <h2 style={{ fontFamily: "var(--serif)", fontSize: 22, color: "var(--text-1)", fontWeight: 500 }}>{title}</h2>
        <span style={{ fontFamily: "var(--ar)", fontSize: 12, color: "rgba(200,169,110,0.40)", direction: "rtl" }}>{ar}</span>
      </div>
      {children}
    </div>
  );
}

export default function DailyCheckinPage() {
  const today = new Date().toISOString().split("T")[0];
  const [checkins, setCheckins] = useState<DailyCheckin[]>([]);
  const [activeType, setActiveType] = useState<CheckinType>("morning");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [morning, setMorning] = useState({ mood: 3, goals: ["", "", ""] });
  const [evening, setEvening] = useState({
    mood: 3, goalsCompleted: [false, false, false],
    eveningReview: "", wins: "", blockers: "", tomorrowPriority: "",
  });

  useEffect(() => {
    checkinsApi.today()
      .then(d => {
        setCheckins(d.checkins);
        const m = d.checkins.find(c => c.type === "morning");
        const e = d.checkins.find(c => c.type === "evening");
        if (m) {
          setMorning({ mood: m.mood ?? 3, goals: [...(m.morningGoals ?? ["", "", ""])].slice(0, 3).concat(["", "", ""]).slice(0, 3) });
          setActiveType("evening");
        }
        if (e) {
          setEvening({
            mood: e.mood ?? 3,
            goalsCompleted: [...(e.goalsCompleted ?? [false, false, false])].slice(0, 3).concat([false, false, false]).slice(0, 3),
            eveningReview: e.eveningReview ?? "",
            wins: e.wins ?? "",
            blockers: e.blockers ?? "",
            tomorrowPriority: e.tomorrowPriority ?? "",
          });
        }
      })
      .catch(() => {});
  }, []);

  const hasMorning = checkins.some(c => c.type === "morning");
  const hasEvening = checkins.some(c => c.type === "evening");

  async function saveMorning() {
    setSaving(true);
    try {
      await checkinsApi.create({
        date: today, type: "morning",
        mood: morning.mood,
        morningGoals: morning.goals.filter(Boolean),
      });
      setSaved(true);
      setCheckins(p => [...p.filter(c => c.type !== "morning"), { id: 0, date: today, type: "morning", mood: morning.mood, morningGoals: morning.goals, createdAt: new Date().toISOString() }]);
      setActiveType("evening");
      setTimeout(() => setSaved(false), 3000);
    } catch { alert("Erreur lors de la sauvegarde."); }
    finally { setSaving(false); }
  }

  async function saveEvening() {
    setSaving(true);
    try {
      await checkinsApi.create({
        date: today, type: "evening",
        mood: evening.mood,
        goalsCompleted: evening.goalsCompleted,
        eveningReview: evening.eveningReview || null,
        wins: evening.wins || null,
        blockers: evening.blockers || null,
        tomorrowPriority: evening.tomorrowPriority || null,
      });
      setSaved(true);
      setCheckins(p => [...p.filter(c => c.type !== "evening"), { id: 0, date: today, type: "evening", mood: evening.mood, createdAt: new Date().toISOString() }]);
      setTimeout(() => setSaved(false), 3000);
    } catch { alert("Erreur lors de la sauvegarde."); }
    finally { setSaving(false); }
  }

  const todayLabel = new Date().toLocaleDateString("fr-MA", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <AppLayout>
      <div style={{ maxWidth: 700 }}>
        <div style={{ marginBottom: 40 }}>
          <p style={{ fontSize: 11, color: gold, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "var(--sans)", marginBottom: 8 }}>{todayLabel}</p>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: 36, fontWeight: 500, color: "var(--text-1)" }}>Check-in du jour</h1>
          <p style={{ color: "var(--text-3)", fontSize: 13, fontFamily: "var(--sans)", marginTop: 4 }}>Rituels de réflexion matin et soir</p>
        </div>

        {/* Tab selector */}
        <div style={{ display: "flex", gap: 4, marginBottom: 32, background: "var(--surface)", borderRadius: 6, padding: 4, width: "fit-content" }}>
          {(["morning", "evening"] as CheckinType[]).map(t => (
            <button key={t} onClick={() => setActiveType(t)} style={{
              background: activeType === t ? gold : "transparent",
              color: activeType === t ? "#0A1628" : "var(--text-3)",
              border: "none", padding: "8px 24px", borderRadius: 4, cursor: "pointer",
              fontSize: 13, fontFamily: "var(--sans)", fontWeight: activeType === t ? 500 : 400,
              letterSpacing: "0.04em", display: "flex", alignItems: "center", gap: 8,
            }}>
              {t === "morning" ? "🌅 Matin" : "🌙 Soir"}
              {t === "morning" && hasMorning && <span style={{ fontSize: 10, color: activeType === "morning" ? "#0A1628" : "#1E8A4C" }}>✓</span>}
              {t === "evening" && hasEvening && <span style={{ fontSize: 10, color: activeType === "evening" ? "#0A1628" : "#1E8A4C" }}>✓</span>}
            </button>
          ))}
        </div>

        {activeType === "morning" && (
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "36px 32px" }}>
            <Section title="Check-in du matin" ar="تسجيل الصباح">
              {/* Mood */}
              <div style={{ marginBottom: 28 }}>
                <label style={{ display: "block", fontSize: 11, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--sans)", marginBottom: 12 }}>
                  Comment vous sentez-vous ?
                </label>
                <div style={{ display: "flex", gap: 12 }}>
                  {MOODS.map((emoji, i) => (
                    <button key={i} onClick={() => setMorning(p => ({ ...p, mood: i + 1 }))} style={{
                      fontSize: 24, background: "none", border: morning.mood === i + 1 ? `2px solid ${gold}` : "2px solid transparent",
                      borderRadius: 8, padding: "8px 12px", cursor: "pointer",
                      opacity: morning.mood === i + 1 ? 1 : 0.45, transition: "all 0.2s",
                    }}>{emoji}</button>
                  ))}
                </div>
              </div>

              {/* Goals */}
              <div>
                <label style={{ display: "block", fontSize: 11, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--sans)", marginBottom: 12 }}>
                  3 objectifs pour aujourd'hui
                </label>
                {morning.goals.map((g, i) => (
                  <input key={i}
                    placeholder={`Objectif ${i + 1}…`} value={g}
                    onChange={e => setMorning(p => { const gs = [...p.goals]; gs[i] = e.target.value; return { ...p, goals: gs }; })}
                    style={{ ...inputStyle, marginBottom: 10 }}
                    onFocus={e => (e.target.style.borderColor = "var(--border-strong)")}
                    onBlur={e => (e.target.style.borderColor = "var(--border)")}
                  />
                ))}
              </div>
            </Section>

            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <button onClick={saveMorning} disabled={saving || hasMorning} style={{
                background: hasMorning ? "var(--border)" : gold, color: hasMorning ? "var(--text-3)" : "#0A1628",
                border: "none", padding: "12px 32px", borderRadius: 4, fontSize: 13, fontWeight: 500,
                letterSpacing: "0.08em", textTransform: "uppercase", cursor: (saving || hasMorning) ? "not-allowed" : "pointer",
                fontFamily: "var(--sans)",
              }}>
                {hasMorning ? "✓ Check-in enregistré" : saving ? "Sauvegarde…" : "Enregistrer le matin"}
              </button>
              {saved && <span style={{ color: "#1E8A4C", fontSize: 13, fontFamily: "var(--sans)" }}>✓ Sauvegardé</span>}
            </div>
          </div>
        )}

        {activeType === "evening" && (
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "36px 32px" }}>
            <Section title="Bilan du soir" ar="مراجعة المساء">
              {/* Mood */}
              <div style={{ marginBottom: 28 }}>
                <label style={{ display: "block", fontSize: 11, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--sans)", marginBottom: 12 }}>
                  Votre humeur de fin de journée
                </label>
                <div style={{ display: "flex", gap: 12 }}>
                  {MOODS.map((emoji, i) => (
                    <button key={i} onClick={() => setEvening(p => ({ ...p, mood: i + 1 }))} style={{
                      fontSize: 24, background: "none", border: evening.mood === i + 1 ? `2px solid ${gold}` : "2px solid transparent",
                      borderRadius: 8, padding: "8px 12px", cursor: "pointer",
                      opacity: evening.mood === i + 1 ? 1 : 0.45, transition: "all 0.2s",
                    }}>{emoji}</button>
                  ))}
                </div>
              </div>

              {/* Goals completed */}
              {hasMorning && morning.goals.some(Boolean) && (
                <div style={{ marginBottom: 28 }}>
                  <label style={{ display: "block", fontSize: 11, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--sans)", marginBottom: 12 }}>
                    Objectifs accomplis ?
                  </label>
                  {morning.goals.filter(Boolean).map((g, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                      <input type="checkbox" checked={evening.goalsCompleted[i] ?? false}
                        onChange={e => setEvening(p => { const gc = [...p.goalsCompleted]; gc[i] = e.target.checked; return { ...p, goalsCompleted: gc }; })}
                        style={{ width: 16, height: 16, accentColor: gold }} />
                      <span style={{ fontSize: 13, color: "var(--text-2)", fontFamily: "var(--sans)" }}>{g}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Review textarea */}
              {[
                { key: "eveningReview", label: "Bilan de la journée", hint: "Qu'est-ce qui s'est bien passé ? Qu'est-ce que vous auriez pu mieux faire ?" },
                { key: "wins", label: "Victoires du jour", hint: "Vos succès, grandes ou petites, d'aujourd'hui" },
                { key: "blockers", label: "Blocages rencontrés", hint: "Ce qui vous a ralenti ou bloqué" },
                { key: "tomorrowPriority", label: "Priorité de demain", hint: "La chose la plus importante à faire demain matin" },
              ].map(f => (
                <div key={f.key} style={{ marginBottom: 20 }}>
                  <label style={{ display: "block", fontSize: 11, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--sans)", marginBottom: 6 }}>{f.label}</label>
                  <p style={{ fontSize: 11, color: "rgba(245,243,239,0.20)", marginBottom: 8, fontFamily: "var(--sans)" }}>{f.hint}</p>
                  <textarea
                    rows={f.key === "tomorrowPriority" ? 2 : 3} placeholder={`${f.label}…`}
                    value={(evening as unknown as Record<string,string>)[f.key]}
                    onChange={e => setEvening(p => ({ ...p, [f.key]: e.target.value }))}
                    style={{ ...inputStyle, resize: "vertical" }}
                    onFocus={e => (e.target.style.borderColor = "var(--border-strong)")}
                    onBlur={e => (e.target.style.borderColor = "var(--border)")}
                  />
                </div>
              ))}
            </Section>

            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <button onClick={saveEvening} disabled={saving || hasEvening} style={{
                background: hasEvening ? "var(--border)" : gold, color: hasEvening ? "var(--text-3)" : "#0A1628",
                border: "none", padding: "12px 32px", borderRadius: 4, fontSize: 13, fontWeight: 500,
                letterSpacing: "0.08em", textTransform: "uppercase", cursor: (saving || hasEvening) ? "not-allowed" : "pointer",
                fontFamily: "var(--sans)",
              }}>
                {hasEvening ? "✓ Bilan enregistré" : saving ? "Sauvegarde…" : "Enregistrer le bilan"}
              </button>
              {saved && <span style={{ color: "#1E8A4C", fontSize: 13, fontFamily: "var(--sans)" }}>✓ Sauvegardé</span>}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
