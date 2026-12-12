// Route shortcut priced in steps: gate open, 25 not 41.
export function shortcutSaving(before, after) { return Math.max(0, before - after); }
