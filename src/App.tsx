import React, { useState } from "react";
import GameCanvas from "./components/GameCanvas";
import StartScreen from "./components/StartScreen";
import GameOverScreen from "./components/GameOverScreen";
import WinScreen from "./components/WinScreen";

export type GameState = "START" | "PLAYING" | "PAUSED" | "GAME_OVER" | "WIN";

function App() {
  const [gameState, setGameState] = useState<GameState>("START");
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);

  const startGame = () => {
    setScore(0);
    setLives(3);
    setGameState("PLAYING");
  };

  const gameOver = () => {
    setGameState("GAME_OVER");
  };

  const winGame = () => {
    setGameState("WIN");
  };

  const restartGame = () => {
    setScore(0);
    setLives(3);
    setGameState("START");
  };

  return (
    <div
      style={{
        background: "#181f2e",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      {gameState === "START" && (
        <StartScreen onStart={startGame} />
      )}

      {gameState === "PLAYING" || gameState === "PAUSED" ? (
        <GameCanvas
          gameState={gameState}
          setGameState={setGameState}
          setScore={setScore}
          setLives={setLives}
          score={score}
          lives={lives}
          onGameOver={gameOver}
          onWin={winGame}
        />
      ) : null}

      {gameState === "GAME_OVER" && (
        <GameOverScreen onRestart={restartGame} score={score} />
      )}

      {gameState === "WIN" && (
        <WinScreen onRestart={restartGame} score={score} />
      )}
    </div>
  );
}

export default App;
