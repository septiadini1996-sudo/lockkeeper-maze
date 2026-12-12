// Lantern flicker in the dark reach: warm light, never steady.
export function lanternFlicker(time) { return 0.82 + Math.sin(time * 11) * 0.08 + Math.sin(time * 23) * 0.05; }
