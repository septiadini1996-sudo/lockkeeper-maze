// Exit flag: red banner on a stone plinth, readable at contact-sheet size.
import { PALETTE } from '../palette-cream-stone-teal-water.js';
export function drawExit(ctx, cx, cy, time) {
  ctx.fillStyle = '#8d8578';
  ctx.fillRect(cx - 20, cy - 6, 40, 14);
  ctx.fillStyle = '#a79c8a';
  ctx.fillRect(cx - 20, cy - 10, 40, 6);
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx, cy - 8); ctx.lineTo(cx, cy - 58); ctx.stroke();
  const wave = Math.sin(time * 3) * 4;
  ctx.fillStyle = PALETTE.red;
  ctx.beginPath();
  ctx.moveTo(cx, cy - 58);
  ctx.quadraticCurveTo(cx + 22, cy - 54 + wave, cx + 40, cy - 48 + wave);
  ctx.quadraticCurveTo(cx + 22, cy - 42 + wave, cx, cy - 38);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff6df';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.fillText('EXIT', cx + 6, cy - 46 + wave / 2);
  ctx.fillStyle = PALETTE.red;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('EXIT', cx, cy + 24);
  ctx.textAlign = 'left';
}
