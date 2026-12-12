// Buoy marking deep water, bobbing on the channel.
export function drawBuoy(ctx, x, y, time) {
  const bob = Math.sin(time * 2.4 + x) * 2;
  ctx.fillStyle = '#c0392b';
  ctx.beginPath(); ctx.arc(x, y + bob, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff6df'; ctx.fillRect(x - 8, y - 2 + bob, 16, 4);
}
