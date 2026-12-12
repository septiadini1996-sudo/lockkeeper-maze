// One raised wall block: cream stone top, shaded sides, inked edge.
import { PALETTE, shade } from '../palette-cream-stone-teal-water.js';
import { TILE_W, TILE_H, WALL_H, diamond } from '../iso-projection-that-tilts-the-canal.js';
export function drawWallBlock(ctx, cx, cy, height = WALL_H, tint = 0) {
  ctx.fillStyle = shade(PALETTE.wallLeft, tint);
  ctx.beginPath();
  ctx.moveTo(cx - TILE_W / 2, cy - height);
  ctx.lineTo(cx, cy + TILE_H / 2 - height);
  ctx.lineTo(cx, cy + TILE_H / 2);
  ctx.lineTo(cx - TILE_W / 2, cy);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = shade(PALETTE.wallRight, tint);
  ctx.beginPath();
  ctx.moveTo(cx + TILE_W / 2, cy - height);
  ctx.lineTo(cx, cy + TILE_H / 2 - height);
  ctx.lineTo(cx, cy + TILE_H / 2);
  ctx.lineTo(cx + TILE_W / 2, cy);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = shade(PALETTE.wallTop, tint);
  diamond(ctx, cx, cy - height, TILE_W, TILE_H);
  ctx.fill();
  ctx.strokeStyle = 'rgba(58,42,24,0.35)';
  ctx.lineWidth = 1;
  ctx.stroke();
  // Stone course line across the lit face.
  ctx.strokeStyle = 'rgba(58,42,24,0.18)';
  ctx.beginPath();
  ctx.moveTo(cx - TILE_W / 2, cy - height / 2);
  ctx.lineTo(cx, cy + TILE_H / 2 - height / 2);
  ctx.lineTo(cx + TILE_W / 2, cy - height / 2);
  ctx.stroke();
}
