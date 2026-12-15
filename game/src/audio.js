// Tiny WebAudio chimes — no audio files needed.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensure() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = "sine", gain = 0.12) {
  if (muted) return;
  const ac = ensure();
  const osc = ac.createOscillator();
  const env = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  env.gain.setValueAtTime(gain, ac.currentTime + start);
  env.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + start + dur);
  osc.connect(env).connect(ac.destination);
  osc.start(ac.currentTime + start);
  osc.stop(ac.currentTime + start + dur + 0.02);
}

export const sfx = {
  found(streak) {
    const base = 660 + Math.min(streak, 8) * 55;
    tone(base, 0, 0.16, "sine", 0.14);
    tone(base * 1.5, 0.07, 0.22, "sine", 0.12);
  },
  miss() { tone(180, 0, 0.18, "triangle", 0.1); tone(140, 0.08, 0.2, "triangle", 0.08); },
  hint() { tone(1180, 0, 0.3, "sine", 0.07); tone(1560, 0.12, 0.35, "sine", 0.06); },
  click() { tone(520, 0, 0.07, "triangle", 0.06); },
  win() { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.4, "sine", 0.12)); },
  trophy() { [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * 0.09, 0.35, "triangle", 0.13)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.35, "triangle", 0.1)); },
};
