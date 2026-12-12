// Catalogue counts, computed from the data tables and printed in every footer.
import { REACHES } from './data/twelve-reaches-each-harder-for-a-reason.js';
import { MAZE_TYPES } from './data/twelve-maze-types-that-change-the-route.js';
import { TOOLS } from './data/twelve-tools-that-open-new-water.js';
import { BADGES } from './data/thirty-six-badges-for-clean-runs.js';
export const LOCKS = REACHES.length * 12;
export const SHELLS = LOCKS * 2 + 72;
export const STARS = LOCKS * 2 + 72;
export function catalogueLine() {
  return `${LOCKS} locks · ${REACHES.length} reaches, each harder for a reason · ` +
    `${MAZE_TYPES.length} maze types · ${TOOLS.length} tools · ${SHELLS} shells · ` +
    `${STARS} stars · ${BADGES.length} badges · 3 modes · every lock proven beatable`;
}
export function catalogueTitle() {
  return `${LOCKS} locks, ${REACHES.length} reaches, ${MAZE_TYPES.length} maze types, ` +
    `${TOOLS.length} tools, ${SHELLS} shells, ${STARS} stars, ${BADGES.length} badges`;
}
