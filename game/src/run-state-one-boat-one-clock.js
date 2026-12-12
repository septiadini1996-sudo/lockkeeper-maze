// Run state: one boat, one clock, steps and wrong turns counted honestly.
import { carveMaze, solveMaze } from './maze-carved-by-recursive-backtracker.js';
export function newRun(seed, lockNumber) {
  const cols = 15, rows = 11;
  const maze = carveMaze(seed * 7919 + lockNumber, cols, rows);
  const start = maze.at(1, rows - 2);
  const goal = maze.at(cols - 2, 1);
  const solution = solveMaze(maze, start, goal);
  const gates = [];
  if (solution) {
    for (let i = 4; i < solution.length - 3; i += 5) {
      gates.push({ cell: solution[i], open: i % 10 === 4, id: gates.length + 1 });
    }
  }
  return {
    seed, lockNumber, maze, start, goal, solution,
    boat: { x: start.x, y: start.y, px: start.x, py: start.y, dir: 'east' },
    steps: 0, wrongTurns: 0, seconds: 0, gates,
    explored: new Set([start.y * cols + start.x]),
    shells: 0, tools: ['winch', 'lantern', 'sounder'],
    waterBehind: 14, finished: false, message: '',
  };
}
export function exploredPercent(run) {
  return Math.round(100 * run.explored.size / (run.maze.cols * run.maze.rows));
}
export function formatClock(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds - m * 60;
  return `${m}:${s.toFixed(1).padStart(4, '0')}`;
}
