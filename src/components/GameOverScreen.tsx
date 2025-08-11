import React from "react";

const GameOverScreen: React.FC<{ onRestart: () => void, score: number }> = ({ onRestart, score }) => (
  <div
    style={{
      color: "white",
      textAlign: "center",
      background: "#3e1f2fdd",
      borderRadius: 24,
      padding: "40px 32px",
      boxShadow: "0 0 16px #000c"
    }}
  >
    <h2>Game Over</h2>
    <p>Your score: <b>{score}</b></p>
    <button
      style={{
        fontSize: "1.25rem",
        marginTop: 24,
        background: "#ff5555",
        color: "white",
        border: "none",
        borderRadius: 8,
        padding: "10px 28px",
        cursor: "pointer"
      }}
      onClick={onRestart}
    >
      Restart
    </button>
  </div>
);

export default GameOverScreen;
