// Boat v3: big readable keeper, lantern glow, sail, wake foam. Drawn at
// origin, sized to the canal: hull spans about one tile so the boat sits
// IN the bright water between low walls, never on top of them.
export function drawBoat(ctx, cx, cy, time) {
  const bob = Math.sin(time * 2.2) * 1.6;
  ctx.save();
  ctx.translate(cx, cy + bob);
  ctx.scale(1.4, 1.4);
  // lantern halo first, behind everything
  const halo = ctx.createRadialGradient(14, -30, 2, 14, -30, 34);
  halo.addColorStop(0, 'rgba(255,214,120,0.85)');
  halo.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = halo;
  ctx.beginPath(); ctx.arc(14, -30, 34, 0, Math.PI * 2); ctx.fill();
  // wake foam
  ctx.strokeStyle = 'rgba(220,250,245,0.65)'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(-16 - i * 7, 7 + i * 2, 9 + i * 4, 3 + i, 0, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }
  // hull with plank lines and a gold stripe
  ctx.fillStyle = '#6e4520';
  ctx.beginPath();
  ctx.moveTo(-24, 2); ctx.lineTo(26, 2); ctx.lineTo(18, 13); ctx.lineTo(-15, 13);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3a2a18'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#d9a441'; ctx.fillRect(-22, 2, 46, 3);
  ctx.strokeStyle = 'rgba(40,24,12,0.55)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-19, 8); ctx.lineTo(21, 8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-16, 11); ctx.lineTo(18, 11); ctx.stroke();
  // mast and cream sail with a teal moon
  ctx.strokeStyle = '#4a3220'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-4, 2); ctx.lineTo(-4, -38); ctx.stroke();
  const flap = Math.sin(time * 3) * 2;
  ctx.fillStyle = '#fff2cf';
  ctx.beginPath();
  ctx.moveTo(-4, -38); ctx.quadraticCurveTo(14 + flap, -26, 12, -8);
  ctx.lineTo(-4, -8); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(58,42,24,0.7)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#0f5f63';
  ctx.beginPath(); ctx.arc(3, -23, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff2cf';
  ctx.beginPath(); ctx.arc(5.4, -24.4, 4.2, 0, Math.PI * 2); ctx.fill();
  // keeper: teal coat, cream scarf, hat, face, arm to the lantern pole
  ctx.fillStyle = '#0f5f63';
  ctx.beginPath();
  ctx.moveTo(-13, 2); ctx.lineTo(-11, -16); ctx.quadraticCurveTo(-6, -20, -1, -16);
  ctx.lineTo(1, 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#083f42'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#f3e3bd'; ctx.fillRect(-11, -17, 11, 4);
  ctx.fillStyle = '#e8b48c';
  ctx.beginPath(); ctx.arc(-6, -23, 5.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a2a18';
  ctx.beginPath(); ctx.arc(-4.4, -23.4, 0.9, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#3a2a18'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(-5, -20.6, 2.2, 0.15 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  ctx.fillStyle = '#7a4a3a';
  ctx.beginPath(); ctx.ellipse(-6, -28, 8.4, 2.6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(-10.5, -34, 9, 6.5);
  ctx.fillStyle = '#d9a441'; ctx.fillRect(-10.5, -29.4, 9, 2);
  // arm reaching to lantern pole at the bow
  ctx.strokeStyle = '#0f5f63'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-2, -13); ctx.lineTo(9, -20); ctx.stroke();
  ctx.strokeStyle = '#4a3220'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(16, 2); ctx.lineTo(14, -27); ctx.stroke();
  ctx.fillStyle = '#ffd873';
  ctx.beginPath(); ctx.arc(14, -30, 4.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#3a2a18'; ctx.lineWidth = 1.4;
  ctx.strokeRect(9.8, -35, 8.4, 10);
  ctx.beginPath(); ctx.moveTo(14, -35); ctx.lineTo(14, -25); ctx.stroke();
  ctx.restore();
}
