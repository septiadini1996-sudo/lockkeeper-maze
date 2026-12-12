// Keeper cottage with a lit window on the far bank.
export function drawCottage(ctx, x, y) {
  ctx.fillStyle = '#fff6df'; ctx.fillRect(x - 20, y - 18, 40, 30);
  ctx.fillStyle = '#8a4a32';
  ctx.beginPath(); ctx.moveTo(x - 26, y - 18); ctx.lineTo(x, y - 38); ctx.lineTo(x + 26, y - 18); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd678'; ctx.fillRect(x - 6, y - 8, 12, 12);
}
