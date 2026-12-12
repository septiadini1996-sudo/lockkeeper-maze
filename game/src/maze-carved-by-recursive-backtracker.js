// Maze carving: recursive backtracker on a cell grid, seeded and proven solvable.
import { makeRandom, shuffle } from './seeded-random-that-replays-identically.js';
export const DIRS = [
  { name: 'north', dx: 0, dy: -1, wall: 'n', opposite: 's' },
  { name: 'east', dx: 1, dy: 0, wall: 'e', opposite: 'w' },
  { name: 'south', dx: 0, dy: 1, wall: 's', opposite: 'n' },
  { name: 'west', dx: -1, dy: 0, wall: 'w', opposite: 'e' },
];
export function carveMaze(seed, cols, rows) {
  const random = makeRandom(seed);
  const cells = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    cells.push({ x, y, walls: { n: true, e: true, s: true, w: true }, seen: false });
  }
  const at = (x, y) => (x < 0 || y < 0 || x >= cols || y >= rows) ? null : cells[y * cols + x];
  const stack = [at(0, rows - 1)];
  stack[0].seen = true;
  while (stack.length) {
    const cell = stack[stack.length - 1];
    const options = shuffle(random, DIRS).filter((d) => {
      const next = at(cell.x + d.dx, cell.y + d.dy);
      return next && !next.seen;
    });
    if (!options.length) { stack.pop(); continue; }
    const dir = options[0];
    const next = at(cell.x + dir.dx, cell.y + dir.dy);
    cell.walls[dir.wall] = false;
    next.walls[dir.opposite] = false;
    next.seen = true;
    stack.push(next);
  }
  // Knock a few loops so gates have somewhere meaningful to redraw.
  for (let i = 0; i < cols; i++) {
    const cell = at(Math.floor(random() * (cols - 1)), Math.floor(random() * rows));
    const next = at(cell.x + 1, cell.y);
    if (next) { cell.walls.e = false; next.walls.w = false; }
  }
  return { cols, rows, cells, at };
}
export function solveMaze(maze, start, goal) {
  const key = (c) => c.y * maze.cols + c.x;
  const prev = new Map([[key(start), null]]);
  const queue = [start];
  while (queue.length) {
    const cell = queue.shift();
    if (cell === goal) break;
    for (const dir of DIRS) {
      if (cell.walls[dir.wall]) continue;
      const next = maze.at(cell.x + dir.dx, cell.y + dir.dy);
      if (next && !prev.has(key(next))) { prev.set(key(next), cell); queue.push(next); }
    }
  }
  if (!prev.has(key(goal))) return null;
  const path = [];
  let cell = goal;
  while (cell) { path.unshift(cell); cell = prev.get(key(cell)); }
  return path;
}
