// Minimap v2: slim ink map, exit red, boat gold, percent below.
import { PALETTE } from '../palette-cream-stone-teal-water.js';
import { panel } from './cream-panel-with-teal-binding.js';
import { exploredPercent } from '../run-state-one-boat-one-clock.js';

export function drawMinimap(ctx, run, x, y, w) {
  const cols = run.maze.cols, rows = run.maze.rows;
  const cell = Math.floor((w - 28) / cols);
  const mh = cell * rows;
  panel(ctx, x, y, w, mh + 58, 'MAP FILLS AS YOU GO');
  for (const c of run.maze.cells) {
    const seen = run.explored.has(c.y * cols + c.x);
    ctx.fillStyle = seen ? '#17707a' : '#e7dcc0';
    ctx.fillRect(x + 14 + c.x * cell, y + 30 + c.y * cell, cell - 1.5, cell - 1.5);
    if (seen) {
      ctx.fillStyle = '#c9a86a';
      if (c.walls.n) ctx.fillRect(x + 14 + c.x * cell, y + 30 + c.y * cell, cell - 1.5, 2.4);
      if (c.walls.w) ctx.fillRect(x + 14 + c.x * cell, y + 30 + c.y * cell, 2.4, cell - 1.5);
    }
  }
  ctx.fillStyle = PALETTE.red;
  ctx.fillRect(x + 14 + run.goal.x * cell - 2, y + 30 + run.goal.y * cell - 2, cell + 2.5, cell + 2.5);
  ctx.fillStyle = '#e8b34b';
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x + 14 + run.boat.x * cell + cell / 2, y + 30 + run.boat.y * cell + cell / 2, cell * 0.42, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '700 15px Georgia, serif';
  ctx.fillText(`MAP ${exploredPercent(run)}% FILLED`, x + 14, y + mh + 48);
}
