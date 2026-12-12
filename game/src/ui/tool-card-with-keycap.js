// Tool card with a keyboard keycap, like the buttons a player presses.
export function toolCard(ctx, x, y, tool, key) {
  ctx.fillStyle = '#fff6df';
  ctx.beginPath(); ctx.roundRect(x, y, 68, 52, 8); ctx.fill();
  ctx.strokeStyle = '#0f5f63'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#3a2a18'; ctx.font = 'bold 12px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(tool.toUpperCase(), x + 34, y + 24);
  ctx.fillText(`[${key}]`, x + 34, y + 44);
  ctx.textAlign = 'left';
}
