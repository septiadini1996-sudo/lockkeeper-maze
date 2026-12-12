// Minimap that fills with ink as the boat explores: explored water in teal.
import { PALETTE } from '../palette-cream-stone-teal-water.js';
import { panel } from './cream-panel-with-teal-binding.js';
import { exploredPercent } from '../run-state-one-boat-one-clock.js';
export function drawMinimap(ctx, run, x, y, w) {
  const { maze } = run;
  const cell = Math.floor((w - 28) / maze.cols);
  const h = cell * maze.rows + 58;
  panel(ctx, x, y, w, h, 'MAP FILLS AS YOU GO');
  for (const c of maze.cells) {
    const explored = run.explored.has(c.y * maze.cols + c.x);
    ctx.fillStyle = explored ? PALETTE.water : '#e7dcc0';
    ctx.fillRect(x + 14 + c.x * cell, y + 34 + c.y * cell, cell - 1, cell - 1);
    if (explored) {
      ctx.fillStyle = PALETTE.wallRight;
      if (c.walls.n) ctx.fillRect(x + 14 + c.x * cell, y + 34 + c.y * cell, cell - 1, 2);
      if (c.walls.w) ctx.fillRect(x + 14 + c.x * cell, y + 34 + c.y * cell, 2, cell - 1);
    }
  }
  ctx.fillStyle = PALETTE.red;
  ctx.fillRect(x + 14 + run.goal.x * cell - 2, y + 34 + run.goal.y * cell - 2, cell + 3, cell + 3);
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.arc(x + 14 + run.boat.x * cell + cell / 2, y + 34 + run.boat.y * cell + cell / 2, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText(`MAP ${exploredPercent(run)}% FILLED`, x + 14, y + h - 12);
  return h;
}
