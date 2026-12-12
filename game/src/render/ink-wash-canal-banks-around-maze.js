// Banks v2: moonlit water plane, cobbled quay, reflections, reeds, side houses.
import { iso } from '../iso-projection-that-tilts-the-canal.js';

export function drawBanks(ctx, run, time, originX, originY) {
  const W = 1024, H = 640;
  // water plane filling everything below the village bank
  const g = ctx.createLinearGradient(0, 186, 0, H);
  g.addColorStop(0, '#14424f');
  g.addColorStop(0.45, '#0f4a56');
  g.addColorStop(1, '#082a38');
  ctx.fillStyle = g;
  ctx.fillRect(0, 186, W, H - 186);
  // long ripple strokes on the open water
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 46; i++) {
    const rx = (i * 149 + Math.floor(time * 9 + i * 37)) % W;
    const ry = 196 + ((i * 53) % 380);
    const len = 16 + (i % 5) * 9;
    ctx.strokeStyle = `rgba(160,225,220,${0.10 + (i % 4) * 0.05})`;
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + len, ry); ctx.stroke();
  }
  // moon path glittering down the right side
  ctx.fillStyle = 'rgba(255,236,180,0.75)';
  for (let i = 0; i < 26; i++) {
    const my = 190 + i * 16;
    const mx = 852 + Math.sin(time * 1.6 + i * 1.9) * 26 - i * 1.2;
    if (Math.sin(time * 2.6 + i * 2.3) > -0.2) ctx.fillRect(mx, my, 10 + (i % 4) * 5, 2.2);
  }
  // cobbled quay platform under the maze, wider than the grid
  const cols = run.maze.cols, rows = run.maze.rows;
  const c = [
    iso(-1.6, -1.6, originX, originY), iso(cols + 0.6, -1.6, originX, originY),
    iso(cols + 0.6, rows + 0.6, originX, originY), iso(-1.6, rows + 0.6, originX, originY),
  ];
  ctx.fillStyle = 'rgba(4,20,28,0.55)';
  ctx.beginPath();
  c.forEach((p, i) => i ? ctx.lineTo(p.x, p.y + 26) : ctx.moveTo(p.x, p.y + 26));
  ctx.closePath(); ctx.fill();
  const qg = ctx.createLinearGradient(0, c[0].y, 0, c[2].y + 30);
  qg.addColorStop(0, '#c9b183');
  qg.addColorStop(0.5, '#b39a6d');
  qg.addColorStop(1, '#8a7350');
  ctx.fillStyle = qg;
  ctx.beginPath();
  c.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
  ctx.closePath(); ctx.fill();
  // quay side face
  ctx.fillStyle = '#6d583c';
  ctx.beginPath();
  ctx.moveTo(c[3].x, c[3].y); ctx.lineTo(c[2].x, c[2].y);
  ctx.lineTo(c[2].x, c[2].y + 24); ctx.lineTo(c[3].x, c[3].y + 24);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#59462f';
  ctx.beginPath();
  ctx.moveTo(c[1].x, c[1].y); ctx.lineTo(c[2].x, c[2].y);
  ctx.lineTo(c[2].x, c[2].y + 24); ctx.lineTo(c[1].x, c[1].y + 24);
  ctx.closePath(); ctx.fill();
  // cobble speckle on the quay margin
  ctx.fillStyle = 'rgba(74,56,34,0.5)';
  for (let i = 0; i < 130; i++) {
    const t = (i * 0.618) % 1, u = (i * 0.381) % 1;
    const px = c[0].x + (c[1].x - c[0].x) * t + (c[3].x - c[0].x) * u;
    const py = c[0].y + (c[1].y - c[0].y) * t + (c[3].y - c[0].y) * u;
    ctx.beginPath(); ctx.ellipse(px, py, 3.4, 1.7, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(58,42,24,0.65)'; ctx.lineWidth = 2;
  ctx.beginPath();
  c.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
  ctx.closePath(); ctx.stroke();
  // corner lamps on the quay
  for (const p of [c[0], c[1], c[2], c[3]]) {
    const glow = ctx.createRadialGradient(p.x, p.y - 30, 1, p.x, p.y - 30, 30);
    glow.addColorStop(0, 'rgba(255,205,110,0.85)');
    glow.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(p.x, p.y - 30, 30, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#3a2a18'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x, p.y - 27); ctx.stroke();
    ctx.fillStyle = '#ffd873';
    ctx.beginPath(); ctx.arc(p.x, p.y - 31, 4.4, 0, Math.PI * 2); ctx.fill();
  }
  // reed beds along the water edges
  ctx.strokeStyle = 'rgba(46,130,96,0.9)'; ctx.lineWidth = 2;
  for (let i = 0; i < 34; i++) {
    const rx = 14 + ((i * 97) % 990);
    const ry = 470 + ((i * 41) % 120);
    if (rx > c[3].x - 30 && rx < c[2].x + 30 && ry < c[2].y + 40) continue;
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.moveTo(rx + k * 4, ry);
      ctx.quadraticCurveTo(rx + k * 4 + Math.sin(time + i + k) * 3, ry - 16, rx + k * 5, ry - 26 - (i % 4) * 4);
      ctx.stroke();
    }
  }
}

// Foreground bank dressing: moored boats and cottages framing the quay.
export function drawForegroundBanks(ctx, time) {
  for (const [bx, by, flip] of [[86, 452, 1], [946, 486, -1], [120, 548, 1]]) {
    ctx.save(); ctx.translate(bx, by + Math.sin(time * 1.8 + bx) * 2); ctx.scale(flip, 1);
    ctx.fillStyle = '#4a3220';
    ctx.beginPath();
    ctx.moveTo(-34, 0); ctx.lineTo(36, 0); ctx.lineTo(26, 13); ctx.lineTo(-24, 13);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#2c1e12'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -40); ctx.stroke();
    ctx.fillStyle = 'rgba(255,242,207,0.92)';
    ctx.beginPath();
    ctx.moveTo(0, -40); ctx.quadraticCurveTo(20, -28, 18, -6); ctx.lineTo(0, -6);
    ctx.closePath(); ctx.fill();
    const glow = ctx.createRadialGradient(30, -14, 1, 30, -14, 24);
    glow.addColorStop(0, 'rgba(255,205,110,0.85)');
    glow.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(30, -14, 24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd873';
    ctx.beginPath(); ctx.arc(30, -14, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  for (const [hx, hy] of [[18, 300], [928, 316]]) {
    ctx.fillStyle = '#16204a';
    ctx.fillRect(hx, hy, 74, 58);
    ctx.fillStyle = '#0c1230';
    ctx.beginPath();
    ctx.moveTo(hx - 6, hy); ctx.lineTo(hx + 37, hy - 30); ctx.lineTo(hx + 80, hy);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd873';
    ctx.fillRect(hx + 12, hy + 14, 10, 13);
    ctx.fillRect(hx + 46, hy + 14, 10, 13);
    ctx.fillRect(hx + 29, hy + 34, 13, 24);
  }
}
