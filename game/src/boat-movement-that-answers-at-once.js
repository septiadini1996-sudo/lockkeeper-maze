// Boat movement: arrows/WASD answer at once, wrong turns cost water.
import { DIRS } from './maze-carved-by-recursive-backtracker.js';
export function tryMove(run, dirName) {
  const dir = DIRS.find((d) => d.name === dirName);
  const cell = run.maze.at(run.boat.x, run.boat.y);
  if (!dir || cell.walls[dir.wall]) {
    run.wrongTurns += 1;
    run.waterBehind = Math.max(1, run.waterBehind - 3);
    run.message = `DEAD END: the water came 3 tiles closer`;
    return false;
  }
  run.boat.x += dir.dx;
  run.boat.y += dir.dy;
  run.boat.dir = dirName;
  run.steps += 1;
  run.explored.add(run.boat.y * run.maze.cols + run.boat.x);
  // Explore neighbours too: the map inks what the lantern sees.
  for (const d of DIRS) {
    const n = run.maze.at(run.boat.x + d.dx, run.boat.y + d.dy);
    if (n) run.explored.add(n.y * run.maze.cols + n.x);
  }
  if (run.boat.x === run.goal.x && run.boat.y === run.goal.y) run.finished = true;
  run.message = '';
  return true;
}
export function toggleNearestGate(run) {
  let best = null, bestDist = 99;
  for (const gate of run.gates) {
    const dist = Math.abs(gate.cell.x - run.boat.x) + Math.abs(gate.cell.y - run.boat.y);
    if (dist < bestDist) { bestDist = dist; best = gate; }
  }
  if (best && bestDist <= 2) {
    best.open = !best.open;
    run.waterBehind += best.open ? 4 : -2;
    run.message = best.open
      ? `GATE ${best.id} OPEN: route redrawn, water 4 tiles farther`
      : `GATE ${best.id} SHUT: channel drained`;
    return best;
  }
  run.message = 'No gate within reach: sail closer';
  return null;
}
