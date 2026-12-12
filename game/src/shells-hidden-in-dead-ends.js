// Shells hidden in dead ends: wrong turns still pay something.
export function shellCells(maze) {
  return maze.cells.filter((c) => Object.values(c.walls).filter(Boolean).length === 3);
}
