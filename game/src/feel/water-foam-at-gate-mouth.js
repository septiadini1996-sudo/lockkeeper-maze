// Water foam at the gate mouth when it first opens.
export function foamDots(seed) { return Array.from({ length: 10 }, (_, i) => (seed * (i + 5)) % 36 - 18); }
