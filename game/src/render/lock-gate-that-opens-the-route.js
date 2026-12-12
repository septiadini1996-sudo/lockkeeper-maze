// Lock gate: timber doors, iron wheel, open gates spill bright water.
import { PALETTE } from '../palette-cream-stone-teal-water.js';
export function drawGate(ctx, cx, cy, gate, time) {
  ctx.fillStyle = '#6e4a26';
  ctx.fillRect(cx - 24, cy - 34, 10, 40);
  ctx.fillRect(cx + 14, cy - 34, 10, 40);
  const swing = gate.open ? 16 : 0;
  ctx.fillStyle = gate.open ? '#9a6a38' : '#7d552c';
  ctx.fillRect(cx - 14 - swing, cy - 30, 14, 34);
  ctx.fillRect(cx + swing, cy - 30, 14, 34);
  ctx.strokeStyle = PALETTE.ink; ctx.lineWidth = 2;
  ctx.strokeRect(cx - 14 - swing, cy - 30, 14, 34);
  ctx.strokeRect(cx + swing, cy - 30, 14, 34);
  // Iron wheel above the gate.
  ctx.strokeStyle = '#37424a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(cx, cy - 42, 10, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const a = time * (gate.open ? 0.8 : 0.05) + i * Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 42);
    ctx.lineTo(cx + Math.cos(a) * 10, cy - 42 + Math.sin(a) * 10);
    ctx.stroke();
  }
  if (gate.open) {
    ctx.fillStyle = 'rgba(120,220,215,0.55)';
    ctx.beginPath();
    ctx.moveTo(cx - 12, cy + 4); ctx.lineTo(cx + 12, cy + 4);
    ctx.lineTo(cx + 22, cy + 18); ctx.lineTo(cx - 22, cy + 18);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = PALETTE.paper;
  ctx.font = 'bold 10px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(gate.open ? 'OPEN' : 'SHUT', cx, cy - 56);
  ctx.textAlign = 'left';
}
