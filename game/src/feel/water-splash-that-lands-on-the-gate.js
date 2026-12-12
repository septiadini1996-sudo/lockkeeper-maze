// Water splash that lands on the gate: droplets arc and settle.
export function drawGateSplash(ctx, cx, cy, time, strength = 1) {
  for (let i = 0; i < 14; i++) {
    const phase = (time * 1.4 + i * 0.37) % 1;
    const spread = (i - 7) * 3.2 * strength;
    const x = cx + spread;
    const y = cy - Math.sin(phase * Math.PI) * (16 + (i % 4) * 5);
    ctx.fillStyle = `rgba(190,235,230,${0.75 * (1 - phase)})`;
    ctx.beginPath();
    ctx.arc(x, y, 1.6 + (i % 3) * 0.7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(220,245,240,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 4, 26 * strength, 7, 0, 0, Math.PI * 2);
  ctx.stroke();
}
