// Moon reflection on water: broken gold path under the moon.
export function moonPath(ctx, x, y, time) {
  ctx.fillStyle = 'rgba(247,232,195,0.5)';
  for (let i = 0; i < 8; i++) {
    ctx.fillRect(x - 18 + Math.sin(time * 2 + i) * 8, y + i * 12, 36 - i * 2, 4);
  }
}
