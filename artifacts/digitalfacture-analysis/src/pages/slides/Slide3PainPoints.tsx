export default function Slide3PainPoints() {
  return (
    <div
      className="w-screen h-screen overflow-hidden relative"
      style={{
        backgroundColor: "#FAFAFA",
        fontFamily: "'Inter', sans-serif",
        color: "#333333",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          height: "15vh",
          backgroundColor: "#1C2541",
          color: "#FFFFFF",
          padding: "4vh 8vw",
          boxSizing: "border-box",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ fontSize: "2.8vw", fontWeight: 700, margin: 0, letterSpacing: "-0.02em" }}>
          The Pain Points
        </h2>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1.5vw", opacity: 0.7 }}>
          DF-2026-001
        </div>
      </div>

      <div
        style={{
          flex: 1,
          padding: "4vh 8vw 0",
          boxSizing: "border-box",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "1fr 1fr",
          gap: "3vh 4vw",
        }}
      >
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderLeft: "0.4vw solid #1C2541",
            padding: "3.5vh 3vw",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "1.5vh",
            boxShadow: "0 0.2vh 1.5vh rgba(0,0,0,0.05)",
          }}
        >
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              color: "#888888",
              fontSize: "1.5vw",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            01 — Time Loss
          </div>
          <h3 style={{ fontSize: "2.1vw", fontWeight: 700, margin: 0, color: "#1C2541" }}>
            Hours Lost to Manual Invoicing
          </h3>
          <p style={{ fontSize: "1.6vw", lineHeight: 1.6, color: "#555555", margin: 0 }}>
            Professionals spend hours building each invoice in Word or Excel — time that should go toward their actual work.
          </p>
        </div>

        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderLeft: "0.4vw solid #C4893A",
            padding: "3.5vh 3vw",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "1.5vh",
            boxShadow: "0 0.2vh 1.5vh rgba(0,0,0,0.05)",
          }}
        >
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              color: "#888888",
              fontSize: "1.5vw",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            02 — Payment Delays
          </div>
          <h3 style={{ fontSize: "2.1vw", fontWeight: 700, margin: 0, color: "#1C2541" }}>
            No System to Track Who Paid
          </h3>
          <p style={{ fontSize: "1.6vw", lineHeight: 1.6, color: "#555555", margin: 0 }}>
            Without a tracking system, unpaid invoices slip through the cracks — causing cash flow crises that threaten business continuity.
          </p>
        </div>

        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderLeft: "0.4vw solid #C4893A",
            padding: "3.5vh 3vw",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "1.5vh",
            boxShadow: "0 0.2vh 1.5vh rgba(0,0,0,0.05)",
          }}
        >
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              color: "#888888",
              fontSize: "1.5vw",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            03 — Lack of Professionalism
          </div>
          <h3 style={{ fontSize: "2.1vw", fontWeight: 700, margin: 0, color: "#1C2541" }}>
            Documents That Don't Reflect Quality
          </h3>
          <p style={{ fontSize: "1.6vw", lineHeight: 1.6, color: "#555555", margin: 0 }}>
            Amateur-looking invoices undermine client trust — a first impression that contradicts the quality of their actual work.
          </p>
        </div>

        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderLeft: "0.4vw solid #1C2541",
            padding: "3.5vh 3vw",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "1.5vh",
            boxShadow: "0 0.2vh 1.5vh rgba(0,0,0,0.05)",
          }}
        >
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              color: "#888888",
              fontSize: "1.5vw",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            04 — Tax Anxiety
          </div>
          <h3 style={{ fontSize: "2.1vw", fontWeight: 700, margin: 0, color: "#1C2541" }}>
            Fear of Errors with the Dariba
          </h3>
          <p style={{ fontSize: "1.6vw", lineHeight: 1.6, color: "#555555", margin: 0 }}>
            Lost documents and manual errors create real risk of non-compliance with Moroccan tax authorities — a source of constant anxiety.
          </p>
        </div>
      </div>

      <div
        style={{
          height: "8vh",
          padding: "0 8vw",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "0.1vh solid #E0E0E0",
          fontFamily: "'DM Mono', monospace",
          fontSize: "1.5vw",
          color: "#888888",
          textTransform: "uppercase",
        }}
      >
        <span>DigitalFacture.ma</span>
        <span>03</span>
      </div>
    </div>
  );
}
