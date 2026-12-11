let ctx: AudioContext | null = null;

function ac() {
  if (typeof window === "undefined") return null;
  ctx ??= new AudioContext();
  return ctx;
}

function beep(freq: number, dur: number, type: OscillatorType, gain = 0.05, delay = 0) {
  const c = ac();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.value = gain;
  o.connect(g);
  g.connect(c.destination);
  const t = c.currentTime + delay;
  o.start(t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.stop(t + dur + 0.02);
}

export function playCorrect(mute: boolean) {
  if (mute) return;
  beep(523, 0.09, "sine", 0.05, 0);
  beep(784, 0.16, "sine", 0.05, 0.08);
}

export function playWrong(mute: boolean) {
  if (mute) return;
  beep(220, 0.18, "triangle", 0.05, 0);
  beep(174, 0.22, "triangle", 0.04, 0.1);
}

export function playComplete(mute: boolean) {
  if (mute) return;
  [523, 659, 784, 1046].forEach((f, i) => beep(f, 0.14, "sine", 0.045, i * 0.09));
}

export function playClick(mute: boolean) {
  if (mute) return;
  beep(660, 0.04, "square", 0.02, 0);
}

export function playCombo(mute: boolean, combo: number) {
  if (mute) return;
  const base = Math.min(1046, 523 + combo * 45);
  beep(base, 0.07, "sine", 0.04, 0);
  beep(base * 1.25, 0.1, "sine", 0.04, 0.05);
}
