// Reach list on the menu: twelve reaches, each harder for a reason.
import { REACHES } from '../data/twelve-reaches-each-harder-for-a-reason.js';
export function reachLines() { return REACHES.map((r, i) => `${i + 1}. ${r.name} — ${r.reason}`); }
