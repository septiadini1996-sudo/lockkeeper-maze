// World v2: banks, water, chunky stone walls, gates, exit, big boat, back to front.
import { iso } from '../iso-projection-that-tilts-the-canal.js';
import { drawWater } from './water-channel-with-moving-light.js';
import { drawWallBlock } from './wall-block-raised-in-cream-stone.js';
import { drawBoat } from './boat-with-keeper-and-lantern.js';
import { drawExit } from './exit-flag-that-reads-at-a-glance.js';
import { drawGate } from './lock-gate-that-opens-the-route.js';
import { drawReeds, drawShell } from './reeds-and-shells-on-the-bank.js';
import { drawBanks, drawForegroundBanks } from './ink-wash-canal-banks-around-maze.js';
import { drawGateSplash } from '../feel/water-splash-that-lands-on-the-gate.js';
import { gateShakeOffset, drawGateDust } from '../feel/gate-shake-with-timber-weight.js';
import { drawGoldenRoute } from './golden-ink-route-to-exit.js';

export function drawWorld(ctx, run, time, originX, originY) {
  drawBanks(ctx, run, time, originX, originY);
  const cells = [...run.maze.cells].sort((a, b) => (a.x + a.y) - (b.x + b.y));
  for (const cell of cells) {
    const p = iso(cell.x, cell.y, originX, originY);
    drawWater(ctx, p.x, p.y, time, (cell.x + cell.y) % 3 === 0);
    if (run.explored.has(cell.y * run.maze.cols + cell.x)) {
      ctx.fillStyle = 'rgba(255,214,120,0.13)';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y - 13); ctx.lineTo(p.x + 26, p.y);
      ctx.lineTo(p.x, p.y + 13); ctx.lineTo(p.x - 26, p.y);
      ctx.closePath(); ctx.fill();
    }
  }
  for (const cell of cells) {
    const p = iso(cell.x, cell.y, originX, originY);
    if (cell.walls.n) {
      ctx.save(); ctx.translate(p.x + 15, p.y - 13); ctx.scale(0.68, 0.92);
      drawWallBlock(ctx, 0, 0, 42, (cell.x * 7 + cell.y * 3) % 12 - 6);
      ctx.restore();
    }
    if (cell.walls.w) {
      ctx.save(); ctx.translate(p.x - 15, p.y - 13); ctx.scale(0.68, 0.92);
      drawWallBlock(ctx, 0, 0, 42, (cell.x * 5 + cell.y * 11) % 12 - 6);
      ctx.restore();
    }
    if ((cell.x * 13 + cell.y * 7) % 13 === 0) drawReeds(ctx, p.x + 18, p.y + 5, cell.x + cell.y);
    if ((cell.x * 11 + cell.y * 5) % 19 === 0) drawShell(ctx, p.x - 14, p.y + 7);
  }
  for (const gate of run.gates) {
    const p = iso(gate.cell.x, gate.cell.y, originX, originY);
    const shake = gateShakeOffset(time, gate.open);
    ctx.save(); ctx.translate(p.x + shake, p.y - 8); ctx.scale(1.55, 1.55);
    drawGate(ctx, 0, 0, gate, time);
    ctx.restore();
    drawGateSplash(ctx, p.x, p.y + 8, time, gate.open ? 1.4 : 0.8);
    if (gate.open) drawGateDust(ctx, p.x, p.y - 24, time);
  }
  const goalP = iso(run.goal.x, run.goal.y, originX, originY);
  ctx.save(); ctx.translate(goalP.x, goalP.y - 6); ctx.scale(1.3, 1.3);
  drawExit(ctx, 0, 0, time);
  ctx.restore();
  drawGoldenRoute(ctx, run, time, originX, originY);
  const boatP = iso(run.boat.px, run.boat.py, originX, originY);
  ctx.fillStyle = 'rgba(4,24,32,0.4)';
  ctx.beginPath(); ctx.ellipse(boatP.x, boatP.y + 14, 34, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.save(); ctx.translate(boatP.x, boatP.y - 4); ctx.scale(1.12, 1.12);
  drawBoat(ctx, 0, 0, time);
  ctx.restore();
  drawForegroundBanks(ctx, time);
}
