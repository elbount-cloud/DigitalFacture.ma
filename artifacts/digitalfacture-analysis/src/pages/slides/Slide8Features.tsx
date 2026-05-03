export default function Slide8Features() {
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
          Must-Have Features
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
          display: "flex",
          flexDirection: "row",
          gap: "4vw",
        }}
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "3.5vh" }}>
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
              01 — Invoice Creation
            </div>
            <h3 style={{ fontSize: "1.9vw", fontWeight: 700, margin: 0, color: "#1C2541" }}>
              One-Click Professional Invoices
            </h3>
            <p style={{ fontSize: "1.55vw", lineHeight: 1.6, color: "#555555", margin: 0 }}>
              Templates in French and Arabic, ready in seconds — not hours.
            </p>
          </div>

          <div style={{ width: "100%", height: "0.1vh", backgroundColor: "#E0E0E0" }} />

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
              02 — Payment Tracking
            </div>
            <h3 style={{ fontSize: "1.9vw", fontWeight: 700, margin: 0, color: "#1C2541" }}>
              Dashboard with Automated Reminders
            </h3>
            <p style={{ fontSize: "1.55vw", lineHeight: 1.6, color: "#555555", margin: 0 }}>
              See who paid, who hasn't, and send follow-ups automatically.
            </p>
          </div>

          <div style={{ width: "100%", height: "0.1vh", backgroundColor: "#E0E0E0" }} />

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
              03 — Mobile-First Design
            </div>
            <h3 style={{ fontSize: "1.9vw", fontWeight: 700, margin: 0, color: "#1C2541" }}>
              Built for On-the-Go Professionals
            </h3>
            <p style={{ fontSize: "1.55vw", lineHeight: 1.6, color: "#555555", margin: 0 }}>
              Full functionality from a smartphone — no desktop required.
            </p>
          </div>
        </div>

        <div style={{ width: "0.12vw", backgroundColor: "#E0E0E0", alignSelf: "stretch", margin: "2vh 0" }} />

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "3.5vh" }}>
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
              04 — Tax Compliance
            </div>
            <h3 style={{ fontSize: "1.9vw", fontWeight: 700, margin: 0, color: "#1C2541" }}>
              Dariba-Ready Document Archive
            </h3>
            <p style={{ fontSize: "1.55vw", lineHeight: 1.6, color: "#555555", margin: 0 }}>
              Organized, searchable records compliant with Moroccan DGI requirements.
            </p>
          </div>

          <div style={{ width: "100%", height: "0.1vh", backgroundColor: "#E0E0E0" }} />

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
              05 — Local Payments
            </div>
            <h3 style={{ fontSize: "1.9vw", fontWeight: 700, margin: 0, color: "#1C2541" }}>
              MAD Currency and Local Bank Support
            </h3>
            <p style={{ fontSize: "1.55vw", lineHeight: 1.6, color: "#555555", margin: 0 }}>
              Moroccan Dirham natively, local bank transfer details, and local date formats built in.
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
        <span>08</span>
      </div>
    </div>
  );
}
