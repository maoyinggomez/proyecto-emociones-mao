// Sintetizador sutil de pulsos neuro-acústicos usando Web Audio API (sin archivos externos)
let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

const EMOTION_FREQS = {
  alegria: [523.25, 659.25],    // brillante ascendente
  rabia: [220, 233.08],         // pulso tenso grave
  compasion: [396, 528],        // cálido armónico
  simpatia: [440, 554.37],      // amable mayor
  orgullo: [349.23, 523.25],    // quinta firme
  miedo: [277.18, 311.13],      // alerta breve
  tristeza: [293.66, 349.23],   // menor introspectivo
  gratitud: [329.63, 493.88],   // sereno equilibrado
};

export function playActivationChime(emotionId, enabled = true) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const [f1, f2] = EMOTION_FREQS[emotionId] || [392, 523.25];
  const now = ctx.currentTime;

  [f1, f2].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + idx * 0.08);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.01, now + idx * 0.08 + 0.55);

    gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
    gain.gain.linearRampToValueAtTime(0.042, now + idx * 0.08 + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.85);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + idx * 0.08);
    osc.stop(now + idx * 0.08 + 0.9);
  });
}
