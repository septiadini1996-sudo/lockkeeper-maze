// Rough ink edge on cream paper: panels never ruler-straight.
export function roughRect(ctx, x, y, w, h, seed = 1) {
  ctx.beginPath();
  const jitter = (i) => ((seed * (i + 3) * 37) % 5) - 2;
  ctx.moveTo(x + jitter(1), y + jitter(2));
  ctx.lineTo(x + w + jitter(3), y + jitter(4));
  ctx.lineTo(x + w + jitter(5), y + h + jitter(6));
  ctx.lineTo(x + jitter(7), y + h + jitter(8));
  ctx.closePath();
}
