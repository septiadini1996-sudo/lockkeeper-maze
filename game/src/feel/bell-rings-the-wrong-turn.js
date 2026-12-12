// Bell rings the wrong turn in Bellfoundry reach.
export const BELL_NOTES = [392, 330, 262];
export function bellForWrongTurn(count) { return BELL_NOTES[count % BELL_NOTES.length]; }
