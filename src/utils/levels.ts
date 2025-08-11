import { Brick } from "../components/BricksGrid";

const ROWS = 6;
const COLS = 10;
export function createLevel(): Brick[] {
  const brickWidth = 76;
  const brickHeight = 22;
  const offsetX = 16;
  const offsetY = 32;
  const colors = ["#f66", "#f90", "#3cf", "#3f3", "#ff6", "#fff"];
  let bricks: Brick[] = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      bricks.push({
        x: offsetX + col * (brickWidth + 4),
        y: offsetY + row * (brickHeight + 6),
        width: brickWidth,
        height: brickHeight,
        status: 1,
        color: colors[row % colors.length]
      });
    }
  }
  return bricks;
}
