// Willow over the water, ink branches trailing.
export function drawWillow(ctx, x, y) {
  ctx.strokeStyle = '#2c4a3a'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 6, y - 34, x + 2, y - 58); ctx.stroke();
  ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(63,125,78,0.8)';
  for (let i = 0; i < 9; i++) {
    ctx.beginPath();
    ctx.moveTo(x + 2, y - 58);
    ctx.quadraticCurveTo(x - 34 + i * 9, y - 40, x - 38 + i * 10, y - 8);
    ctx.stroke();
  }
}
