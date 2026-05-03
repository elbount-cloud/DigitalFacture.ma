export default function Slide2Customer() {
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
          The Customer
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
          gap: "3vw",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "2vh",
            paddingTop: "1vh",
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
            01. Business Owners
          </div>
          <h3 style={{ fontSize: "2vw", fontWeight: 700, margin: 0, color: "#1C2541", lineHeight: 1.2 }}>
            Moroccan Entrepreneurs, Freelancers &amp; SMEs
          </h3>
          <p style={{ fontSize: "1.6vw", lineHeight: 1.65, color: "#555555", margin: 0 }}>
            Trapped in manual, paper-based processes. Spending hours in Excel building invoices, chasing payments by phone, and keeping tax records in binders.
          </p>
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
            gap: "2vh",
            paddingTop: "1vh",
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
            02. The Hustlers
          </div>
          <h3 style={{ fontSize: "2vw", fontWeight: 700, margin: 0, color: "#1C2541", lineHeight: 1.2 }}>
            Long-Hours Professionals Who Need Clarity
          </h3>
          <p style={{ fontSize: "1.6vw", lineHeight: 1.65, color: "#555555", margin: 0 }}>
            Working long days with no time for complex accounting tools. They need to stay organized and professional without learning a new system from scratch.
          </p>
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
            gap: "2vh",
            paddingTop: "1vh",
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
            03. The Value-Driven
          </div>
          <h3 style={{ fontSize: "2vw", fontWeight: 700, margin: 0, color: "#1C2541", lineHeight: 1.2 }}>
            Ethics-First, Rizq-Conscious Professionals
          </h3>
          <p style={{ fontSize: "1.6vw", lineHeight: 1.65, color: "#555555", margin: 0 }}>
            Believe in Baraka and transparent business. They want a system that is honest, clear, and helps them manage their livelihood with integrity.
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
        <span>02</span>
      </div>
    </div>
  );
}
