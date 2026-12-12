// Decision banner: the gate arithmetic, spelled out before you commit.
import { PALETTE } from '../palette-cream-stone-teal-water.js';
import { panel, smallLine } from './cream-panel-with-teal-binding.js';
export function drawBanner(ctx, run, x, y, w) {
  panel(ctx, x, y, w, 86);
  ctx.fillStyle = PALETTE.teal;
  ctx.beginPath(); ctx.roundRect(x + 10, y + 10, w - 20, 34, 8); ctx.fill();
  ctx.fillStyle = '#fff6df';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(`WATER ${run.waterBehind} TILES BEHIND YOU`, x + w / 2, y + 33);
  ctx.textAlign = 'left';
  smallLine(ctx, 'Every gate you open redraws the route.', x + 16, y + 64, PALETTE.ink, 15);
  smallLine(ctx, 'Wrong turn: water comes 3 tiles closer.', x + 16, y + 82, PALETTE.red, 14);
}
export function drawCallout(ctx, text, x, y) {
  ctx.font = 'bold 14px Georgia, serif';
  const w = ctx.measureText(text).width + 24;
  ctx.fillStyle = PALETTE.paper;
  ctx.beginPath(); ctx.roundRect(x, y, w, 30, 7); ctx.fill();
  ctx.strokeStyle = PALETTE.teal; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText(text, x + 12, y + 20);
}
