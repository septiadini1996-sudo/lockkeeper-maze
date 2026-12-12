// Ink bleed when the map inks a new cell: edge blooms then settles.
export function inkBleed(progress) { return 1 + Math.sin(progress * Math.PI) * 0.35; }
