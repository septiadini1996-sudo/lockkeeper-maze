// Boat heading from the last move, sail swung to match.
export function headingAngle(dir) { return { north: -0.6, east: 0.3, south: 0.6, west: -0.3 }[dir] || 0; }
