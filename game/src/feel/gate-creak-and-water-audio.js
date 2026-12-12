// Audio: gate creak, water lap, finish bell. All synthesized, no files.
let ctx = null;
function audio() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  return ctx;
}
function tone(freq, dur, type = 'sine', gain = 0.08, slide = 0) {
  try {
    const ac = audio();
    const osc = ac.createOscillator();
    const amp = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ac.currentTime);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), ac.currentTime + dur);
    amp.gain.setValueAtTime(gain, ac.currentTime);
    amp.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
    osc.connect(amp).connect(ac.destination);
    osc.start(); osc.stop(ac.currentTime + dur);
  } catch { /* audio is decoration, never a blocker */ }
}
export const sfx = {
  move: () => tone(220, 0.12, 'sine', 0.04, -60),
  bump: () => tone(90, 0.22, 'triangle', 0.12, -40),
  gate: () => { tone(140, 0.5, 'sawtooth', 0.05, 90); tone(320, 0.4, 'sine', 0.05, 120); },
  shell: () => tone(880, 0.18, 'sine', 0.07, 220),
  finish: () => { tone(523, 0.5); setTimeout(() => tone(659, 0.5), 140); setTimeout(() => tone(784, 0.8), 280); },
};
