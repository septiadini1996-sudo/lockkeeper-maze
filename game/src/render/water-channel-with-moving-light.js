// Water v3: WIDE BRIGHT turquoise canal, the clearest surface in frame.
// Every open cell is lit water from edge to edge; low cream walls only
// trim its borders, so the route through the maze reads at a glance.
import { TILE_W, TILE_H, diamond } from '../iso-projection-that-tilts-the-canal.js';

export function drawWater(ctx, cx, cy, time, deep) {
  // full-bleed diamond, slightly oversized so neighbouring cells merge
  // into one continuous canal with no dark seams between tiles
  const g = ctx.createLinearGradient(cx, cy - TILE_H / 2, cx, cy + TILE_H / 2);
  g.addColorStop(0, deep ? '#25b3c2' : '#3cc9cf');
  g.addColorStop(0.5, deep ? '#159eb4' : '#22b7c4');
  g.addColorStop(1, deep ? '#0e8aa6' : '#149db8');
  ctx.fillStyle = g;
  diamond(ctx, cx, cy, TILE_W + 5, TILE_H + 5);
  ctx.fill();

  ctx.save();
  diamond(ctx, cx, cy, TILE_W + 2, TILE_H + 2);
  ctx.clip();

  // pale heart of the channel: light pooling mid-stream
  const heart = ctx.createRadialGradient(cx, cy, 2, cx, cy, TILE_W / 2);
  heart.addColorStop(0, 'rgba(210,252,248,0.55)');
  heart.addColorStop(0.6, 'rgba(150,235,235,0.22)');
  heart.addColorStop(1, 'rgba(150,235,235,0)');
  ctx.fillStyle = heart;
  ctx.fillRect(cx - TILE_W / 2, cy - TILE_H / 2, TILE_W, TILE_H);

  // white ripple arcs drifting with time, deterministic per tile
  ctx.lineWidth = 1.7;
  for (let i = 0; i < 3; i++) {
    const phase = (time * 0.35 + (cx * 0.013 + cy * 0.021) + i * 0.33) % 1;
    const ry = cy - TILE_H / 2 + phase * TILE_H;
    const rw = 9 + phase * 22;
    ctx.strokeStyle = `rgba(240,255,252,${0.55 * (1 - phase)})`;
    ctx.beginPath();
    ctx.ellipse(
      cx + Math.sin(time + i * 2.1 + cx) * 5, ry, rw, rw * 0.32,
      0, 0.15 * Math.PI, 0.85 * Math.PI,
    );
    ctx.stroke();
  }

  // sun-glitter dashes on the bright surface
  ctx.fillStyle = 'rgba(255,248,205,0.9)';
  for (let i = 0; i < 4; i++) {
    const sx = cx - 16 + ((i * 11 + Math.floor(time * 2 + cx)) % 32);
    const sy = cy - 7 + i * 4.5;
    if (Math.sin(time * 3 + i * 1.7 + cy) > 0.1) ctx.fillRect(sx, sy, 6, 1.8);
  }
  ctx.restore();

  // foam rim where water meets stone, drawn inside the tile so the
  // canal edge stays crisp against the cream wall foot
  ctx.strokeStyle = 'rgba(245,255,252,0.75)';
  ctx.lineWidth = 2;
  diamond(ctx, cx, cy, TILE_W - 2, TILE_H - 2);
  ctx.stroke();
}
