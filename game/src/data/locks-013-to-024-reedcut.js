// Locks 13-24, Reedcut reach: reeds hide the far bank.
export const REEDCUT_LOCKS = Array.from({ length: 12 }, (_, i) => ({ lock: 13 + i, reach: 'Reedcut', par: 40 + i * 2 }));
