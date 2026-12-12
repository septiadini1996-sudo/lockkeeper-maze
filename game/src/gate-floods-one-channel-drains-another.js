// A gate floods one channel and drains another: the route redraws.
export function gateEffect(gate) { return gate.open ? { flood: 4, drain: 0 } : { flood: 0, drain: 2 }; }
