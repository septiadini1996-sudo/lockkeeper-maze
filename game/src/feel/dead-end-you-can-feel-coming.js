// A dead end you can feel coming: reeds thicken, water darkens.
export function deadEndWarning(distance) { return Math.max(0, 1 - distance / 3); }
export const REED_DENSITY_AT_DEAD_END = 9;
