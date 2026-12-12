// Rough edges, never ruler-straight: ink on paper, hand-drawn.
export function roughOffset(seed, i) { return ((seed * (i + 3) * 37) % 5) - 2; }
