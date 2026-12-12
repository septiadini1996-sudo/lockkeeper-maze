// Water rises behind the boat: every wrong turn brings it closer.
export function riseWater(run, tiles) { run.waterBehind = Math.max(1, run.waterBehind - tiles); return run.waterBehind; }
export const WRONG_TURN_COST = 3;
