// Fireflies over the reeds in the purple night.
export function fireflies(ctx, w, time) {
  ctx.fillStyle = 'rgba(255,214,120,0.9)';
  for (let i = 0; i < 24; i++) {
    const x = (i * 151 + Math.sin(time + i) * 20 + w) % w;
    const y = 200 + ((i * 67) % 260) + Math.cos(time * 1.4 + i) * 8;
    ctx.beginPath(); ctx.arc(x, y, 2.4, 0, Math.PI * 2); ctx.fill();
  }
}
