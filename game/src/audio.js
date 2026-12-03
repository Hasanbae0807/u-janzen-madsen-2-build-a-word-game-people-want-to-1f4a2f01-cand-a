// One short synth note: the whole soundtrack is WebAudio oscillators, no
// audio files. Never throws: a suspended or missing AudioContext is silent.
function tone(freq, dur, type, vol, when) {
  try {
    if (!window.__rcAudio) return;
    const ctx = window.__rcAudio;
    if (ctx.state === 'suspended') return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol || 0.12, ctx.currentTime + (when || 0));
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (when || 0) + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + (when || 0));
    osc.stop(ctx.currentTime + (when || 0) + dur + 0.02);
  } catch (e) {
    // Sound is garnish: a failure here must never break the game.
  }
}

// Lazily create the shared AudioContext on the first user gesture.
function ensureAudio() {
  try {
    if (!window.__rcAudio) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) window.__rcAudio = new AC();
    }
    if (window.__rcAudio && window.__rcAudio.state === 'suspended') {
      const resumed = window.__rcAudio.resume();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
    }
  } catch (e) {
    // No audio on this browser: the game stays silent and playable.
  }
}

// The named sound effects, each a tiny phrase of tones.
const sfx = {
  muted: false,
  click() { if (!this.muted) tone(620, 0.06, 'triangle', 0.08); },
  grow() {
    if (this.muted) return;
    tone(523, 0.09, 'sine', 0.12);
    tone(784, 0.12, 'sine', 0.12, 0.07);
  },
  wrong() {
    if (this.muted) return;
    tone(220, 0.16, 'sawtooth', 0.08);
    tone(147, 0.22, 'sawtooth', 0.08, 0.1);
  },
  lock() { if (!this.muted) tone(440, 0.07, 'triangle', 0.09); },
  shift() {
    if (!this.muted) {
      tone(392, 0.08, 'triangle', 0.1);
      tone(587, 0.1, 'triangle', 0.1, 0.06);
    }
  },
  clear() {
    if (this.muted) return;
    tone(523, 0.1, 'sine', 0.12);
    tone(659, 0.1, 'sine', 0.12, 0.09);
    tone(784, 0.18, 'sine', 0.12, 0.18);
  },
  win() {
    if (this.muted) return;
    const notes = [523, 659, 784, 1047];
    notes.forEach((f, i) => tone(f, 0.16, 'sine', 0.12, i * 0.11));
  },
  lose() {
    if (this.muted) return;
    tone(330, 0.2, 'sine', 0.1);
    tone(262, 0.3, 'sine', 0.1, 0.16);
  },
};
