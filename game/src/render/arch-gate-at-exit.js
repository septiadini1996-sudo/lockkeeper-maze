// Arch gate at the exit, crowned stone over the flag.
export function drawArch(ctx, x, y) {
  ctx.fillStyle = '#e2c491';
  ctx.fillRect(x - 34, y - 64, 14, 64);
  ctx.fillRect(x + 20, y - 64, 14, 64);
  ctx.beginPath(); ctx.arc(x, y - 64, 34, Math.PI, 0); ctx.lineTo(x + 34, y - 50); ctx.lineTo(x - 34, y - 50); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(58,42,24,0.5)'; ctx.lineWidth = 2; ctx.stroke();
}
