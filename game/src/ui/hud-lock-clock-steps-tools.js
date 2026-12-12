// HUD v2: slim lock panel, slim tool hand, keycap buttons. Numbers stay big.
import { PALETTE } from '../palette-cream-stone-teal-water.js';
import { panel, bigNumber, smallLine } from './cream-panel-with-teal-binding.js';
import { formatClock } from '../run-state-one-boat-one-clock.js';
import { LOCKS } from '../catalogue-counts-that-footer-prints.js';
import { REACHES } from '../data/twelve-reaches-each-harder-for-a-reason.js';

export function drawHud(ctx, run, width) {
  void width;
  const reach = REACHES[Math.floor((run.lockNumber - 1) / 12)] || REACHES[0];
  panel(ctx, 14, 14, 238, 104, 'LOCKKEEPER');
  bigNumber(ctx, `LOCK ${run.lockNumber} of ${LOCKS}`, 30, 66, 27);
  smallLine(ctx, `${reach.name.toUpperCase()} · ${reach.reason}`, 30, 88, PALETTE.teal, 12.5);
  smallLine(ctx, `TIME ${formatClock(run.seconds)} · STEPS ${run.steps} · WRONG ${run.wrongTurns}`, 30, 106, PALETTE.ink, 13);
  // tool hand, bottom left, slim cards
  panel(ctx, 14, 492, 224, 92, 'IN HAND');
  run.tools.forEach((tool, i) => {
    const x = 26 + i * 68, y = 518;
    ctx.fillStyle = i === 0 ? '#e8b34b' : PALETTE.paper;
    ctx.strokeStyle = PALETTE.teal; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x, y, 60, 54, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 11px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(tool.toUpperCase(), x + 30, y + 24);
    ctx.font = '700 12px Georgia, serif';
    ctx.fillText(`[${i + 1}]`, x + 30, y + 43);
    ctx.textAlign = 'left';
  });
}

export function drawKeys(ctx, x, y) {
  const keys = [['E', 'OPEN GATE'], ['M', 'MAP'], ['R', 'RESTART'], ['N', 'NEXT LOCK']];
  let cx = x;
  for (const [key, label] of keys) {
    ctx.font = '700 12.5px Georgia, serif';
    const w = 40 + ctx.measureText(label).width;
    ctx.fillStyle = PALETTE.paper;
    ctx.strokeStyle = PALETTE.teal; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(cx, y, w, 36, 9); ctx.fill(); ctx.stroke();
    ctx.fillStyle = PALETTE.teal;
    ctx.beginPath(); ctx.roundRect(cx + 6, y + 6, 24, 24, 5); ctx.fill();
    ctx.fillStyle = '#fff6df';
    ctx.font = '700 14px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(key, cx + 18, y + 23);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '700 12.5px Georgia, serif'; ctx.textAlign = 'left';
    ctx.fillText(label, cx + 36, y + 23);
    cx += w + 6;
  }
}
