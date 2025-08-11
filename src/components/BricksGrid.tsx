import React from "react";

export interface Brick {
  x: number;
  y: number;
  width: number;
  height: number;
  status: number;
  color: string;
}

interface BricksGridProps {
  bricks: Brick[];
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

const BricksGrid: React.FC<BricksGridProps> = ({ bricks, canvasRef }) => {
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    bricks.forEach(brick => {
      if (brick.status === 1) {
        ctx.fillStyle = brick.color;
        ctx.fillRect(brick.x, brick.y, brick.width, brick.height);
        ctx.strokeStyle = "#222";
        ctx.strokeRect(brick.x, brick.y, brick.width, brick.height);
      }
    });
  }, [bricks, canvasRef]);
  return null;
};

export default BricksGrid;
