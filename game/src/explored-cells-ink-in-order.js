// Explored cells ink in order sailed, oldest palest.
export function inkShade(age) { return Math.max(0.35, 1 - age * 0.01); }
