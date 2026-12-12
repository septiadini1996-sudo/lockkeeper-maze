// Locks 133-144, Highwater reach: every gate redraws the map.
export const HIGHWATER_LOCKS = Array.from({ length: 12 }, (_, i) => ({ lock: 133 + i, reach: 'Highwater', par: 80 + i * 2 }));
