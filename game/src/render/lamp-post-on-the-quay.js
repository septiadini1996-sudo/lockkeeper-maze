// Lamp post on the quay, gold pool on cream stone.
export function drawLamp(ctx, x, y) {
  ctx.strokeStyle = '#26303a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 52); ctx.stroke();
  const glow = ctx.createRadialGradient(x, y - 58, 2, x, y - 58, 34);
  glow.addColorStop(0, 'rgba(255,214,120,0.9)');
  glow.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(x, y - 58, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffd678'; ctx.fillRect(x - 5, y - 64, 10, 12);
}
