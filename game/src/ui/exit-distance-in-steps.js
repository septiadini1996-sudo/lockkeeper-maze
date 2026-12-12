// Exit distance in steps, recomputed after every gate.
import { solveMaze } from '../maze-carved-by-recursive-backtracker.js';
export function exitDistance(run) {
  const path = solveMaze(run.maze, run.maze.at(run.boat.x, run.boat.y), run.goal);
  return path ? path.length - 1 : -1;
}
