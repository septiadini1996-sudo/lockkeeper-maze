// Signpost at the junction: arrows priced in steps.
export function drawSignpost(ctx, x, y, label) {
  ctx.fillStyle = '#6e4a26'; ctx.fillRect(x - 2, y - 30, 4, 34);
  ctx.fillStyle = '#fff6df'; ctx.fillRect(x, y - 32, 64, 16);
  ctx.fillStyle = '#3a2a18'; ctx.font = 'bold 11px Georgia, serif';
  ctx.fillText(label, x + 6, y - 20);
}
