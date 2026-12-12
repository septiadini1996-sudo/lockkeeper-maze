// Thirty-six badges: clean runs, fast water, full maps.
const KINDS = ['clean-run', 'fast-water', 'full-map', 'no-wrong-turn'];
export const BADGES = [];
for (let i = 0; i < 36; i++) {
  BADGES.push({ id: i + 1, kind: KINDS[i % KINDS.length], tier: 1 + Math.floor(i / 12) });
}
export function badgeName(badge) { return `${badge.kind} ${['I', 'II', 'III'][badge.tier - 1]}`; }
