// Boat lean into the turn: hull tilts toward the new heading.
export function leanFor(dir) { return { north: -0.06, south: 0.06, east: 0.1, west: -0.1 }[dir] || 0; }
