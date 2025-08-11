import React from "react";

interface BallProps {
  x: number;
  y: number;
  radius: number;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

const Ball: React.FC<BallProps> = ({ x, y, radius, canvasRef }) => {
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = "#fff22a";
    ctx.fill();
    ctx.strokeStyle = "#bda820";
    ctx.lineWidth = 2;
    ctx.stroke();
  }, [x, y, radius, canvasRef]);
  return null;
};

export default Ball;
