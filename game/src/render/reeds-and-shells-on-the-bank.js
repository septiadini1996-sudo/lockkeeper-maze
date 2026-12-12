// Reeds and shells: bank dressing that makes corridors read as canal.
import { PALETTE } from '../palette-cream-stone-teal-water.js';
export function drawReeds(ctx, cx, cy, seed) {
  ctx.strokeStyle = '#3f7d4e'; ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    const x = cx - 14 + i * 7 + ((seed * (i + 3)) % 5);
    ctx.beginPath();
    ctx.moveTo(x, cy + 4);
    ctx.quadraticCurveTo(x + 3, cy - 12, x + ((seed + i) % 7) - 3, cy - 22);
    ctx.stroke();
  }
  ctx.fillStyle = '#6b4a2a';
  ctx.fillRect(cx - 2, cy - 26, 4, 9);
}
export function drawShell(ctx, cx, cy) {
  ctx.fillStyle = '#f7e7c8';
  ctx.beginPath(); ctx.arc(cx, cy, 7, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PALETTE.gold; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - 7); ctx.stroke();
}
