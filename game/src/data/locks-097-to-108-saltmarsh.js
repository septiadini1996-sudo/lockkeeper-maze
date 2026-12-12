// Locks 97-108, Saltmarsh reach: tide tables rule the route.
export const SALTMARSH_LOCKS = Array.from({ length: 12 }, (_, i) => ({ lock: 97 + i, reach: 'Saltmarsh', par: 68 + i * 2 }));
