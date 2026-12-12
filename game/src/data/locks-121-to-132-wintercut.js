// Locks 121-132, Wintercut reach: ice narrows every channel.
export const WINTERCUT_LOCKS = Array.from({ length: 12 }, (_, i) => ({ lock: 121 + i, reach: 'Wintercut', par: 76 + i * 2 }));
