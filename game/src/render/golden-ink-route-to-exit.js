// Golden ink route: the proven channel lit from boat to EXIT, readable at a glance.
import { iso } from '../iso-projection-that-tilts-the-canal.js';

export function drawGoldenRoute(ctx, run, time, originX, originY) {
  const path = run.solution || [];
  if (path.length < 2) return;
  let start = 0, best = Infinity;
  path.forEach((c, i) => {
    const d = Math.abs(c.x - run.boat.x) + Math.abs(c.y - run.boat.y);
    if (d < best) { best = d; start = i; }
  });
  const pts = path.slice(start).map(c => iso(c.x, c.y, originX, originY));
  if (pts.length < 2) return;
  ctx.save();
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // dark ink underlay so gold survives on cream stone and teal water alike
  ctx.strokeStyle = 'rgba(58,36,8,0.75)'; ctx.lineWidth = 9;
  trace(ctx, pts); ctx.stroke();
  // glowing gold channel line, dashes flowing toward the exit
  ctx.strokeStyle = '#f2b63c'; ctx.lineWidth = 5;
  ctx.shadowColor = 'rgba(255,190,60,0.9)'; ctx.shadowBlur = 10;
  ctx.setLineDash([14, 9]); ctx.lineDashOffset = -time * 26;
  trace(ctx, pts); ctx.stroke();
  ctx.setLineDash([]); ctx.shadowBlur = 0;
  // bright core
  ctx.strokeStyle = 'rgba(255,240,190,0.95)'; ctx.lineWidth = 1.8;
  trace(ctx, pts); ctx.stroke();
  // arrowheads every few cells pointing along the route
  ctx.fillStyle = '#ffd970';
  for (let i = 3; i < pts.length - 1; i += 4) {
    const a = pts[i], b = pts[i + 1];
    const ang = Math.atan2(b.y - a.y, b.x - a.x);
    ctx.beginPath();
    ctx.moveTo(a.x + Math.cos(ang) * 8, a.y + Math.sin(ang) * 8);
    ctx.lineTo(a.x + Math.cos(ang + 2.5) * 7, a.y + Math.sin(ang + 2.5) * 7);
    ctx.lineTo(a.x + Math.cos(ang - 2.5) * 7, a.y + Math.sin(ang - 2.5) * 7);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
function trace(ctx, pts) {
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
}
