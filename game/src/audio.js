// Synthesised sound only — no audio files. A little ladder of chimes
// climbs with your streak; wrong guesses thud; clearing a scene
// plays a short fanfare.
let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = "sine", gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}

const LADDER = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];

export const sfx = {
  unlock() { ensure(); },
  toggleMute() { muted = !muted; return muted; },
  get muted() { return muted; },
  found(streak) {
    const note = LADDER[Math.min(streak, LADDER.length - 1)];
    tone(note, 0, 0.32, "triangle", 0.2);
    tone(note * 2, 0.05, 0.22, "sine", 0.08);
  },
  wrong() {
    tone(146.83, 0, 0.22, "square", 0.07);
    tone(110, 0.04, 0.26, "sine", 0.14);
  },
  hint() {
    tone(1567.98, 0, 0.18, "sine", 0.1);
    tone(2093, 0.12, 0.24, "sine", 0.09);
  },
  tick() { tone(1046.5, 0, 0.07, "sine", 0.05); },
  clear() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.13, 0.5, "triangle", 0.18));
    tone(1318.51, 0.55, 0.7, "triangle", 0.16);
  },
  fail() {
    [392, 329.63, 261.63].forEach((f, i) => tone(f, i * 0.18, 0.45, "triangle", 0.14));
  },
};
