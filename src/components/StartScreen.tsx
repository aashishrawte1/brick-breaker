import React from "react";

const StartScreen: React.FC<{ onStart: () => void }> = ({ onStart }) => (
  <div
    style={{
      color: "white",
      textAlign: "center",
      background: "#243157ee",
      borderRadius: "24px",
      padding: "48px 32px",
      boxShadow: "0 0 16px #0008"
    }}
  >
    <h1>Brick Breaker</h1>
    <p>Ready to play? Press <b>Play</b> or <b>Spacebar</b> to start!</p>
    <button
      style={{
        fontSize: "1.5rem",
        padding: "12px 32px",
        background: "#17cfcf",
        border: "none",
        borderRadius: "8px",
        color: "white",
        cursor: "pointer",
        marginTop: 24
      }}
      onClick={onStart}
    >
      Play
    </button>
  </div>
);

export default StartScreen;
