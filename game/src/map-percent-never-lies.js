// Map percent never lies: explored over total, rounded down.
export function mapPercent(explored, total) { return Math.floor(100 * explored / total); }
