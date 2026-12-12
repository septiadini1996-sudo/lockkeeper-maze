// Mirror channels in Glasshouse: left and right swap at the glass.
export function mirrored(dir) { return { east: 'west', west: 'east', north: 'north', south: 'south' }[dir]; }
