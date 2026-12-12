// Locks 85-96, Glasshouse reach: mirrored channels. Lock 85 is the cover run.
export const GLASSHOUSE_LOCKS = Array.from({ length: 12 }, (_, i) => ({ lock: 85 + i, reach: 'Glasshouse', par: 64 + i * 2 }));
