// Heron startles from the reeds when the boat passes close.
export function heronFlight(time) { return { x: Math.sin(time) * 30, y: -Math.abs(Math.sin(time * 2)) * 26 }; }
