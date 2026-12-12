// Three stars per lock: clean, fast, full map.
export function starsFor(run, score) {
  return [run.wrongTurns <= 2, score.total > 8000, score.mapScore > 2000].filter(Boolean).length;
}
