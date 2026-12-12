// Locks 37-48, Herongate reach: herons mark false channels.
export const HERONGATE_LOCKS = Array.from({ length: 12 }, (_, i) => ({ lock: 37 + i, reach: 'Herongate', par: 48 + i * 2 }));
