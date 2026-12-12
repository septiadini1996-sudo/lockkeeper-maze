// Cream paper panel with teal binding: the presentation language of every HUD card.
import { PALETTE } from '../palette-cream-stone-teal-water.js';
export function panel(ctx, x, y, w, h, title) {
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.roundRect(x + 4, y + 5, w, h, 10); ctx.fill();
  ctx.fillStyle = PALETTE.paper;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill();
  ctx.strokeStyle = PALETTE.teal; ctx.lineWidth = 3; ctx.stroke();
  if (title) {
    ctx.fillStyle = PALETTE.teal;
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText(title, x + 14, y + 24);
  }
}
export function bigNumber(ctx, text, x, y, size = 30, color = PALETTE.ink) {
  ctx.fillStyle = color;
  ctx.font = `bold ${size}px Georgia, serif`;
  ctx.fillText(text, x, y);
}
export function smallLine(ctx, text, x, y, color = PALETTE.ink, size = 14) {
  ctx.fillStyle = color;
  ctx.font = `${size}px Georgia, serif`;
  ctx.fillText(text, x, y);
}
