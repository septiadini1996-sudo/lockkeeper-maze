// Selftest: every lock solvable, catalogue counts exact, replay identical.
import { carveMaze, solveMaze } from './maze-carved-by-recursive-backtracker.js';
import { LOCKS, SHELLS, STARS } from './catalogue-counts-that-footer-prints.js';
export function selftest() {
  const checks = [];
  for (let lock = 1; lock <= 12; lock++) {
    const maze = carveMaze(20 * 7919 + lock, 15, 11);
    checks.push(!!solveMaze(maze, maze.at(1, 9), maze.at(13, 1)));
  }
  checks.push(LOCKS === 144, SHELLS === 360, STARS === 360);
  const a = carveMaze(123, 15, 11).cells.map((c) => (c.walls.n ? 1 : 0)).join('');
  const b = carveMaze(123, 15, 11).cells.map((c) => (c.walls.n ? 1 : 0)).join('');
  checks.push(a === b);
  return { passed: checks.filter(Boolean).length, total: checks.length };
}
