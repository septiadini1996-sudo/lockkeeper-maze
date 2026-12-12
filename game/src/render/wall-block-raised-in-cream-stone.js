// Wall v3: one LOW cream-stone segment along a cell edge, badger class.
// No roofs, no windows, no houses: the wall is a knee-high stone ridge so
// the bright canal beside it stays the widest, clearest thing in the frame.

function hash(n) {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
}

// Draw a low extruded wall from (x1,y1) to (x2,y2) along a diamond edge.
// height is the stone face; the pale cap on top catches the light.
export function drawWallSegment(ctx, x1, y1, x2, y2, height = 13, tint = 0) {
  const seed = tint * 17 + x1 * 0.31 + y1 * 0.73;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // soft shadow the ridge throws onto the water at its foot
  ctx.strokeStyle = 'rgba(6,42,52,0.35)';
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.moveTo(x1, y1 + 4);
  ctx.lineTo(x2, y2 + 4);
  ctx.stroke();

  // stone face: warm cream darkening toward the waterline
  const face = ctx.createLinearGradient(0, Math.min(y1, y2) - height, 0, Math.max(y1, y2) + 4);
  face.addColorStop(0, '#e8cf9e');
  face.addColorStop(0.55, '#d3af74');
  face.addColorStop(1, '#a97f4c');
  ctx.fillStyle = face;
  ctx.beginPath();
  ctx.moveTo(x1, y1 + 3);
  ctx.lineTo(x2, y2 + 3);
  ctx.lineTo(x2, y2 - height);
  ctx.lineTo(x1, y1 - height);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(74,50,26,0.55)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // stone joints: short vertical seams marching along the face
  ctx.strokeStyle = 'rgba(90,62,32,0.45)';
  ctx.lineWidth = 1.1;
  for (let i = 1; i <= 3; i++) {
    const t = i / 4 + (hash(seed + i) - 0.5) * 0.06;
    const jx = x1 + (x2 - x1) * t;
    const jy = y1 + (y2 - y1) * t;
    ctx.beginPath();
    ctx.moveTo(jx, jy - height + 2);
    ctx.lineTo(jx, jy + 2);
    ctx.stroke();
  }
  // one horizontal course line halfway down the face
  ctx.strokeStyle = 'rgba(90,62,32,0.30)';
  ctx.beginPath();
  ctx.moveTo(x1, y1 - height / 2);
  ctx.lineTo(x2, y2 - height / 2);
  ctx.stroke();

  // ink speckles in the stone, deterministic per segment
  ctx.fillStyle = 'rgba(74,50,26,0.45)';
  for (let i = 0; i < 6; i++) {
    const t = hash(seed + i + 20);
    const sx = x1 + (x2 - x1) * t;
    const sy = y1 + (y2 - y1) * t - hash(seed + i + 30) * height;
    ctx.fillRect(sx, sy, 1.7, 1.7);
  }

  // moss only at the waterline, never climbing the wall
  ctx.fillStyle = 'rgba(46,130,84,0.8)';
  for (let i = 0; i < 3; i++) {
    const t = 0.15 + hash(seed + i + 40) * 0.7;
    const mx = x1 + (x2 - x1) * t;
    const my = y1 + (y2 - y1) * t + 2;
    ctx.beginPath();
    ctx.ellipse(mx, my, 4.2, 1.9, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // pale cap stones: a thick cream ridge with a bright top edge
  ctx.strokeStyle = '#c8a468';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(x1, y1 - height);
  ctx.lineTo(x2, y2 - height);
  ctx.stroke();
  ctx.strokeStyle = '#f6e7c3';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x1, y1 - height - 1);
  ctx.lineTo(x2, y2 - height - 1);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,250,230,0.95)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x1, y1 - height - 3.4);
  ctx.lineTo(x2, y2 - height - 3.4);
  ctx.stroke();

  // cap joints so the ridge reads as laid stones, not a pipe
  ctx.strokeStyle = 'rgba(122,88,44,0.55)';
  ctx.lineWidth = 1.3;
  for (let i = 1; i <= 3; i++) {
    const t = i / 4;
    const jx = x1 + (x2 - x1) * t;
    const jy = y1 + (y2 - y1) * t - height - 1;
    ctx.beginPath();
    ctx.moveTo(jx - 2.6, jy - 3.4);
    ctx.lineTo(jx + 2.6, jy + 3.4);
    ctx.stroke();
  }
  ctx.restore();
}

// Corner post where walls meet: a small cream bollard with a lamp dot,
// so junctions read as stonework instead of gaps.
export function drawWallPost(ctx, cx, cy, height = 15) {
  ctx.save();
  ctx.fillStyle = 'rgba(6,42,52,0.35)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 4, 8, 3.4, 0, 0, Math.PI * 2);
  ctx.fill();
  const g = ctx.createLinearGradient(cx - 6, cy - height, cx + 6, cy);
  g.addColorStop(0, '#ecd3a2');
  g.addColorStop(1, '#b18a52');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(cx - 6, cy + 3);
  ctx.lineTo(cx - 6, cy - height);
  ctx.quadraticCurveTo(cx, cy - height - 5, cx + 6, cy - height);
  ctx.lineTo(cx + 6, cy + 3);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(74,50,26,0.6)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = '#fff3d0';
  ctx.beginPath();
  ctx.ellipse(cx, cy - height - 2.4, 5.6, 2.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
