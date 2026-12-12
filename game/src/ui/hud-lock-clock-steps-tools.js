// HUD: lock number, clock, steps, wrong turns, tools in hand, catalogue footer.
import { PALETTE } from '../palette-cream-stone-teal-water.js';
import { panel, bigNumber, smallLine } from './cream-panel-with-teal-binding.js';
import { formatClock } from '../run-state-one-boat-one-clock.js';
import { catalogueLine, LOCKS } from '../catalogue-counts-that-footer-prints.js';
import { REACHES } from '../data/twelve-reaches-each-harder-for-a-reason.js';
export function drawHud(ctx, run, width) {
  panel(ctx, 18, 16, 250, 128, 'LOCKKEEPER');
  bigNumber(ctx, `LOCK ${run.lockNumber} of ${LOCKS}`, 32, 78, 27);
  const reach = REACHES[Math.floor((run.lockNumber - 1) / 12) % REACHES.length];
  smallLine(ctx, `${reach.name.toUpperCase()} · ${reach.reason}`, 32, 100, PALETTE.teal, 13);
  smallLine(ctx, `TIME ${formatClock(run.seconds)} · STEPS ${run.steps} · WRONG ${run.wrongTurns}`, 32, 124, PALETTE.ink, 13);
  panel(ctx, 18, 470, 250, 104, 'IN HAND');
  run.tools.forEach((tool, i) => {
    ctx.fillStyle = i === 0 ? PALETTE.gold : PALETTE.paper;
    ctx.beginPath(); ctx.roundRect(32 + i * 76, 502, 68, 52, 8); ctx.fill();
    ctx.strokeStyle = PALETTE.teal; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = 'bold 12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(tool.toUpperCase(), 66 + i * 76, 524);
    ctx.fillText(`[${i + 1}]`, 66 + i * 76, 544);
    ctx.textAlign = 'left';
  });
  // Catalogue footer strip.
  ctx.fillStyle = '#0d2f33';
  ctx.fillRect(0, 604, width, 36);
  ctx.fillStyle = '#fff6df';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(catalogueLine(), width / 2, 628);
  ctx.textAlign = 'left';
}
export function drawKeys(ctx, x, y) {
  const keys = [['E', 'OPEN GATE'], ['M', 'MAP'], ['R', 'RESTART'], ['N', 'NEXT LOCK']];
  keys.forEach(([key, label], i) => {
    ctx.fillStyle = PALETTE.paper;
    ctx.beginPath(); ctx.roundRect(x + i * 132, y, 124, 34, 8); ctx.fill();
    ctx.strokeStyle = PALETTE.teal; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = PALETTE.teal;
    ctx.beginPath(); ctx.roundRect(x + 6 + i * 132, y + 5, 26, 24, 5); ctx.fill();
    ctx.fillStyle = '#fff6df';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText(key, x + 14 + i * 132, y + 23);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = 'bold 12px Georgia, serif';
    ctx.fillText(label, x + 40 + i * 132, y + 22);
  });
}
