// The map inks what the lantern sees: boat cell plus neighbours.
export function inkAround(run) {
  const { maze, boat } = run;
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const c = maze.at(boat.x + dx, boat.y + dy);
    if (c) run.explored.add(c.y * maze.cols + c.x);
  }
}
