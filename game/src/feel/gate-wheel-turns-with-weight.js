// Gate wheel turns with weight: slow start, heavy middle, settle.
export function wheelAngle(progress) { return progress * progress * (3 - 2 * progress) * Math.PI * 2; }
