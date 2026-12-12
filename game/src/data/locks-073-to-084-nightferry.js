// Locks 73-84, Nightferry reach: lantern light only.
export const NIGHTFERRY_LOCKS = Array.from({ length: 12 }, (_, i) => ({ lock: 73 + i, reach: 'Nightferry', par: 60 + i * 2 }));
