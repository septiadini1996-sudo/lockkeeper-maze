// Barrel stack by the gate, cargo waiting for the next boat.
export function drawBarrels(ctx, x, y) {
  for (const [dx, dy] of [[0, 0], [18, 2], [9, -14]]) {
    ctx.fillStyle = '#8a5a2b';
    ctx.beginPath(); ctx.roundRect(x + dx - 9, y + dy - 12, 18, 24, 5); ctx.fill();
    ctx.strokeStyle = '#3a2a18'; ctx.lineWidth = 2; ctx.stroke();
  }
}
