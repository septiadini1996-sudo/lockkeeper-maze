// Canal world drawn back to front: water, raised walls, gates, boat, exit.
import { iso } from '../iso-projection-that-tilts-the-canal.js';
import { drawWater } from './water-channel-with-moving-light.js';
import { drawWallBlock } from './wall-block-raised-in-cream-stone.js';
import { drawBoat } from './boat-with-keeper-and-lantern.js';
import { drawExit } from './exit-flag-that-reads-at-a-glance.js';
import { drawGate } from './lock-gate-that-opens-the-route.js';
import { drawReeds, drawShell } from './reeds-and-shells-on-the-bank.js';
import { drawGateSplash } from '../feel/water-splash-that-lands-on-the-gate.js';
import { gateShakeOffset, drawGateDust } from '../feel/gate-shake-with-timber-weight.js';
import { drawInkTrail } from '../feel/ink-trail-where-the-boat-has-been.js';
export function drawWorld(ctx, run, time, originX, originY) {
  const { maze } = run;
  const sorted = maze.cells.slice().sort((a, b) => (a.x + a.y) - (b.x + b.y));
  for (const cell of sorted) {
    const p = iso(cell.x, cell.y, originX, originY);
    drawWater(ctx, p.x, p.y, time, (cell.x + cell.y) % 3 === 0);
  }
  for (const cell of sorted) {
    const p = iso(cell.x, cell.y, originX, originY);
    // Raised blocks on the north and west edges read as the maze walls.
    if (cell.walls.n) { ctx.save(); ctx.translate(p.x + 14, p.y - 13); ctx.scale(0.52, 0.62); drawWallBlock(ctx, 0, 0, 34, (cell.x * 7 + cell.y * 3) % 12 - 6); ctx.restore(); }
    if (cell.walls.w) { ctx.save(); ctx.translate(p.x - 14, p.y - 13); ctx.scale(0.52, 0.62); drawWallBlock(ctx, 0, 0, 34, (cell.x * 5 + cell.y * 11) % 12 - 6); ctx.restore(); }
    if ((cell.x * 13 + cell.y * 7) % 17 === 0) drawReeds(ctx, p.x + 16, p.y + 4, cell.x + cell.y);
    if ((cell.x * 11 + cell.y * 5) % 23 === 0) drawShell(ctx, p.x - 12, p.y + 6);
  }
  const trail = [...run.explored].slice(-26).map((id) => {
    const cell = maze.cells[id];
    return cell ? iso(cell.x, cell.y, originX, originY) : null;
  }).filter(Boolean);
  drawInkTrail(ctx, trail, time);
  for (const gate of run.gates) {
    const p = iso(gate.cell.x, gate.cell.y, originX, originY);
    const shake = gateShakeOffset(time, gate.open);
    drawGate(ctx, p.x + shake, p.y - 6, gate, time);
    drawGateSplash(ctx, p.x, p.y + 6, time, gate.open ? 1.25 : 0.7);
    if (gate.open) drawGateDust(ctx, p.x, p.y - 18, time);
  }
  const goalP = iso(run.goal.x, run.goal.y, originX, originY);
  drawExit(ctx, goalP.x, goalP.y - 4, time);
  const boatP = iso(run.boat.px, run.boat.py, originX, originY);
  ctx.save();
  ctx.translate(boatP.x, boatP.y - 2);
  ctx.scale(1.28, 1.28);
  drawBoat(ctx, 0, 0, time);
  ctx.restore();
}
