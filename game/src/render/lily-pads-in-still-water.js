// Lily pads in still water near the bank.
export function drawLily(ctx, x, y) {
  ctx.fillStyle = '#3f8d5a';
  ctx.beginPath(); ctx.ellipse(x, y, 12, 6, 0.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2b8c6';
  ctx.beginPath(); ctx.arc(x + 3, y - 3, 4, 0, Math.PI * 2); ctx.fill();
}
