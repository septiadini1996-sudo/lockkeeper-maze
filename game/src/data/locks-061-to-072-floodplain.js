// Locks 61-72, Floodplain reach: water rises behind you.
export const FLOODPLAIN_LOCKS = Array.from({ length: 12 }, (_, i) => ({ lock: 61 + i, reach: 'Floodplain', par: 56 + i * 2 }));
