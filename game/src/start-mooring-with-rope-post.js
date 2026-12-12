// Start mooring with rope post: where every run begins.
export function drawMooring(ctx, x, y) {
  ctx.fillStyle = '#6e4a26'; ctx.fillRect(x - 4, y - 22, 8, 26);
  ctx.strokeStyle = '#a9743a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y - 18, 8, 0, Math.PI * 2); ctx.stroke();
}
