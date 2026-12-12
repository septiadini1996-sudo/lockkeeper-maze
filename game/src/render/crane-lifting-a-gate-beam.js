// Crane lifting a gate beam over the lock chamber.
export function drawCrane(ctx, x, y) {
  ctx.strokeStyle = '#37424a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 52); ctx.lineTo(x + 44, y - 44); ctx.stroke();
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x + 40, y - 44); ctx.lineTo(x + 40, y - 22); ctx.stroke();
  ctx.fillStyle = '#6e4a26'; ctx.fillRect(x + 24, y - 22, 34, 8);
}
