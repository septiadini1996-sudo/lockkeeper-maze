// Gate shake with timber weight: the frame trembles as water moves.
export function gateShakeOffset(time, open) {
  if (!open) return 0;
  const settle = Math.max(0, 1 - (time % 2.4) / 2.4);
  return Math.sin(time * 34) * 1.8 * settle;
}
export function drawGateDust(ctx, cx, cy, time) {
  for (let i = 0; i < 8; i++) {
    const drift = ((time * 9 + i * 13) % 30) - 15;
    ctx.fillStyle = 'rgba(240,220,180,0.35)';
    ctx.beginPath();
    ctx.arc(cx + drift, cy - 6 - (i % 3) * 7, 1.4, 0, Math.PI * 2);
    ctx.fill();
  }
}
