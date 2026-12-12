// Tide table rules Saltmarsh: channels open on the hour.
export function tideOpen(hour, gateId) { return (hour + gateId) % 3 !== 0; }
