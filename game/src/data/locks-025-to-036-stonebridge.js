// Locks 25-36, Stonebridge reach: low bridges force detours.
export const STONEBRIDGE_LOCKS = Array.from({ length: 12 }, (_, i) => ({ lock: 25 + i, reach: 'Stonebridge', par: 44 + i * 2 }));
