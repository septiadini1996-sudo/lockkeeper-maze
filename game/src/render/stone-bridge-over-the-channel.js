// Stone bridge over the channel in Stonebridge reach.
export function drawBridge(ctx, x, y) {
  ctx.fillStyle = '#cbb98f';
  ctx.beginPath(); ctx.roundRect(x - 34, y - 18, 68, 16, 7); ctx.fill();
  ctx.strokeStyle = '#3a2a18'; ctx.lineWidth = 2; ctx.stroke();
}
