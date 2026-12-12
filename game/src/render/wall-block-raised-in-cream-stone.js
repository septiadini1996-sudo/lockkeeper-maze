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
  const wash = ctx.createLinearGradient(cx - TILE_W / 2, cy - height, cx + TILE_W / 2, cy);
  wash.addColorStop(0, shade(PALETTE.wallTop, tint + 10));
  wash.addColorStop(0.55, shade(PALETTE.wallTop, tint));
  wash.addColorStop(1, shade(PALETTE.wallTop, tint - 14));
  ctx.fillStyle = wash;
  diamond(ctx, cx, cy - height, TILE_W, TILE_H);
  ctx.fill();
  // Ink speckles: deterministic stone grain, no two blocks alike.
  for (let i = 0; i < 7; i++) {
    const seed = Math.abs(Math.sin((cx + i * 17) * 12.9898 + (cy - i * 7) * 78.233)) ;
    const sx = cx + (seed - 0.5) * TILE_W * 0.72;
    const sy = cy - height + (seed * 37 % 1 - 0.5) * TILE_H * 0.6;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(120,90,50,0.28)' : 'rgba(58,42,24,0.2)';
    ctx.beginPath();
    ctx.ellipse(sx, sy, 1.6 + seed * 2.2, 0.9 + seed, seed, 0, Math.PI * 2);
    ctx.fill();
  }
  // Warm light pooling on the lit edge.
  ctx.strokeStyle = 'rgba(255,214,140,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - TILE_W / 2, cy - height);
  ctx.lineTo(cx, cy - TILE_H / 2 - height);
  ctx.lineTo(cx + TILE_W / 2, cy - height);
  ctx.stroke();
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
