// Ice crackle in Wintercut: thin white lines on dark water.
export function iceLines(seed) { return Array.from({ length: 6 }, (_, i) => (seed * (i + 7)) % 40 - 20); }
