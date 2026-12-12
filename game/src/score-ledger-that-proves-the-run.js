// Score ledger: the run proven in numbers, formula written out.
import { exploredPercent } from './run-state-one-boat-one-clock.js';
export function scoreRun(run) {
  const par = run.solution ? run.solution.length : 60;
  const stepScore = Math.max(0, 6000 - run.steps * 22);
  const timeScore = Math.max(0, 4000 - Math.floor(run.seconds) * 18);
  const mapScore = exploredPercent(run) * 24;
  const wrongPenalty = run.wrongTurns * 180;
  const total = Math.max(0, stepScore + timeScore + mapScore - wrongPenalty);
  const grade = total > 9500 ? 'S' : total > 8000 ? 'A' : total > 6200 ? 'B' : 'C';
  return { par, stepScore, timeScore, mapScore, wrongPenalty, total, grade };
}
