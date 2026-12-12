// Twelve maze types: each changes what a good route means.
export const MAZE_TYPES = [
  'open-channel', 'twin-gate', 'dead-end-ledger', 'rising-water',
  'lantern-dark', 'mirror-reach', 'tide-table', 'bell-warning',
  'ice-narrow', 'shell-run', 'star-par', 'keeper-trial',
].map((name, i) => ({ id: i + 1, name, par: 40 + i * 6 }));
