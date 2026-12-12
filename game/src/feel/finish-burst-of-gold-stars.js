// Finish burst: gold stars over the exit plinth.
export function starBurst(ctx, x, y, amount) {
  ctx.fillStyle = `rgba(217,164,65,${amount})`;
  for (let i = 0; i < 18; i++) {
    const a = i / 18 * Math.PI * 2;
    const r = (1 - amount) * 70 + 10;
    ctx.beginPath(); ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.6, 4, 0, Math.PI * 2); ctx.fill();
  }
}
