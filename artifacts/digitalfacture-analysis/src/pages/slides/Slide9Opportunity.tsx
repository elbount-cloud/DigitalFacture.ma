export default function Slide9Opportunity() {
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
          The Opportunity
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
            padding: "3.5vh 3.5vw",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            gap: "1vh",
            boxShadow: "0 0.2vh 1.5vh rgba(0,0,0,0.05)",
            borderBottom: "0.4vh solid #1C2541",
          }}
        >
          <div
            style={{
              fontSize: "8vw",
              fontWeight: 800,
              color: "#1C2541",
              lineHeight: 1,
              letterSpacing: "-0.04em",
            }}
          >
            500K+
          </div>
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "1.5vw",
              color: "#888888",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            eligible Moroccan freelancers and micro-businesses
          </div>
        </div>

        <div
          style={{
            backgroundColor: "#FFFFFF",
            padding: "3.5vh 3.5vw",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            gap: "1vh",
            boxShadow: "0 0.2vh 1.5vh rgba(0,0,0,0.05)",
            borderBottom: "0.4vh solid #C4893A",
          }}
        >
          <div
            style={{
              fontSize: "8vw",
              fontWeight: 800,
              color: "#C4893A",
              lineHeight: 1,
              letterSpacing: "-0.04em",
            }}
          >
            &lt;5%
          </div>
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "1.5vw",
              color: "#888888",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            currently use dedicated invoicing software
          </div>
        </div>

        <div
          style={{
            backgroundColor: "#1C2541",
            color: "#FFFFFF",
            padding: "3.5vh 3.5vw",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            gap: "1vh",
          }}
        >
          <div
            style={{
              fontSize: "8vw",
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 1,
              letterSpacing: "-0.04em",
            }}
          >
            0
          </div>
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "1.5vw",
              color: "rgba(255,255,255,0.6)",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            dominant local SaaS players in this segment
          </div>
        </div>

        <div
          style={{
            backgroundColor: "#FAFAFA",
            border: "0.15vh solid #E0E0E0",
            padding: "3.5vh 3.5vw",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "1.5vh",
          }}
        >
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              color: "#C4893A",
              fontSize: "1.5vw",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            First-Mover Window
          </div>
          <p style={{ fontSize: "1.8vw", fontWeight: 700, color: "#1C2541", margin: 0, lineHeight: 1.35 }}>
            The market is ready. The regulation is coming. The category leader position is open.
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
        <span>09</span>
      </div>
    </div>
  );
}
