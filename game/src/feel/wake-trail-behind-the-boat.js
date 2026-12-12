// Wake trail behind the boat: fading V of pale water.
export function drawWake(ctx, x, y, dir) {
  ctx.strokeStyle = 'rgba(220,245,240,0.55)'; ctx.lineWidth = 2;
  const back = { east: -1, west: 1, north: 0, south: 0 }[dir] || -1;
  ctx.beginPath();
  ctx.moveTo(x + back * 24, y + 8); ctx.lineTo(x + back * 52, y + 16);
  ctx.moveTo(x + back * 24, y + 8); ctx.lineTo(x + back * 52, y);
  ctx.stroke();
}
