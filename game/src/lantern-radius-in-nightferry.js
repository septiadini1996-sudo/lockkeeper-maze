// Lantern radius in Nightferry: two cells of warm light.
export const LANTERN_RADIUS = 2;
export function litByLantern(boat, cell) {
  return Math.abs(boat.x - cell.x) + Math.abs(boat.y - cell.y) <= LANTERN_RADIUS;
}
