export default function Slide4Market() {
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
          The Moroccan Market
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
          flexDirection: "row",
          gap: "6vw",
        }}
      >
        <div
          style={{
            width: "28vw",
            display: "flex",
            flexDirection: "column",
            gap: "4vh",
            justifyContent: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8vh" }}>
            <div
              style={{
                fontSize: "9vw",
                fontWeight: 800,
                color: "#1C2541",
                lineHeight: 1,
                letterSpacing: "-0.04em",
              }}
            >
              95%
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
              of businesses are SMEs
            </div>
          </div>

          <div
            style={{
              width: "100%",
              height: "0.15vh",
              backgroundColor: "#E0E0E0",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "0.8vh" }}>
            <div
              style={{
                fontSize: "9vw",
                fontWeight: 800,
                color: "#C4893A",
                lineHeight: 1,
                letterSpacing: "-0.04em",
              }}
            >
              40%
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
              of national GDP
            </div>
          </div>
        </div>

        <div
          style={{
            width: "0.12vw",
            backgroundColor: "#E0E0E0",
            alignSelf: "stretch",
            margin: "2vh 0",
          }}
        />

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "3.5vh",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "1.2vh" }}>
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                color: "#C4893A",
                fontSize: "1.5vw",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              The Opportunity
            </div>
            <p style={{ fontSize: "1.8vw", lineHeight: 1.6, color: "#333333", margin: 0, fontWeight: 600 }}>
              Morocco's SME sector is large, underserved, and ready for digital tools.
            </p>
            <p style={{ fontSize: "1.6vw", lineHeight: 1.65, color: "#555555", margin: 0 }}>
              Digital payment and e-invoicing adoption accelerated post-COVID, yet most professionals still rely on manual tools.
            </p>
          </div>

          <div
            style={{
              backgroundColor: "#1C2541",
              color: "#FFFFFF",
              padding: "3vh 3vw",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              gap: "1vh",
            }}
          >
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "1.5vw",
                color: "#C4893A",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              Regulatory Driver
            </div>
            <p style={{ fontSize: "1.65vw", lineHeight: 1.55, margin: 0, color: "rgba(255,255,255,0.9)" }}>
              The push toward digital tax compliance via DGI directives creates a forced adoption window — the market must transition.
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
          borderTop: "0.1vh solid #E0E0E0",
          fontFamily: "'DM Mono', monospace",
          fontSize: "1.5vw",
          color: "#888888",
          textTransform: "uppercase",
        }}
      >
        <span>DigitalFacture.ma</span>
        <span>04</span>
      </div>
    </div>
  );
}
