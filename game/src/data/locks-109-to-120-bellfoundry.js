// Locks 109-120, Bellfoundry reach: bells ring the wrong turn.
export const BELLFOUNDRY_LOCKS = Array.from({ length: 12 }, (_, i) => ({ lock: 109 + i, reach: 'Bellfoundry', par: 72 + i * 2 }));
