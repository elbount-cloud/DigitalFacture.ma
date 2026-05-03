export default function Slide7Gap() {
  return (
    <div
      className="w-screen h-screen overflow-hidden relative"
      style={{
        backgroundColor: "#1C2541",
        fontFamily: "'Inter', sans-serif",
        color: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ height: "0.6vh", backgroundColor: "#C4893A", flexShrink: 0 }} />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 12vw",
          boxSizing: "border-box",
          gap: "5vh",
        }}
      >
        <div
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "1.5vw",
            color: "#C4893A",
            textTransform: "uppercase",
            letterSpacing: "0.12em",
          }}
        >
          07 — Competitive Position
        </div>

        <h2
          style={{
            fontSize: "4vw",
            fontWeight: 800,
            margin: 0,
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            maxWidth: "70vw",
            textWrap: "balance",
          }}
        >
          DigitalFacture.ma occupies an uncontested position in the Moroccan market.
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "2.5vh", maxWidth: "64vw" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "2vw" }}>
            <div
              style={{
                width: "0.8vw",
                height: "0.8vw",
                borderRadius: "50%",
                backgroundColor: "#C4893A",
                flexShrink: 0,
                marginTop: "0.9vh",
              }}
            />
            <p style={{ fontSize: "1.9vw", margin: 0, color: "rgba(255,255,255,0.85)", lineHeight: 1.5 }}>
              Local by design — MAD currency, French and Arabic UI, Dariba-ready compliance
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "2vw" }}>
            <div
              style={{
                width: "0.8vw",
                height: "0.8vw",
                borderRadius: "50%",
                backgroundColor: "#C4893A",
                flexShrink: 0,
                marginTop: "0.9vh",
              }}
            />
            <p style={{ fontSize: "1.9vw", margin: 0, color: "rgba(255,255,255,0.85)", lineHeight: 1.5 }}>
              Simple enough for a freelancer, capable enough for a growing SME
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "2vw" }}>
            <div
              style={{
                width: "0.8vw",
                height: "0.8vw",
                borderRadius: "50%",
                backgroundColor: "#C4893A",
                flexShrink: 0,
                marginTop: "0.9vh",
              }}
            />
            <p style={{ fontSize: "1.9vw", margin: 0, color: "rgba(255,255,255,0.85)", lineHeight: 1.5 }}>
              Priced for the Moroccan market — not converted from USD SaaS pricing
            </p>
          </div>
        </div>
      </div>

      <div
        style={{
          height: "8vh",
          padding: "0 8vw",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "0.1vh solid rgba(255,255,255,0.12)",
          fontFamily: "'DM Mono', monospace",
          fontSize: "1.5vw",
          color: "rgba(255,255,255,0.45)",
          textTransform: "uppercase",
        }}
      >
        <span>DigitalFacture.ma</span>
        <span>07</span>
      </div>
    </div>
  );
}
