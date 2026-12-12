// Ink-wash sky: purple night bleeding into deep teal, rough edges.
export function inkWashSky(ctx, w, h, time) {
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#2a2148');
  grad.addColorStop(0.45, '#173d52');
  grad.addColorStop(0.75, '#0f4a4e');
  grad.addColorStop(1, '#123a3a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  // Uneven ink pools: overlapping translucent washes.
  for (let i = 0; i < 26; i++) {
    const x = (i * 173 + 60) % w;
    const y = (i * 97 + 30) % Math.floor(h * 0.6);
    ctx.fillStyle = i % 2 ? 'rgba(90,60,150,0.16)' : 'rgba(30,130,135,0.16)';
    ctx.beginPath();
    ctx.ellipse(x, y, 90 + (i % 5) * 26, 26 + (i % 3) * 12, (i % 7) * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Big storybook moon with inked rim.
  ctx.fillStyle = '#f7e8c3';
  ctx.beginPath(); ctx.arc(862, 84, 52, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(58,42,24,0.55)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = 'rgba(210,180,130,0.5)';
  ctx.beginPath(); ctx.arc(844, 70, 10, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(880, 98, 7, 0, Math.PI * 2); ctx.fill();
  // Stars as ink dots.
  ctx.fillStyle = 'rgba(255,246,223,0.85)';
  for (let i = 0; i < 70; i++) {
    const x = (i * 137 + 23) % w;
    const y = (i * 61 + 11) % 210;
    ctx.fillRect(x, y, i % 9 === 0 ? 3 : 2, i % 9 === 0 ? 3 : 2);
  }
  void time;
}
