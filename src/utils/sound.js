// Modulo audio leggero basato su Web Audio API (nessun file esterno)
let audioCtx = null;

function getContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  return audioCtx;
}

export async function ensureAudioReady() {
  const ctx = getContext();
  if (!ctx) return null;
  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      // ignore: browser may block until user gesture
    }
  }
  return ctx;
}

export function playTone(value, maxValue = 100, options = {}) {
  const { type = 'compare', enabled = true } = options;
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx || ctx.state === 'suspended') return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  // Frequenza proporzionale al valore (più alto = suono più acuto)
  const ratio = Math.max(0, Math.min(1, value / Math.max(1, maxValue)));
  const minFreq = 180;
  const maxFreq = 900;
  const freq = minFreq + ratio * (maxFreq - minFreq);

  osc.type = type === 'swap' ? 'square' : 'sine';
  osc.frequency.setValueAtTime(freq, now);

  const volume = type === 'swap' ? 0.045 : 0.03;
  const duration = type === 'swap' ? 0.06 : 0.04;

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.01);
}

export function closeAudio() {
  if (audioCtx) {
    try {
      audioCtx.close();
    } catch {
      // ignore
    }
    audioCtx = null;
  }
}
