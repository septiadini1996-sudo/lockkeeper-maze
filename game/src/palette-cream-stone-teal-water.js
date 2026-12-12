// Palette: cream stone walls, teal water, dark brown ink on cream paper.
export const PALETTE = {
  wallTop: '#f3e3bd', wallLeft: '#e2c491', wallRight: '#cda96e',
  water: '#1d7a7d', waterDeep: '#14565e', waterLight: '#39a7a5',
  paper: '#fff6df', ink: '#3a2a18', teal: '#0f5f63', gold: '#d9a441',
  red: '#c0392b', green: '#2e8b57', boat: '#8a5a2b', sail: '#fff2cf',
};
export function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, (n >> 16) + amount));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amount));
  const b = Math.max(0, Math.min(255, (n & 255) + amount));
  return `rgb(${r},${g},${b})`;
}
