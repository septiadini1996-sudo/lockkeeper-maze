// Village v2: full ink silhouette bank, lit windows, chimneys, willows, lamps.
export function drawVillage(ctx, w) {
  const base = 190;
  ctx.fillStyle = '#141c3d';
  ctx.beginPath();
  ctx.moveTo(0, base);
  for (let x = 0; x <= w; x += 64) ctx.lineTo(x, base - 26 - ((x * 7) % 37));
  ctx.lineTo(w, base);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 17; i++) {
    const hx = 12 + i * 62 + ((i * 29) % 17);
    const hw = 34 + (i % 4) * 7;
    const hh = 38 + ((i * 13) % 34);
    const hy = base - hh;
    ctx.fillStyle = i % 3 ? '#1a2450' : '#101736';
    ctx.fillRect(hx, hy, hw, hh);
    ctx.fillStyle = '#0c1230';
    ctx.beginPath();
    ctx.moveTo(hx - 4, hy); ctx.lineTo(hx + hw / 2, hy - 15 - (i % 3) * 4);
    ctx.lineTo(hx + hw + 4, hy); ctx.closePath(); ctx.fill();
    if (i % 3 === 0) ctx.fillRect(hx + hw - 9, hy - 22, 6, 14);
    ctx.fillStyle = '#ffd873';
    for (let k = 0; k < 3; k++) {
      if ((i + k) % 4 !== 0) ctx.fillRect(hx + 6 + k * 11, hy + 9 + (k % 2) * 12, 5, 7);
    }
  }
  // willows drooping over the bank
  ctx.strokeStyle = 'rgba(24,70,66,0.9)'; ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    const tx = 70 + i * 148;
    ctx.beginPath(); ctx.moveTo(tx, base); ctx.quadraticCurveTo(tx + 4, base - 34, tx + 12, base - 48); ctx.stroke();
    ctx.lineWidth = 1.3;
    for (let k = 0; k < 6; k++) {
      ctx.beginPath();
      ctx.moveTo(tx + 12, base - 48);
      ctx.quadraticCurveTo(tx - 14 + k * 9, base - 30, tx - 18 + k * 10, base - 6 - (k % 3) * 5);
      ctx.stroke();
    }
    ctx.lineWidth = 2;
  }
  // quay lamps with halos along the waterline
  for (let i = 0; i < 9; i++) {
    const lx = 46 + i * 118, ly = base + 4;
    const glow = ctx.createRadialGradient(lx, ly - 16, 1, lx, ly - 16, 22);
    glow.addColorStop(0, 'rgba(255,205,110,0.8)');
    glow.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(lx, ly - 16, 22, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#0c1230'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(lx, ly + 8); ctx.lineTo(lx, ly - 13); ctx.stroke();
    ctx.fillStyle = '#ffd873';
    ctx.beginPath(); ctx.arc(lx, ly - 16, 3.2, 0, Math.PI * 2); ctx.fill();
  }
}
