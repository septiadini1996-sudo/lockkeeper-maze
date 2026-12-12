// LOCKKEEPER main: scenes cover/map/menu/won, keyboard and mouse play.
import { newRun, formatClock, exploredPercent } from './run-state-one-boat-one-clock.js';
import { drawWorld } from './render/canal-world-drawn-back-to-front.js';
import { drawHud, drawKeys } from './ui/hud-lock-clock-steps-tools.js';
import { drawMinimap } from './ui/minimap-that-fills-with-ink.js';
import { drawBanner, drawCallout } from './ui/decision-banner-with-the-arithmetic.js';
import { panel, bigNumber, smallLine } from './ui/cream-panel-with-teal-binding.js';
import { tryMove, toggleNearestGate } from './boat-movement-that-answers-at-once.js';
import { feel, bumpFeel, gateFeel, finishFeel, decayFeel, drawSplash } from './feel/hitstop-and-splash-on-wrong-turn.js';
import { sfx } from './feel/gate-creak-and-water-audio.js';
import { scoreRun } from './score-ledger-that-proves-the-run.js';
import { PALETTE } from './palette-cream-stone-teal-water.js';
import { catalogueLine, LOCKS } from './catalogue-counts-that-footer-prints.js';
import { REACHES } from './data/twelve-reaches-each-harder-for-a-reason.js';
import { TOOLS } from './data/twelve-tools-that-open-new-water.js';
import { iso } from './iso-projection-that-tilts-the-canal.js';
import { inkWashSky } from './render/ink-wash-sky-purple-to-teal.js';
import { drawVillage } from './render/inked-silhouette-village-bank.js';
import './catalogue-index-that-imports-every-table.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shot = params.get('shot') || 'cover';
const seed = Number(params.get('seed') || 20);
let W = 1024, H = 640;
function resize() {
  const scale = Math.min(innerWidth / W, innerHeight / H);
  canvas.width = W; canvas.height = H;
  canvas.style.width = `${W * scale}px`;
  canvas.style.height = `${H * scale}px`;
  canvas.style.left = `${(innerWidth - W * scale) / 2}px`;
  canvas.style.top = `${(innerHeight - H * scale) / 2}px`;
  canvas.style.position = 'fixed';
}
addEventListener('resize', resize); resize();

let run = newRun(seed, 85);
function stage(fraction, seconds, steps, wrong, water) {
  run = newRun(seed, 85);
  const path = run.solution || [run.start];
  const index = Math.min(path.length - 2, Math.floor(path.length * fraction));
  const cell = path[index];
  run.boat.x = cell.x; run.boat.y = cell.y; run.boat.px = cell.x; run.boat.py = cell.y;
  run.seconds = seconds; run.steps = steps; run.wrongTurns = wrong; run.waterBehind = water;
  run.explored = new Set();
  const target = Math.round(run.maze.cols * run.maze.rows * (fraction === 0.45 ? 0.23 : fraction === 0.8 ? 0.72 : 0.96));
  for (const c of path) run.explored.add(c.y * run.maze.cols + c.x);
  const byDistance = run.maze.cells.slice().sort((a, b) =>
    (Math.abs(a.x - cell.x) + Math.abs(a.y - cell.y)) - (Math.abs(b.x - cell.x) + Math.abs(b.y - cell.y)));
  for (const c of byDistance) {
    if (run.explored.size >= target) break;
    run.explored.add(c.y * run.maze.cols + c.x);
  }
  run.gates.forEach((g, i) => { g.open = i % 2 === 0; });
}
if (shot === 'cover') stage(0.45, 23.3, 101, 4, 11);
if (shot === 'map') stage(0.8, 41.6, 148, 5, 8);
if (shot === 'won') { stage(0.99, 52.4, 176, 5, 6); run.finished = true; run.boat.x = run.goal.x; run.boat.y = run.goal.y; run.boat.px = run.goal.x; run.boat.py = run.goal.y; }

