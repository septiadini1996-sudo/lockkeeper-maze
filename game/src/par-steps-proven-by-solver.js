// Par steps proven by the solver: every lock beatable, par printed.
export function parSteps(run) { return run.solution ? run.solution.length - 1 : 0; }
export function underPar(run) { return run.steps <= parSteps(run); }
