// Feel: hitstop and splash when the boat bumps a dead end.
export const feel = { shake: 0, splash: 0, gatePulse: 0, finishBurst: 0 };
export function bumpFeel() { feel.shake = 6; feel.splash = 1; }
export function gateFeel() { feel.gatePulse = 1; }
export function finishFeel() { feel.finishBurst = 1; }
export function decayFeel(dt) {
  feel.shake = Math.max(0, feel.shake - dt * 22);
  feel.splash = Math.max(0, feel.splash - dt * 1.6);
  feel.gatePulse = Math.max(0, feel.gatePulse - dt * 1.2);
  feel.finishBurst = Math.max(0, feel.finishBurst - dt * 0.7);
}
export function drawSplash(ctx, x, y) {
  if (feel.splash <= 0) return;
  ctx.fillStyle = `rgba(160,230,225,${feel.splash * 0.8})`;
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2;
    const r = (1 - feel.splash) * 46 + 8;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.45 - feel.splash * 14, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
}
