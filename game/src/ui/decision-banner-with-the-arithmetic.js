// Banner v2.1: dominant decision banner, arithmetic computed and readable.
import { PALETTE } from '../palette-cream-stone-teal-water.js';
import { panel, smallLine } from './cream-panel-with-teal-binding.js';

export function drawBanner(ctx, run, x, y, w) {
  panel(ctx, x, y, w, 104);
  ctx.fillStyle = PALETTE.teal;
  ctx.beginPath(); ctx.roundRect(x + 10, y + 10, w - 20, 52, 10); ctx.fill();
  ctx.strokeStyle = '#e8b34b'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#fff6df';
  ctx.font = '700 27px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(`WATER ${run.waterBehind} TILES BEHIND YOU`, x + w / 2, y + 46);
  ctx.textAlign = 'left';
  smallLine(ctx, 'Every gate you open redraws the route.', x + 20, y + 80, PALETTE.ink, 16);
  smallLine(ctx, 'Wrong turn: water comes 3 tiles closer.', x + 20, y + 98, PALETTE.red, 15);
  // water pips: one drop per tile of water behind, capped for the panel
  const pips = Math.min(run.waterBehind, 14);
  for (let i = 0; i < pips; i++) {
    const px = x + w - 24 - i * 15, py = y + 86;
    ctx.fillStyle = i < 3 ? PALETTE.red : '#17707a';
    ctx.beginPath();
    ctx.moveTo(px, py - 8);
    ctx.quadraticCurveTo(px + 5, py + 2, px, py + 6);
    ctx.quadraticCurveTo(px - 5, py + 2, px, py - 8);
    ctx.fill();
  }
}

export function drawCallout(ctx, text, x, y) {
  ctx.font = '700 15px Georgia, serif';
  const w = ctx.measureText(text).width + 34;
  panel(ctx, x - w / 2, y - 19, w, 38);
  ctx.fillStyle = PALETTE.ink; ctx.textAlign = 'center';
  ctx.fillText(text, x, y + 6);
  ctx.textAlign = 'left';
}
