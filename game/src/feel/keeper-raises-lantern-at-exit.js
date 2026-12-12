// Keeper raises the lantern at the exit: finish that lands.
export function lanternRaise(progress) { return Math.min(1, progress * 2) * 18; }
