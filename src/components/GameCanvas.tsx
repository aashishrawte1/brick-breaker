import React, { useRef, useEffect, useState } from "react";
import HUD from "./HUD";
import { Brick } from "./BricksGrid";
import { createLevel } from "../utils/levels";
import { GameState } from "../App";

interface GameCanvasProps {
  gameState: GameState;
  setGameState: (g: GameState) => void;
  setScore: React.Dispatch<React.SetStateAction<number>>;
  setLives: React.Dispatch<React.SetStateAction<number>>;
  score: number;
  lives: number;
  onGameOver: () => void;
  onWin: () => void;
}

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;
const PADDLE_WIDTH = 110;
const PADDLE_HEIGHT = 16;
const BALL_RADIUS = 10;

const GameCanvas: React.FC<GameCanvasProps> = ({
  gameState,
  setGameState,
  setScore,
  setLives,
  score,
  lives,
  onGameOver,
  onWin
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [paddleX, setPaddleX] = useState(CANVAS_WIDTH / 2 - PADDLE_WIDTH / 2);
  const [ballPos, setBallPos] = useState({
    x: CANVAS_WIDTH / 2,
    y: CANVAS_HEIGHT - 60
  });
  const [ballVel, setBallVel] = useState({ x: 4, y: -5 });
  const [bricks, setBricks] = useState<Brick[]>(createLevel());

  const paused = gameState === "PAUSED";

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setPaddleX(x => Math.max(0, x - 24));
      }
      if (e.key === "ArrowRight") {
        setPaddleX(x => Math.min(CANVAS_WIDTH - PADDLE_WIDTH, x + 24));
      }
      if (e.key === " ") {
        if (gameState === "PLAYING") {
          setGameState("PAUSED");
        } else if (gameState === "PAUSED") {
          setGameState("PLAYING");
        } else if (gameState === "START") {
          resetGame();
          setGameState("PLAYING");
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [gameState, setGameState]);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;
      let mouseX = e.clientX - rect.left - PADDLE_WIDTH / 2;
      setPaddleX(Math.max(0, Math.min(CANVAS_WIDTH - PADDLE_WIDTH, mouseX)));
    };
    if (!paused && gameState === "PLAYING") {
      canvasRef.current?.addEventListener("mousemove", move);
    }
    return () => canvasRef.current?.removeEventListener("mousemove", move);
  }, [paused, gameState]);

  useEffect(() => {
    if (paused || gameState !== "PLAYING") return;
    let rafId: number;

    const gameLoop = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!ctx) return;

      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      ctx.fillStyle = "#181f2e";
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      ctx.fillStyle = "#39f";
      ctx.fillRect(paddleX, CANVAS_HEIGHT - 40, PADDLE_WIDTH, PADDLE_HEIGHT);

      ctx.beginPath();
      ctx.arc(ballPos.x, ballPos.y, BALL_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = "#fff22a";
      ctx.fill();
      ctx.strokeStyle = "#bda820";
      ctx.stroke();

      bricks.forEach(brick => {
        if (brick.status) {
          ctx.fillStyle = brick.color;
          ctx.fillRect(brick.x, brick.y, brick.width, brick.height);
          ctx.strokeStyle = "#222";
          ctx.strokeRect(brick.x, brick.y, brick.width, brick.height);
        }
      });

      let { x, y } = ballPos;
      let { x: dx, y: dy } = ballVel;
      x += dx;
      y += dy;

      if (x < BALL_RADIUS || x > CANVAS_WIDTH - BALL_RADIUS) dx = -dx;
      if (y < BALL_RADIUS) dy = -dy;

      if (
        x > paddleX &&
        x < paddleX + PADDLE_WIDTH &&
        y + BALL_RADIUS > CANVAS_HEIGHT - 40 &&
        y - BALL_RADIUS < CANVAS_HEIGHT - 40 + PADDLE_HEIGHT
      ) {
        dy = -Math.abs(dy);
        dx += ((x - (paddleX + PADDLE_WIDTH / 2)) / (PADDLE_WIDTH / 2)) * 2;
      }

      let hitIndex = -1;
      for (let i = 0; i < bricks.length; i++) {
        const b = bricks[i];
        if (
          b.status &&
          x > b.x &&
          x < b.x + b.width &&
          y - BALL_RADIUS < b.y + b.height &&
          y + BALL_RADIUS > b.y
        ) {
          hitIndex = i;
          break;
        }
      }
      if (hitIndex !== -1) {
        const newBricks = bricks.map((b, idx) =>
          idx === hitIndex ? { ...b, status: 0 } : b
        );
        setBricks(newBricks);
        setScore(s => s + 10);
        dy = -dy;
        if (newBricks.every(b => b.status === 0)) {
          onWin();
          return;
        }
      }

      if (y > CANVAS_HEIGHT) {
        if (lives <= 1) {
          onGameOver();
          return;
        } else {
          setLives(lives - 1);
          setBallPos({ x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT - 60 });
          setBallVel({ x: 4, y: -5 });
          setGameState("PAUSED");
          return;
        }
      }

      setBallPos({ x, y });
      setBallVel({ x: dx, y: dy });

      rafId = requestAnimationFrame(gameLoop);
    };

    rafId = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(rafId);
  }, [paused, gameState, paddleX, ballPos, ballVel, bricks, lives, setScore, setLives, setGameState, onGameOver, onWin]);

  const resetGame = () => {
    setScore(0);
    setLives(3);
    setBallPos({ x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT - 60 });
    setBallVel({ x: 4, y: -5 });
    setBricks(createLevel());
    setPaddleX(CANVAS_WIDTH / 2 - PADDLE_WIDTH / 2);
  };

  return (
    <div style={{ position: "relative" }}>
      <HUD score={score} lives={lives} />

      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        style={{
          border: "3px solid #14203a",
          background: "#181f2e",
          borderRadius: 16
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: 20,
          left: 20,
          display: "flex",
          gap: "10px"
        }}
      >
        <button
          onClick={() => {
            if (gameState === "PLAYING") {
              setGameState("PAUSED");
            } else if (gameState === "PAUSED") {
              setGameState("PLAYING");
            }
          }}
          style={{
            padding: "8px 16px",
            cursor: "pointer",
            borderRadius: 6,
            border: "none",
            background: "#17cfcf",
            color: "#111",
            fontWeight: "bold"
          }}
        >
          {gameState === "PAUSED" ? "Resume" : "Pause"}
        </button>
        <button
          onClick={() => {
            resetGame();
            setGameState("START");
          }}
          style={{
            padding: "8px 16px",
            cursor: "pointer",
            borderRadius: 6,
            border: "none",
            background: "#ff5555",
            color: "white",
            fontWeight: "bold"
          }}
        >
          Restart
        </button>
      </div>

      {paused && (
        <div
          style={{
            position: "absolute",
            top: 180,
            left: 0,
            width: CANVAS_WIDTH,
            textAlign: "center",
            fontSize: "2rem",
            color: "white",
            pointerEvents: "none",
            userSelect: "none"
          }}
        >
          Game Paused - Press Space or Resume Button
        </div>
      )}
    </div>
  );
};

export default GameCanvas;
