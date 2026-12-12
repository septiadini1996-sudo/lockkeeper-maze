// World v3: bright wide canal first, LOW cream walls on cell edges,
// gates, exit, golden route, boat sitting IN the water. Back to front.
// The maze must read in one glance: turquoise channel = where you sail,
// cream ridge = wall you cannot cross, gold line = proven route.
import { iso, TILE_W, TILE_H } from '../iso-projection-that-tilts-the-canal.js';
import { drawWater } from './water-channel-with-moving-light.js';
import { drawWallSegment, drawWallPost } from './wall-block-raised-in-cream-stone.js';
import { drawBoat } from './boat-with-keeper-and-lantern.js';
import { drawExit } from './exit-flag-that-reads-at-a-glance.js';
import { drawGate } from './lock-gate-that-opens-the-route.js';
import { drawReeds, drawShell } from './reeds-and-shells-on-the-bank.js';
import { drawBanks, drawForegroundBanks } from './ink-wash-canal-banks-around-maze.js';
import { drawGateSplash } from '../feel/water-splash-that-lands-on-the-gate.js';
import { gateShakeOffset, drawGateDust } from '../feel/gate-shake-with-timber-weight.js';
import { drawGoldenRoute } from './golden-ink-route-to-exit.js';

// Diamond corners of one cell: north, east, south, west.
function corners(p) {
  return {
    n: { x: p.x, y: p.y - TILE_H / 2 },
    e: { x: p.x + TILE_W / 2, y: p.y },
    s: { x: p.x, y: p.y + TILE_H / 2 },
    w: { x: p.x - TILE_W / 2, y: p.y },
  };
}

export function drawWorld(ctx, run, time, originX, originY) {
  drawBanks(ctx, run, time, originX, originY);
  const cells = [...run.maze.cells].sort((a, b) => (a.x + a.y) - (b.x + b.y));

  // 1. The canal itself: every cell is bright water, edge to edge.
  for (const cell of cells) {
    const p = iso(cell.x, cell.y, originX, originY);
    drawWater(ctx, p.x, p.y, time, (cell.x + cell.y) % 3 === 0);
    if (run.explored.has(cell.y * run.maze.cols + cell.x)) {
      ctx.fillStyle = 'rgba(255,224,140,0.20)';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y - 13); ctx.lineTo(p.x + 26, p.y);
      ctx.lineTo(p.x, p.y + 13); ctx.lineTo(p.x - 26, p.y);
      ctx.closePath(); ctx.fill();
    }
  }

  // 2. Low cream walls standing on the edges between cells.
  //    North edge = N-E corner line, west edge = W-N corner line;
  //    south/east edges only on the outer boundary, so no wall doubles.
  for (const cell of cells) {
    const p = iso(cell.x, cell.y, originX, originY);
    const c = corners(p);
    const tint = (cell.x * 7 + cell.y * 3) % 12 - 6;
    if (cell.walls.n) drawWallSegment(ctx, c.n.x, c.n.y, c.e.x, c.e.y, 13, tint);
    if (cell.walls.w) drawWallSegment(ctx, c.w.x, c.w.y, c.n.x, c.n.y, 13, tint + 3);
    if (cell.y === run.maze.rows - 1 && cell.walls.s) {
      drawWallSegment(ctx, c.w.x, c.w.y, c.s.x, c.s.y, 13, tint + 5);
    }
    if (cell.x === run.maze.cols - 1 && cell.walls.e) {
      drawWallSegment(ctx, c.e.x, c.e.y, c.s.x, c.s.y, 13, tint + 7);
    }
    // corner posts where two walls meet, so junctions read as stonework
    if (cell.walls.n && cell.walls.w) drawWallPost(ctx, c.n.x, c.n.y, 15);
    if ((cell.x * 13 + cell.y * 7) % 13 === 0) drawReeds(ctx, p.x + 20, p.y + 6, cell.x + cell.y);
    if ((cell.x * 11 + cell.y * 5) % 19 === 0) drawShell(ctx, p.x - 16, p.y + 8);
  }

  // 3. Lock gates straddling the channel, sized to the canal width.
  for (const gate of run.gates) {
    const p = iso(gate.cell.x, gate.cell.y, originX, originY);
    const shake = gateShakeOffset(time, gate.open);
    ctx.save(); ctx.translate(p.x + shake, p.y - 2); ctx.scale(1.05, 1.05);
    drawGate(ctx, 0, 0, gate, time);
    ctx.restore();
    drawGateSplash(ctx, p.x, p.y + 9, time, gate.open ? 1.4 : 0.8);
    if (gate.open) drawGateDust(ctx, p.x, p.y - 20, time);
  }

  // 4. EXIT flag, then the golden route over the bright water.
  const goalP = iso(run.goal.x, run.goal.y, originX, originY);
  ctx.save(); ctx.translate(goalP.x, goalP.y - 4); ctx.scale(1.15, 1.15);
  drawExit(ctx, 0, 0, time);
  ctx.restore();
  drawGoldenRoute(ctx, run, time, originX, originY);

  // 5. The boat: shadow and wake ON the water, hull sitting in it,
  //    never floating over a wall. Drawn last so it is never buried.
  const boatP = iso(run.boat.px, run.boat.py, originX, originY);
  ctx.fillStyle = 'rgba(6,70,84,0.45)';
  ctx.beginPath(); ctx.ellipse(boatP.x, boatP.y + 13, 36, 9.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(245,255,252,0.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(boatP.x, boatP.y + 13, 40, 11, 0, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(boatP.x, boatP.y + 15, 48, 13.5, 0, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.save(); ctx.translate(boatP.x, boatP.y + 3); ctx.scale(1.05, 1.05);
  drawBoat(ctx, 0, 0, time);
  ctx.restore();
  drawForegroundBanks(ctx, time);
}
