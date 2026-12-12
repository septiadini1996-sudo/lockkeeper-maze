// Locks 1-12, Millpond reach: wide water, first gates.
export const MILLPOND_LOCKS = Array.from({ length: 12 }, (_, i) => ({ lock: i + 1, reach: 'Millpond', par: 34 + i * 2 }));
