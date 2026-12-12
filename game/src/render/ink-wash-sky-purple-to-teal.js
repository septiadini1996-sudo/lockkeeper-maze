// Sky v2: layered ink wash, big moon with halo, drifting cloud bands, stars.
export function inkWashSky(ctx, w, h, time) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#1b1440');
  g.addColorStop(0.34, '#2c2158');
  g.addColorStop(0.58, '#173f52');
  g.addColorStop(1, '#0d3038');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // ink wash blotches, uneven like wet paper
  for (let i = 0; i < 14; i++) {
    const bx = ((i * 173) % w) + Math.sin(time * 0.1 + i) * 6;
    const by = (i * 61) % Math.floor(h * 0.55);
    const br = 60 + (i % 5) * 34;
    const rg = ctx.createRadialGradient(bx, by, 4, bx, by, br);
    rg.addColorStop(0, i % 2 ? 'rgba(88,64,150,0.20)' : 'rgba(20,90,100,0.22)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
  }
  // stars
  ctx.fillStyle = 'rgba(255,246,220,0.9)';
  for (let i = 0; i < 90; i++) {
    const sx = (i * 197 + 31) % w;
    const sy = (i * 89 + 13) % Math.floor(h * 0.5);
    const tw = 0.5 + 0.5 * Math.sin(time * 2 + i * 1.3);
    ctx.globalAlpha = 0.35 + tw * 0.6;
    ctx.fillRect(sx, sy, i % 7 === 0 ? 2.4 : 1.4, i % 7 === 0 ? 2.4 : 1.4);
  }
  ctx.globalAlpha = 1;
  // moon with halo and ink edge
  const mx = w - 150, my = 92;
  const halo = ctx.createRadialGradient(mx, my, 10, mx, my, 110);
  halo.addColorStop(0, 'rgba(255,238,190,0.5)');
  halo.addColorStop(1, 'rgba(255,238,190,0)');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(mx, my, 110, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f7e8c3';
  ctx.beginPath(); ctx.arc(mx, my, 46, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(214,188,140,0.55)';
  ctx.beginPath(); ctx.arc(mx - 14, my - 8, 9, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(mx + 16, my + 14, 6.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(mx + 6, my - 22, 5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(58,42,24,0.45)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(mx, my, 46, 0, Math.PI * 2); ctx.stroke();
  // cloud bands crossing the moon
  ctx.fillStyle = 'rgba(30,24,66,0.55)';
  for (let i = 0; i < 4; i++) {
    const cy = 40 + i * 52;
    const cx = ((time * (4 + i * 2) + i * 300) % (w + 320)) - 160;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 130, 13, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 70, cy + 6, 90, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}
