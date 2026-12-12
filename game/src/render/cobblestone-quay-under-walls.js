// Cobblestone quay under the walls: grey ink stones, cream grout.
export function drawQuay(ctx, x, y, w) {
  ctx.fillStyle = 'rgba(70,76,92,0.9)';
  ctx.fillRect(x, y, w, 26);
  ctx.strokeStyle = 'rgba(255,246,223,0.35)'; ctx.lineWidth = 2;
  for (let i = 0; i < w; i += 34) {
    ctx.beginPath(); ctx.arc(x + i + 17, y + 13, 15, 0, Math.PI); ctx.stroke();
  }
}
