// Water lap under the hull: a soft two-beat loop while sailing.
export function waterLap(time) { return Math.sin(time * 2.1) * 0.5 + Math.sin(time * 3.7) * 0.3; }
export const LAP_PERIOD = 2.9;
