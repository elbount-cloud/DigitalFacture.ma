export default function Slide5LocalCompetitors() {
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
          Local Competitors
        </h2>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1.5vw", opacity: 0.7 }}>
          DF-2026-001
        </div>
      </div>

      <div
        style={{
          flex: 1,
          padding: "5vh 8vw 0",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: "3.5vh",
        }}
      >
        <div style={{ display: "flex", gap: "4vw" }}>
          <div
            style={{
              flex: 1,
              backgroundColor: "#FFFFFF",
              padding: "3.5vh 3vw",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              gap: "1.8vh",
              boxShadow: "0 0.2vh 1.5vh rgba(0,0,0,0.05)",
              borderTop: "0.4vh solid #1C2541",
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
              Local — Accounting Suite
            </div>
            <h3 style={{ fontSize: "2.3vw", fontWeight: 800, margin: 0, color: "#1C2541" }}>
              Manageo
            </h3>
            <p style={{ fontSize: "1.6vw", lineHeight: 1.6, color: "#555555", margin: 0 }}>
              Web-based accounting suite aimed at professional accountants. Feature-rich but carries a complex UI that overwhelms solo operators and freelancers.
            </p>
            <div
              style={{
                display: "flex",
                gap: "1.5vw",
                paddingTop: "1vh",
                borderTop: "0.1vh solid #E0E0E0",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5vh" }}>
                <span style={{ fontSize: "1.5vw", color: "#888888", fontFamily: "'DM Mono', monospace", textTransform: "uppercase" }}>Target</span>
                <span style={{ fontSize: "1.6vw", fontWeight: 600, color: "#333333" }}>Accountants &amp; Firms</span>
              </div>
              <div style={{ width: "0.1vw", backgroundColor: "#E0E0E0" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5vh" }}>
                <span style={{ fontSize: "1.5vw", color: "#888888", fontFamily: "'DM Mono', monospace", textTransform: "uppercase" }}>Gap</span>
                <span style={{ fontSize: "1.6vw", fontWeight: 600, color: "#C4893A" }}>Not built for freelancers</span>
              </div>
            </div>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: "#FFFFFF",
              padding: "3.5vh 3vw",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              gap: "1.8vh",
              boxShadow: "0 0.2vh 1.5vh rgba(0,0,0,0.05)",
              borderTop: "0.4vh solid #5C6B89",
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
              Local — ERP Platform
            </div>
            <h3 style={{ fontSize: "2.3vw", fontWeight: 800, margin: 0, color: "#1C2541" }}>
              JeGere
            </h3>
            <p style={{ fontSize: "1.6vw", lineHeight: 1.6, color: "#555555", margin: 0 }}>
              Moroccan ERP targeting mid-size companies. Steep onboarding curve and high licensing cost make it inaccessible to the SME and solo market.
            </p>
            <div
              style={{
                display: "flex",
                gap: "1.5vw",
                paddingTop: "1vh",
                borderTop: "0.1vh solid #E0E0E0",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5vh" }}>
                <span style={{ fontSize: "1.5vw", color: "#888888", fontFamily: "'DM Mono', monospace", textTransform: "uppercase" }}>Target</span>
                <span style={{ fontSize: "1.6vw", fontWeight: 600, color: "#333333" }}>Mid-size Companies</span>
              </div>
              <div style={{ width: "0.1vw", backgroundColor: "#E0E0E0" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5vh" }}>
                <span style={{ fontSize: "1.5vw", color: "#888888", fontFamily: "'DM Mono', monospace", textTransform: "uppercase" }}>Gap</span>
                <span style={{ fontSize: "1.6vw", fontWeight: 600, color: "#C4893A" }}>High cost, steep setup</span>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: "#1C2541",
            color: "#FFFFFF",
            padding: "2.5vh 3.5vw",
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            gap: "2vw",
          }}
        >
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "1.5vw",
              color: "#C4893A",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              whiteSpace: "nowrap",
            }}
          >
            Market Gap
          </div>
          <div style={{ width: "0.1vw", height: "4vh", backgroundColor: "rgba(255,255,255,0.2)" }} />
          <p style={{ fontSize: "1.6vw", margin: 0, color: "rgba(255,255,255,0.9)", lineHeight: 1.5 }}>
            Neither product addresses the solo operator or small team market with a simple, mobile-first experience in French or Arabic.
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
        <span>05</span>
      </div>
    </div>
  );
}
