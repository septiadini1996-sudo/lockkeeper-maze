// Next-lock button with its keycap, teal on cream.
export function nextLockButton(ctx, x, y) {
  ctx.fillStyle = '#0f5f63';
  ctx.beginPath(); ctx.roundRect(x, y, 220, 46, 10); ctx.fill();
  ctx.fillStyle = '#fff6df'; ctx.font = 'bold 19px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('NEXT LOCK  [N]', x + 110, y + 30);
  ctx.textAlign = 'left';
}
