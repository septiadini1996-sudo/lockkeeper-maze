// Grade medallion: gold disc, grade letter, score beneath.
export function drawMedallion(ctx, x, y, grade, score) {
  ctx.fillStyle = '#d9a441';
  ctx.beginPath(); ctx.arc(x, y, 58, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#3a2a18'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#3a2a18'; ctx.textAlign = 'center';
  ctx.font = 'bold 15px Georgia, serif'; ctx.fillText('GRADE', x, y - 26);
  ctx.font = 'bold 52px Georgia, serif'; ctx.fillText(grade, x, y + 20);
  ctx.font = 'bold 14px Georgia, serif'; ctx.fillText(`SCORE ${score}`, x, y + 44);
  ctx.textAlign = 'left';
}
