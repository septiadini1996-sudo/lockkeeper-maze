// Water v2: deep ink-teal channel, moving ripples, moonlight sparkle, foam edge.
import { TILE_W, TILE_H, diamond } from '../iso-projection-that-tilts-the-canal.js';
import { PALETTE } from '../palette-cream-stone-teal-water.js';

export function drawWater(ctx, cx, cy, time, deep) {
  const g = ctx.createLinearGradient(cx, cy - TILE_H / 2, cx, cy + TILE_H / 2);
  g.addColorStop(0, deep ? '#06303e' : '#0a4a5c');
  g.addColorStop(0.55, deep ? '#083c4a' : '#0d5c6b');
  g.addColorStop(1, deep ? '#04242f' : '#0f6b74');
  ctx.fillStyle = g;
  diamond(ctx, cx, cy, TILE_W + 2, TILE_H + 2);
  ctx.fill();
  ctx.save();
  diamond(ctx, cx, cy, TILE_W, TILE_H);
  ctx.clip();
  // ripples that drift with time, deterministic per tile
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 3; i++) {
    const phase = (time * 0.35 + (cx * 0.013 + cy * 0.021) + i * 0.33) % 1;
    const ry = cy - TILE_H / 2 + phase * TILE_H;
    const rw = 8 + phase * 20;
    ctx.strokeStyle = `rgba(190,240,235,${0.34 * (1 - phase)})`;
    ctx.beginPath();
    ctx.ellipse(cx + Math.sin(time + i * 2.1 + cx) * 5, ry, rw, rw * 0.32, 0, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
  // moonlight sparkle path
  ctx.fillStyle = 'rgba(255,236,180,0.8)';
  for (let i = 0; i < 4; i++) {
    const sx = cx - 14 + ((i * 11 + Math.floor(time * 2 + cx)) % 28);
    const sy = cy - 6 + i * 4;
    if (Math.sin(time * 3 + i * 1.7 + cy) > 0.25) ctx.fillRect(sx, sy, 5, 1.6);
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(190,245,240,0.55)';
  ctx.lineWidth = 1.6;
  diamond(ctx, cx, cy, TILE_W - 3, TILE_H - 3);
  ctx.stroke();
  void PALETTE;
}
