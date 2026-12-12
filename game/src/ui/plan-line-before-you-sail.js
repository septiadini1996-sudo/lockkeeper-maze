// Plan line before you sail: gate arithmetic in one sentence.
export function planLine(run) {
  const open = run.gates.filter((g) => g.open).length;
  return `PLAN: ${open} gates open · water ${run.waterBehind} behind · exit marked`;
}
