export default function Slide1Title() {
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
          height: "38vh",
          backgroundColor: "#1C2541",
          color: "#FFFFFF",
          padding: "5vh 8vw",
          boxSizing: "border-box",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              fontSize: "1.5vw",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              opacity: 0.9,
            }}
          >
            DigitalFacture.ma
          </div>
          <div
            style={{
              fontSize: "1.5vw",
              fontWeight: 400,
              fontFamily: "'DM Mono', monospace",
              opacity: 0.7,
            }}
          >
            digitalfacture.ma
          </div>
        </div>

        <h1
          style={{
            fontSize: "5vw",
            fontWeight: 800,
            margin: 0,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            textWrap: "balance",
          }}
        >
          Business Analysis
        </h1>

        <div
          style={{
            position: "absolute",
            bottom: "-4.5vw",
            right: "8vw",
            width: "9vw",
            height: "9vw",
            borderRadius: "50%",
            border: "0.25vw solid #C4893A",
            backgroundColor: "#FAFAFA",
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "7vw",
              height: "7vw",
              borderRadius: "50%",
              border: "0.12vw solid #C4893A",
              opacity: 0.45,
            }}
          />
        </div>
      </div>

      <div
        style={{
          flex: 1,
          padding: "9vh 8vw 6vh",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <p
          style={{
            fontSize: "2vw",
            fontWeight: 400,
            color: "#555555",
            margin: 0,
            maxWidth: "58vw",
            lineHeight: 1.5,
            textWrap: "pretty",
          }}
        >
          Digitizing Invoicing for Moroccan Professionals
        </p>

        <div
          style={{
            marginTop: "auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "3.5vh 8vw",
            fontFamily: "'DM Mono', monospace",
            maxWidth: "52vw",
            borderTop: "0.15vh solid #E0E0E0",
            paddingTop: "4vh",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8vh" }}>
            <span style={{ color: "#888888", fontSize: "1.5vw", textTransform: "uppercase", letterSpacing: "0.06em" }}>Market Focus</span>
            <span style={{ fontWeight: 600, fontSize: "1.6vw", color: "#1C2541" }}>Morocco — SMEs & Freelancers</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8vh" }}>
            <span style={{ color: "#888888", fontSize: "1.5vw", textTransform: "uppercase", letterSpacing: "0.06em" }}>Date</span>
            <span style={{ fontWeight: 600, fontSize: "1.6vw" }}>May 2026</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8vh" }}>
            <span style={{ color: "#888888", fontSize: "1.5vw", textTransform: "uppercase", letterSpacing: "0.06em" }}>Analysis Type</span>
            <span style={{ fontWeight: 600, fontSize: "1.6vw", color: "#1C2541" }}>Business & Competitive</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8vh" }}>
            <span style={{ color: "#888888", fontSize: "1.5vw", textTransform: "uppercase", letterSpacing: "0.06em" }}>Reference</span>
            <span style={{ fontWeight: 600, fontSize: "1.6vw" }}>DF-2026-001</span>
          </div>
        </div>
      </div>
    </div>
  );
}
