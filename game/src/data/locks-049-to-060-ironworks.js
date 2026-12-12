// Locks 49-60, Ironworks reach: rusted gates open halfway.
export const IRONWORKS_LOCKS = Array.from({ length: 12 }, (_, i) => ({ lock: 49 + i, reach: 'Ironworks', par: 52 + i * 2 }));
