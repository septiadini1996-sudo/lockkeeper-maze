// Finish line under the flag: gold stripe across the exit cell.
export function drawFinishLine(ctx, x, y) {
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(x - 24, y + 6, 48, 6);
}
