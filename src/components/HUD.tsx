import React from "react";

interface HUDProps {
  score: number;
  lives: number;
}

const HUD: React.FC<HUDProps> = ({ score, lives }) => (
  <div
    style={{
      position: "absolute",
      top: 20,
      left: "50%",
      transform: "translateX(-50%)",
      display: "flex",
      gap: 32,
      color: "white",
      fontSize: "1.25rem",
      zIndex: 1,
      pointerEvents: "none"
    }}
  >
    <div>Score: {score}</div>
    <div>Lives: {lives}</div>
  </div>
);

export default HUD;
