// Water channel tile: teal diamond with a moving light ripple.
import { PALETTE } from '../palette-cream-stone-teal-water.js';
import { TILE_W, TILE_H, diamond } from '../iso-projection-that-tilts-the-canal.js';
export function drawWater(ctx, cx, cy, time, deep) {
  ctx.fillStyle = deep ? PALETTE.waterDeep : PALETTE.water;
  diamond(ctx, cx, cy, TILE_W, TILE_H);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,246,223,0.25)';
  ctx.lineWidth = 1.4;
  const phase = (time * 0.6 + (cx + cy) * 0.01) % 1;
  ctx.beginPath();
  ctx.moveTo(cx - 14 + phase * 10, cy - 2);
  ctx.quadraticCurveTo(cx, cy - 6, cx + 14 - phase * 6, cy - 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(57,167,165,0.5)';
  diamond(ctx, cx, cy - 3, TILE_W * 0.55, TILE_H * 0.55);
  ctx.fill();
}
