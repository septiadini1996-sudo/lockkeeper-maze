// Inked silhouette village on the far bank, windows lit gold.
export function drawVillage(ctx, w) {
  ctx.fillStyle = 'rgba(18,24,52,0.92)';
  ctx.beginPath();
  ctx.moveTo(0, 168);
  for (let x = 0; x <= w; x += 64) {
    const roof = 118 + ((x * 7) % 44);
    ctx.lineTo(x, roof); ctx.lineTo(x + 32, roof - 22); ctx.lineTo(x + 64, roof);
  }
  ctx.lineTo(w, 190); ctx.lineTo(0, 190); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd678';
  for (let i = 0; i < 46; i++) {
    const x = (i * 83 + 30) % w;
    const y = 132 + ((i * 37) % 44);
    ctx.fillRect(x, y, 6, 8);
  }
}
