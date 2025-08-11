import React from "react";

const WinScreen: React.FC<{ onRestart: () => void, score: number }> = ({ onRestart, score }) => (
  <div
    style={{
      color: "white",
      textAlign: "center",
      background: "#2bbb27ee",
      borderRadius: 24,
      padding: "40px 32px",
      boxShadow: "0 0 16px #000c"
    }}
  >
    <h2>Congratulations!</h2>
    <p>You win! Your score: <b>{score}</b></p>
    <button
      style={{
        fontSize: "1.25rem",
        marginTop: 24,
        background: "#17cfcf",
        color: "white",
        border: "none",
        borderRadius: 8,
        padding: "10px 28px",
        cursor: "pointer"
      }}
      onClick={onRestart}
    >
      Play Again
    </button>
  </div>
);

export default WinScreen;
