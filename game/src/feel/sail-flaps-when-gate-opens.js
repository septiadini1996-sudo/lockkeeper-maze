// Sail flaps when a gate opens and water rushes through.
export function sailFlap(time, gatePulse) { return Math.sin(time * 9) * gatePulse * 6; }
