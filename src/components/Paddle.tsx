import React from "react";

interface PaddleProps {
  x: number;
  y: number;
  width: number;
  height: number;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

const Paddle: React.FC<PaddleProps> = ({ x, y, width, height, canvasRef }) => {
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#39f";
    ctx.fillRect(x, y, width, height);
  }, [x, y, width, height, canvasRef]);
  return null;
};

export default Paddle;
