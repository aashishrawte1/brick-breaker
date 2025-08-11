# 🎮 Brick Breaker Game (React + TypeScript + HTML5 Canvas)

A modern, responsive **web-based Brick Breaker game** built with **React, TypeScript, and HTML5 Canvas** — complete with smooth animations, responsive controls, and full game states including **Start**, **Pause**, **Resume**, **Restart**, **Game Over**, and **Win**.

---

## 🚀 Demo
[Live Game Demo](#) _(https://brick-breaker-eight-xi.vercel.app/)_


---

## ✨ Features

- **Classic Arcade Gameplay**: Paddle, ball, and brick-breaking just like the original.
- **Game States**: `START` → `PLAYING` / `PAUSED` → `WIN` or `GAME_OVER`.
- **Pause & Resume**: Press **Space** or use the pause button.
- **Restart Button**: Resets score, lives, bricks, and state.
- **Physics**: Ball bounces realistically off paddle, walls, and bricks.
- **Scoring System**: Earn points for each brick destroyed.
- **Victory Condition**: Break all bricks to win.
- **Loss Condition**: Lose all lives → Game Over.
- **Responsive Controls**:
  - Keyboard **Arrow keys** to move paddle
  - Mouse movement for precision
  - Spacebar to pause/resume/start
- **Responsive Layout**: Works on desktops and mobile devices.

---

## 🛠 Tech Stack

- **React** (with **TypeScript** for type safety)
- **HTML5 Canvas** for rendering game objects
- **CSS** (inline styles, easily adaptable to CSS Modules or Tailwind)
- **Vercel** for deployment

---

## 📂 Project Structure

src/
    components/
        GameCanvas.tsx → Main canvas rendering & game loop
        HUD.tsx → Score & lives display
        StartScreen.tsx → Start UI
        GameOverScreen.tsx → Game Over UI
        WinScreen.tsx → Win UI
        BricksGrid.tsx → Brick definitions
    utils/
        levels.ts → Level/grid generation
    App.tsx → Game state manager
    index.tsx → Entry point


---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

git clone https://github.com/aashishrawte1/brick-breaker.git
cd brick-breaker


### 2️⃣ Install dependencies
npm install


### 3️⃣ Start the development server
npm start

This will launch the game at [http://localhost:3000](http://localhost:3000).

---

## 🎮 How to Play

| Action                          | Control                                    |
|---------------------------------|---------------------------------------------|
| Move Paddle (Desktop)           | `←` Left Arrow / `→` Right Arrow            |
| Move Paddle (Precise)           | Mouse Move                                 |
| Start Game                      | Spacebar / Click **Play**                  |
| Pause / Resume                  | Spacebar / Click **Pause / Resume button** |
| Restart                         | Restart button                             |

**Goal:** Break all bricks without losing all your lives.

---

## 🌍 Deployment

Easily deploy to **Vercel** by importing my github repo there.

## 📌 Assumptions & Notes

- Graphics are simple shapes — no external sprite libraries.
- No third-party physics engine — everything is coded manually.
- Canvas size is 800×600, scales proportionally for mobile.
- All assets generated dynamically; no images required.
- State management is local (`useState`), no Redux/Zustand needed.

---

## 📜 License
This project is open-source. You can modify, share, and use it for learning or portfolio purposes.

---
