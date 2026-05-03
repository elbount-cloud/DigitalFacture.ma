export default function Slide6GlobalCompetitors() {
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
          Global Competitors
        </h2>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1.5vw", opacity: 0.7 }}>
          DF-2026-001
        </div>
      </div>

      <div
        style={{
          flex: 1,
          padding: "4.5vh 8vw 0",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: "3vh",
        }}
      >
        <div style={{ display: "flex", gap: "3vw" }}>
          <div
            style={{
              flex: 1,
              backgroundColor: "#FFFFFF",
              padding: "3vh 2.5vw",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              gap: "1.5vh",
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
                letterSpacing: "0.07em",
              }}
            >
              USA — Accounting
            </div>
            <h3 style={{ fontSize: "2.2vw", fontWeight: 800, margin: 0, color: "#1C2541" }}>QuickBooks</h3>
            <p style={{ fontSize: "1.55vw", lineHeight: 1.6, color: "#555555", margin: 0 }}>
              USD pricing only. English and Spanish UI. No Moroccan Dirham (MAD) support and no local tax compliance logic for the DGI.
            </p>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: "#FFFFFF",
              padding: "3vh 2.5vw",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              gap: "1.5vh",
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
                letterSpacing: "0.07em",
              }}
            >
              Canada — Invoicing
            </div>
            <h3 style={{ fontSize: "2.2vw", fontWeight: 800, margin: 0, color: "#1C2541" }}>FreshBooks</h3>
            <p style={{ fontSize: "1.55vw", lineHeight: 1.6, color: "#555555", margin: 0 }}>
              Built for North American freelancers. No French or Arabic UI, no local tax logic. Pricing is in USD and inaccessible for the Moroccan market.
            </p>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: "#FFFFFF",
              padding: "3vh 2.5vw",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              gap: "1.5vh",
              boxShadow: "0 0.2vh 1.5vh rgba(0,0,0,0.05)",
              borderTop: "0.4vh solid #A0AABF",
            }}
          >
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                color: "#888888",
                fontSize: "1.5vw",
                textTransform: "uppercase",
                letterSpacing: "0.07em",
              }}
            >
              India — SaaS Suite
            </div>
            <h3 style={{ fontSize: "2.2vw", fontWeight: 800, margin: 0, color: "#1C2541" }}>Zoho Invoice</h3>
            <p style={{ fontSize: "1.55vw", lineHeight: 1.6, color: "#555555", margin: 0 }}>
              Closest global option, but lacks Arabic RTL support and Moroccan-specific invoice templates. Localization is surface-level, not structural.
            </p>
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
            Common Gap
          </div>
          <div style={{ width: "0.1vw", height: "4vh", backgroundColor: "rgba(255,255,255,0.2)" }} />
          <p style={{ fontSize: "1.6vw", margin: 0, color: "rgba(255,255,255,0.9)", lineHeight: 1.5 }}>
            All global tools miss the language, currency, and compliance needs of the Moroccan market. They were not built with Morocco in mind.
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
        <span>06</span>
      </div>
    </div>
  );
}
