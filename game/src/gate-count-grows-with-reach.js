// Gate count grows with the reach: later water, more decisions.
export function gatesForLock(lock) { return 2 + Math.floor(lock / 36); }