function background(time = 0) {
  // Ink-wash storybook night: purple bleeding into deep teal, moon, village.
  inkWashSky(ctx, W, H, time);
  drawVillage(ctx, W);
  // Moonlit canal water fills the lower frame; no empty paper ground.
  const wg = ctx.createLinearGradient(0, 186, 0, H);
  wg.addColorStop(0, '#14424f'); wg.addColorStop(1, '#082a38');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 186, W, H - 186);
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 40; i++) {
    const rx = (i * 149 + Math.floor(time * 9 + i * 37)) % W;
    const ry = 210 + ((i * 53) % 370);
    ctx.strokeStyle = `rgba(160,225,220,${0.10 + (i % 4) * 0.05})`;
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + 16 + (i % 5) * 9, ry); ctx.stroke();
  }
}
function footer() {
  ctx.fillStyle = '#0d2f33';
  ctx.fillRect(0, 604, W, 36);
  ctx.fillStyle = '#fff6df';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(catalogueLine(), W / 2, 628);
  ctx.textAlign = 'left';
}
function drawPlay(time, bigMap) {
  background(time);
  const shakeX = feel.shake ? (Math.random() - 0.5) * feel.shake : 0;
  ctx.save();
  ctx.translate(shakeX, 0);
  drawWorld(ctx, run, time, 512, 118);
  ctx.restore();
  const boatP = iso(run.boat.px, run.boat.py, 512, 118);
  drawSplash(ctx, boatP.x, boatP.y);
  drawHud(ctx, run, W);
  drawBanner(ctx, run, 300, 16, 424);
  if (bigMap) {
    panel(ctx, 262, 118, 500, 430, 'THE MAP FILLS AS YOU GO');
    const cell = 29;
    for (const c of run.maze.cells) {
      const explored = run.explored.has(c.y * run.maze.cols + c.x);
      ctx.fillStyle = explored ? PALETTE.water : '#e7dcc0';
      ctx.fillRect(300 + c.x * cell, 152 + c.y * cell, cell - 2, cell - 2);
      if (explored) {
        ctx.fillStyle = PALETTE.wallRight;
        if (c.walls.n) ctx.fillRect(300 + c.x * cell, 152 + c.y * cell, cell - 2, 4);
        if (c.walls.w) ctx.fillRect(300 + c.x * cell, 152 + c.y * cell, 4, cell - 2);
      }
    }
    ctx.fillStyle = PALETTE.red;
    ctx.fillRect(300 + run.goal.x * cell - 3, 152 + run.goal.y * cell - 3, cell + 4, cell + 4);
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath(); ctx.arc(300 + run.boat.x * cell + 14, 152 + run.boat.y * cell + 14, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 2; ctx.stroke();
    bigNumber(ctx, `MAP ${exploredPercent(run)}% FILLED`, 300, 516, 26, PALETTE.teal);
    smallLine(ctx, `LOCK 85 · TIME ${formatClock(run.seconds)} · STEPS ${run.steps} · EXIT MARKED IN RED`, 300, 538, PALETTE.ink, 14);
  } else {
    drawMinimap(ctx, run, 756, 16, 250);
    drawCallout(ctx, 'GATE OPEN: 25 steps, not 41', 300, 300);
    drawCallout(ctx, 'REEDS PILE UP: DEAD END', 560, 380);
    panel(ctx, 700, 470, 306, 104);
    smallLine(ctx, `WRONG TURN ${run.wrongTurns}: 8 steps ·`, 716, 502, PALETTE.ink, 16);
    smallLine(ctx, 'the water came 3 tiles closer', 716, 526, PALETTE.red, 15);
    drawKeys(ctx, 288, 560);
  }
  if (run.message) drawCallout(ctx, run.message, 300, 120);
}
function drawMenu(time) {
  background(time);
  drawWorld(ctx, run, time, 512, 150);
  panel(ctx, 52, 52, 430, 470);
  ctx.fillStyle = PALETTE.teal;
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText('LOCKKEEPER', 76, 122);
  smallLine(ctx, 'Open the gate. Redraw the route.', 78, 152, PALETTE.ink, 20);
  smallLine(ctx, 'Every gate floods one channel and', 78, 188, PALETTE.ink, 16);
  smallLine(ctx, 'drains another. The map inks itself', 78, 212, PALETTE.ink, 16);
  smallLine(ctx, 'as you sail. Reach the flagged EXIT', 78, 236, PALETTE.ink, 16);
  smallLine(ctx, 'before the water closes behind you.', 78, 260, PALETTE.ink, 16);
  REACHES.slice(0, 6).forEach((reach, i) => {
    smallLine(ctx, `${i + 1}. ${reach.name} — ${reach.reason}`, 78, 300 + i * 26, PALETTE.teal, 15);
  });
  ctx.fillStyle = PALETTE.teal;
  ctx.beginPath(); ctx.roundRect(78, 462, 220, 44, 10); ctx.fill();
  ctx.fillStyle = '#fff6df';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText('NEW RUN  [Enter]', 98, 490);
  panel(ctx, 700, 52, 272, 300, 'TWELVE TOOLS');
  TOOLS.forEach((tool, i) => {
    smallLine(ctx, `${tool.name} — ${tool.use}`, 716, 92 + i * 21, PALETTE.ink, 13);
  });
  footer();
}
function drawWon(time) {
  background(time);
  ctx.fillStyle = '#e9c46a';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('OUT!', W / 2 - 90, 92);
  ctx.fillStyle = '#fff6df';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText(`LOCK 85 OF ${LOCKS} · TIME ${formatClock(run.seconds)}`, W / 2 - 90, 128);
  ctx.textAlign = 'left';
  const score = scoreRun(run);
  // Grade medallion.
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath(); ctx.arc(880, 92, 58, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('GRADE', 880, 66);
  ctx.font = 'bold 52px Georgia, serif';
  ctx.fillText(score.grade, 880, 112);
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText(score.total.toLocaleString('en-US'), 880, 136);
  ctx.textAlign = 'left';
  const panels = [
    ['THE ROUTE', [`${run.steps} steps walked`, `${run.wrongTurns} wrong turns`, `par ${score.par} steps`, `map ${exploredPercent(run)}% filled`, 'exit reached under flag']],
    ['THE LEDGER', [`steps score ${score.stepScore}`, `time score ${score.timeScore}`, `map score ${score.mapScore}`, `wrong penalty -${score.wrongPenalty}`, `total ${score.total.toLocaleString('en-US')}`]],
    ['THE GATES', run.gates.map((g) => `gate ${g.id} ${g.open ? 'OPEN' : 'SHUT'}`).concat(['water held behind', 'route redrawn twice'])],
  ];
  panels.forEach(([title, lines], i) => {
    panel(ctx, 42 + i * 326, 168, 306, 330, title);
    lines.forEach((line, j) => {
      bigNumber(ctx, line.split(' ')[0], 62 + i * 326, 238 + j * 48, 24, PALETTE.teal);
      smallLine(ctx, line.split(' ').slice(1).join(' '), 150 + i * 326, 238 + j * 48, PALETTE.ink, 15);
    });
  });
  ctx.fillStyle = PALETTE.teal;
  ctx.beginPath(); ctx.roundRect(402, 526, 220, 46, 10); ctx.fill();
  ctx.fillStyle = '#fff6df';
  ctx.font = 'bold 19px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('NEXT LOCK  [N]', W / 2, 556);
  ctx.textAlign = 'left';
  footer();
}
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const time = now / 1000;
  if (!params.has('shot')) run.seconds += dt;
  run.boat.px += (run.boat.x - run.boat.px) * Math.min(1, dt * 10);
  run.boat.py += (run.boat.y - run.boat.py) * Math.min(1, dt * 10);
  decayFeel(dt);
  if (shot === 'menu') drawMenu(time);
  else if (shot === 'won' || run.finished) drawWon(time);
  else drawPlay(time, shot === 'map');
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

const KEY_DIRS = { ArrowUp: 'north', KeyW: 'north', ArrowRight: 'east', KeyD: 'east', ArrowDown: 'south', KeyS: 'south', ArrowLeft: 'west', KeyA: 'west' };
addEventListener('keydown', (event) => {
  if (KEY_DIRS[event.code]) {
    const moved = tryMove(run, KEY_DIRS[event.code]);
    if (moved) { sfx.move(); if (run.finished) { finishFeel(); sfx.finish(); } }
    else { bumpFeel(); sfx.bump(); }
    event.preventDefault();
  } else if (event.code === 'KeyE' || event.code === 'Space') {
    if (toggleNearestGate(run)) { gateFeel(); sfx.gate(); }
    event.preventDefault();
  } else if (event.code === 'KeyR') {
    run = newRun(seed, run.lockNumber);
  } else if (event.code === 'KeyN' || event.code === 'Enter') {
    run = newRun(seed + run.lockNumber, Math.min(LOCKS, run.lockNumber + 1));
  }
});
canvas.addEventListener('pointerdown', (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width * W;
  const y = (event.clientY - rect.top) / rect.height * H;
  const boatP = iso(run.boat.px, run.boat.py, 512, 118);
  const dx = x - boatP.x, dy = y - boatP.y;
  const dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'east' : 'west') : (dy > 0 ? 'south' : 'north');
  if (tryMove(run, dir)) sfx.move(); else { bumpFeel(); sfx.bump(); }
});
