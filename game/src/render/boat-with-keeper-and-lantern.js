// The keeper boat: hull, sail, lantern glow, standing keeper figure.
import { PALETTE } from '../palette-cream-stone-teal-water.js';
export function drawBoat(ctx, cx, cy, time) {
  const bob = Math.sin(time * 2.2) * 2;
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.ellipse(cx, cy + 8, 26, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PALETTE.boat;
  ctx.beginPath();
  ctx.moveTo(cx - 26, cy + bob);
  ctx.lineTo(cx + 26, cy + bob);
  ctx.lineTo(cx + 16, cy + 12 + bob);
  ctx.lineTo(cx - 16, cy + 12 + bob);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#a9743a';
  ctx.fillRect(cx - 20, cy - 4 + bob, 40, 6);
  // Mast and sail.
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx, cy + bob); ctx.lineTo(cx, cy - 44 + bob); ctx.stroke();
  ctx.fillStyle = PALETTE.sail;
  ctx.beginPath();
  ctx.moveTo(cx, cy - 44 + bob);
  ctx.quadraticCurveTo(cx + 24, cy - 26 + bob, cx + 2, cy - 6 + bob);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = PALETTE.teal;
  ctx.beginPath(); ctx.arc(cx + 8, cy - 24 + bob, 5, 0, Math.PI * 2); ctx.fill();
  // Keeper standing at the stern.
  ctx.fillStyle = '#274b73';
  ctx.fillRect(cx - 16, cy - 22 + bob, 9, 18);
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath(); ctx.arc(cx - 11, cy - 27 + bob, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(cx - 18, cy - 34 + bob, 14, 4);
  // Lantern glow at the bow.
  const glow = ctx.createRadialGradient(cx + 22, cy - 10 + bob, 2, cx + 22, cy - 10 + bob, 30);
  glow.addColorStop(0, 'rgba(255,214,120,0.85)');
  glow.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(cx + 22, cy - 10 + bob, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffd678';
  ctx.fillRect(cx + 19, cy - 14 + bob, 6, 8);
}
