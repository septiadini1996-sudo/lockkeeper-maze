// Isometric projection v2: bigger tiles so the maze fills the frame, not the paper.
export const TILE_W = 58, TILE_H = 29, WALL_H = 38;
export function iso(x, y, originX, originY) {
  return {
    x: originX + (x - y) * TILE_W / 2,
    y: originY + (x + y) * TILE_H / 2,
  };
}
export function diamond(ctx, cx, cy, w, h) {
  ctx.beginPath();
  ctx.moveTo(cx, cy - h / 2);
  ctx.lineTo(cx + w / 2, cy);
  ctx.lineTo(cx, cy + h / 2);
  ctx.lineTo(cx - w / 2, cy);
  ctx.closePath();
}
