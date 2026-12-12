// Ink trail where the boat has been: explored water darkens with ink.
export function drawInkTrail(ctx, points, time) {
  if (points.length < 2) return;
  ctx.lineCap = 'round';
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const fade = i / points.length;
    ctx.strokeStyle = `rgba(24,48,72,${0.16 + fade * 0.3})`;
    ctx.lineWidth = 3 + fade * 4;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y + Math.sin(time * 2 + i) * 0.6);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
}
