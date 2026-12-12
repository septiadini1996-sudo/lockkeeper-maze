// Banner v2: slim decision banner, arithmetic still computed and readable.
import { PALETTE } from '../palette-cream-stone-teal-water.js';
import { panel, smallLine } from './cream-panel-with-teal-binding.js';

export function drawBanner(ctx, run, x, y, w) {
  panel(ctx, x, y, w, 92);
  ctx.fillStyle = PALETTE.teal;
  ctx.beginPath(); ctx.roundRect(x + 10, y + 9, w - 20, 38, 9); ctx.fill();
  ctx.fillStyle = '#fff6df';
  ctx.font = '700 21px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(`WATER ${run.waterBehind} TILES BEHIND YOU`, x + w / 2, y + 35);
  ctx.textAlign = 'left';
  smallLine(ctx, 'Every gate you open redraws the route.', x + 18, y + 66, PALETTE.ink, 14.5);
  smallLine(ctx, 'Wrong turn: water comes 3 tiles closer.', x + 18, y + 84, PALETTE.red, 13.5);
}

export function drawCallout(ctx, text, x, y) {
  ctx.font = '700 14px Georgia, serif';
  const w = ctx.measureText(text).width + 30;
  panel(ctx, x - w / 2, y - 17, w, 34);
  ctx.fillStyle = PALETTE.ink; ctx.textAlign = 'center';
  ctx.fillText(text, x, y + 5);
  ctx.textAlign = 'left';
}
