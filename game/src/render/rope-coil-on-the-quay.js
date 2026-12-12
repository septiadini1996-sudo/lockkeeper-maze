// Rope coil on the quay beside a mooring post.
export function drawRopeCoil(ctx, x, y) {
  ctx.strokeStyle = '#a9743a'; ctx.lineWidth = 3;
  for (let r = 12; r > 3; r -= 4) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); }
}
