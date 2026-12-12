// Wall block v2: ink-textured stone, brick courses, moss, roof ridge, corner lamp.
import { TILE_W, TILE_H } from '../iso-projection-that-tilts-the-canal.js';
import { PALETTE, shade } from '../palette-cream-stone-teal-water.js';

function hash(n) { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); }

export function drawWallBlock(ctx, cx, cy, height = 40, tint = 0) {
  const w = TILE_W, h = TILE_H, seed = tint * 31 + cx * 0.7 + cy * 1.3;
  const top = cy - height;
  // left and right stone faces with a warm-to-cool ink wash
  const lg = ctx.createLinearGradient(cx - w / 2, top, cx, cy);
  lg.addColorStop(0, shade(PALETTE.wallLeft, tint * 3));
  lg.addColorStop(1, shade(PALETTE.wallLeft, -34 + tint * 2));
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.moveTo(cx - w / 2, top); ctx.lineTo(cx, top + h / 2);
  ctx.lineTo(cx, cy + h / 2); ctx.lineTo(cx - w / 2, cy);
  ctx.closePath(); ctx.fill();
  const rg = ctx.createLinearGradient(cx, top, cx + w / 2, cy);
  rg.addColorStop(0, shade(PALETTE.wallRight, tint * 3));
  rg.addColorStop(1, shade(PALETTE.wallRight, -42 + tint * 2));
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(cx + w / 2, top); ctx.lineTo(cx, top + h / 2);
  ctx.lineTo(cx, cy + h / 2); ctx.lineTo(cx + w / 2, cy);
  ctx.closePath(); ctx.fill();
  // brick courses on both faces
  ctx.strokeStyle = 'rgba(90,62,32,0.35)'; ctx.lineWidth = 1;
  for (let i = 1; i <= 3; i++) {
    const yy = top + (height * i) / 4;
    ctx.beginPath(); ctx.moveTo(cx - w / 2, yy); ctx.lineTo(cx, yy + h / 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + w / 2, yy); ctx.lineTo(cx, yy + h / 2); ctx.stroke();
  }
  for (let i = 0; i < 5; i++) {
    const fx = cx - w / 2 + hash(seed + i) * w / 2;
    const fy = top + 4 + hash(seed + i + 9) * (height - 8);
    ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, fy + 6); ctx.stroke();
    const gx = cx + hash(seed + i + 20) * w / 2;
    const gy = top + 4 + hash(seed + i + 29) * (height - 8);
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + 6); ctx.stroke();
  }
  // ink speckles and a crack
  ctx.fillStyle = 'rgba(74,50,26,0.5)';
  for (let i = 0; i < 9; i++) {
    const sx = cx - w / 2 + hash(seed + i + 40) * w;
    const sy = top + hash(seed + i + 50) * height;
    ctx.fillRect(sx, sy, 1.6, 1.6);
  }
  ctx.strokeStyle = 'rgba(58,42,24,0.55)';
  ctx.beginPath();
  let px = cx - 8 + hash(seed + 60) * 16, py = top + 6;
  ctx.moveTo(px, py);
  for (let i = 0; i < 3; i++) { px += (hash(seed + 61 + i) - 0.5) * 7; py += height / 4; ctx.lineTo(px, py); }
  ctx.stroke();
  // moss creeping up the waterline
  ctx.fillStyle = 'rgba(46,110,74,0.75)';
  for (let i = 0; i < 6; i++) {
    const mx = cx - w / 2 + 3 + hash(seed + i + 70) * (w - 6);
    const my = cy + h / 2 - 3 - hash(seed + i + 80) * 7;
    ctx.beginPath(); ctx.ellipse(mx, my, 4.5, 2.2, 0, 0, Math.PI * 2); ctx.fill();
  }
  // top face: pale stone with ink wash pooling at the edges
  const tg = ctx.createRadialGradient(cx, top, 4, cx, top, w / 2);
  tg.addColorStop(0, shade(PALETTE.wallTop, 14 + tint * 2));
  tg.addColorStop(1, shade(PALETTE.wallTop, -26 + tint * 2));
  ctx.fillStyle = tg;
  ctx.beginPath();
  ctx.moveTo(cx, top - h / 2); ctx.lineTo(cx + w / 2, top);
  ctx.lineTo(cx, top + h / 2); ctx.lineTo(cx - w / 2, top);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(58,42,24,0.6)'; ctx.lineWidth = 1.2; ctx.stroke();
  // lit windows on both faces: the house reads at contact-sheet size
  const kind = Math.abs(Math.round(tint)) % 4;
  const win = (wx, wy, lit) => {
    ctx.fillStyle = lit ? '#ffd873' : '#5a4632';
    ctx.fillRect(wx - 4, wy - 6, 8, 11);
    ctx.strokeStyle = 'rgba(40,24,16,0.85)'; ctx.lineWidth = 1.4;
    ctx.strokeRect(wx - 4, wy - 6, 8, 11);
    ctx.beginPath(); ctx.moveTo(wx, wy - 6); ctx.lineTo(wx, wy + 5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(wx - 4, wy); ctx.lineTo(wx + 4, wy); ctx.stroke();
  };
  win(cx - w / 4, top + height * 0.42, kind !== 1);
  win(cx + w / 4, top + height * 0.42, kind !== 3);
  if (kind === 0 || kind === 2) win(cx - w / 4, top + height * 0.78, kind === 0);
  // arched door on the right face of some houses
  if (kind === 1 || kind === 3) {
    ctx.fillStyle = '#4a3220';
    ctx.beginPath();
    ctx.moveTo(cx + w / 4 - 5, cy + h / 2 - 2);
    ctx.lineTo(cx + w / 4 - 5, cy + h / 2 - 16);
    ctx.quadraticCurveTo(cx + w / 4, cy + h / 2 - 23, cx + w / 4 + 5, cy + h / 2 - 16);
    ctx.lineTo(cx + w / 4 + 5, cy + h / 2 - 2);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e8b34b';
    ctx.beginPath(); ctx.arc(cx + w / 4 + 2.6, cy + h / 2 - 9, 1.5, 0, Math.PI * 2); ctx.fill();
  }
  // pitched roof on every block, two ink tones, ridge cap, eaves shadow
  const roofTone = ['#7a4a3a', '#6b4234', '#83503c', '#74463a'][kind];
  ctx.fillStyle = shade(roofTone, -18);
  ctx.beginPath();
  ctx.moveTo(cx - w / 2 - 2, top + 2); ctx.lineTo(cx, top - h / 2 - 11);
  ctx.lineTo(cx, top + h / 2 + 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = roofTone;
  ctx.beginPath();
  ctx.moveTo(cx + w / 2 + 2, top + 2); ctx.lineTo(cx, top - h / 2 - 11);
  ctx.lineTo(cx, top + h / 2 + 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(40,24,16,0.8)'; ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx - w / 2 - 2, top + 2); ctx.lineTo(cx, top - h / 2 - 11);
  ctx.lineTo(cx + w / 2 + 2, top + 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,220,170,0.5)'; ctx.lineWidth = 1;
  for (let i = 1; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(cx - w / 2 + i * 7, top + 2 - i * 3.4);
    ctx.lineTo(cx, top + h / 2 + 2 - i * 6.8);
    ctx.lineTo(cx + w / 2 - i * 7, top + 2 - i * 3.4);
    ctx.stroke();
  }
  // chimney with a smoke curl on some roofs, moss on others
  if (kind === 0 || kind === 3) {
    ctx.fillStyle = '#8d8578';
    ctx.fillRect(cx + 9, top - h / 2 - 16, 7, 13);
    ctx.fillStyle = '#a79c8a';
    ctx.fillRect(cx + 8, top - h / 2 - 18, 9, 3.4);
    ctx.strokeStyle = 'rgba(240,238,230,0.65)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx + 12.5, top - h / 2 - 20);
    ctx.quadraticCurveTo(cx + 17, top - h / 2 - 27, cx + 13, top - h / 2 - 33);
    ctx.stroke();
  } else if (kind === 1) {
    ctx.fillStyle = 'rgba(52,122,80,0.8)';
    for (let i = 0; i < 5; i++) {
      const mx = cx - 16 + hash(seed + i + 90) * 32;
      const my = top - 5 + hash(seed + i + 99) * 10;
      ctx.beginPath(); ctx.ellipse(mx, my, 6, 2.6, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (kind === 2) {
    const lx = cx + w / 2 - 5, ly = top - 12;
    const glow = ctx.createRadialGradient(lx, ly, 1, lx, ly, 17);
    glow.addColorStop(0, 'rgba(255,205,110,0.95)');
    glow.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(lx, ly, 17, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#3a2a18'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(lx, top); ctx.lineTo(lx, ly + 3); ctx.stroke();
    ctx.fillStyle = '#ffd873';
    ctx.beginPath(); ctx.arc(lx, ly, 3.4, 0, Math.PI * 2); ctx.fill();
  }
}
