// Mill wheel beside the lock, turning with the current.
export function drawMillWheel(ctx, x, y, time) {
  ctx.strokeStyle = '#6e4a26'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = time * 0.7 + i * Math.PI / 3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 22, y + Math.sin(a) * 22); ctx.stroke();
  }
}
