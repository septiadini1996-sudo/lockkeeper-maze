// Duck family crossing ahead: small, alive, in the way.
export function drawDucks(ctx, x, y, time) {
  for (let i = 0; i < 4; i++) {
    const dx = x + i * 18 + Math.sin(time * 2 + i) * 2;
    ctx.fillStyle = i === 0 ? '#f3e3bd' : '#ffd678';
    ctx.beginPath(); ctx.ellipse(dx, y + i * 3, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e08a2e';
    ctx.beginPath(); ctx.moveTo(dx + 8, y + i * 3 - 2); ctx.lineTo(dx + 14, y + i * 3); ctx.lineTo(dx + 8, y + i * 3 + 2); ctx.fill();
  }
}
