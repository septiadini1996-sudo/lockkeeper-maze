// Storybook title: gold serif with ink shadow, readable small.
export function storybookTitle(ctx, text, x, y, size = 54) {
  ctx.font = `bold ${size}px Georgia, serif`;
  ctx.fillStyle = 'rgba(20,16,40,0.75)';
  ctx.fillText(text, x + 3, y + 4);
  ctx.fillStyle = '#e9c46a';
  ctx.fillText(text, x, y);
}
