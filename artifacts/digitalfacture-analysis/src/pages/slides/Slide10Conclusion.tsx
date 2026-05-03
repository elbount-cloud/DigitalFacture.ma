export default function Slide10Conclusion() {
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
          alignItems: "center",
          textAlign: "center",
          padding: "0 12vw",
          boxSizing: "border-box",
          gap: "4vh",
        }}
      >
        <div
          style={{
            width: "10vw",
            height: "10vw",
            borderRadius: "50%",
            border: "0.2vw solid rgba(196, 137, 58, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "1vh",
          }}
        >
          <div
            style={{
              width: "7.5vw",
              height: "7.5vw",
              borderRadius: "50%",
              backgroundColor: "#C4893A",
              opacity: 0.18,
            }}
          />
        </div>

        <h2
          style={{
            fontSize: "5vw",
            fontWeight: 800,
            margin: 0,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
          }}
        >
          DigitalFacture.ma
        </h2>

        <p
          style={{
            fontSize: "2.2vw",
            fontWeight: 400,
            color: "rgba(255,255,255,0.75)",
            margin: 0,
            letterSpacing: "0.01em",
          }}
        >
          Built for Morocco, by Morocco
        </p>

        <div
          style={{
            width: "6vw",
            height: "0.15vh",
            backgroundColor: "#C4893A",
            opacity: 0.6,
          }}
        />

        <div
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "1.6vw",
            color: "rgba(255,255,255,0.5)",
            letterSpacing: "0.1em",
          }}
        >
          digitalfacture.ma
        </div>
      </div>

      <div
        style={{
          height: "8vh",
          padding: "0 8vw",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "0.1vh solid rgba(255,255,255,0.1)",
          fontFamily: "'DM Mono', monospace",
          fontSize: "1.5vw",
          color: "rgba(255,255,255,0.4)",
          textTransform: "uppercase",
        }}
      >
        <span>DigitalFacture.ma</span>
        <span>10</span>
      </div>
    </div>
  );
}
