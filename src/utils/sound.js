// Gentle Web Audio API music-box melody & cute UI sound effects

class SoundManager {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
    this.isPlayingMusic = false;
    this.musicTimer = null;
    this.noteIndex = 0;
  }

  ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.3, type = 'sine', volume = 0.08, delay = 0) {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playAcceptClick() {
    if (this.isMuted) return;
    this.playTone(523.25, 0.18, 'triangle', 0.09, 0);
    this.playTone(659.25, 0.22, 'triangle', 0.09, 0.07);
    this.playTone(783.99, 0.28, 'sine', 0.08, 0.14);
  }

  playNoClick() {
    if (this.isMuted) return;
    this.playTone(420, 0.14, 'sine', 0.07, 0);
    this.playTone(340, 0.2, 'sine', 0.06, 0.08);
  }

  playSoftTap() {
    if (this.isMuted) return;
    this.playTone(587.33, 0.12, 'triangle', 0.06, 0);
  }

  playDodge() {
    if (this.isMuted) return;
    this.playTone(480, 0.09, 'triangle', 0.07, 0);
    this.playTone(720, 0.12, 'triangle', 0.07, 0.05);
  }

  playCelebration() {
    if (this.isMuted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.45, 'triangle', 0.09, i * 0.085);
    });
  }

  startMusic() {
    if (this.isPlayingMusic || this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.isPlayingMusic = true;
    // Soft romantic lullaby / music-box progression (Fmaj7 - Em7 - Dm7 - Cmaj7)
    const melody = [
      { f: 523.25, d: 0.9 }, // C5
      { f: 659.25, d: 0.9 }, // E5
      { f: 587.33, d: 0.9 }, // D5
      { f: 440.0, d: 1.1 },  // A4
      { f: 493.88, d: 0.9 }, // B4
      { f: 587.33, d: 0.9 }, // D5
      { f: 523.25, d: 1.0 }, // C5
      { f: 392.0, d: 1.2 },  // G4
      { f: 440.0, d: 0.9 },  // A4
      { f: 523.25, d: 0.9 }, // C5
      { f: 659.25, d: 0.9 }, // E5
      { f: 587.33, d: 1.2 }, // D5
      { f: 523.25, d: 1.0 }, // C5
      { f: 493.88, d: 0.9 }, // B4
      { f: 440.0, d: 1.2 },  // A4
      { f: 392.0, d: 1.3 },  // G4
    ];

    const step = () => {
      if (!this.isPlayingMusic || this.isMuted) return;
      const item = melody[this.noteIndex % melody.length];
      this.playTone(item.f, item.d, 'sine', 0.032, 0);
      if (this.noteIndex % 4 === 0) {
        this.playTone(item.f / 2, 1.5, 'sine', 0.022, 0);
      }
      this.noteIndex += 1;
      this.musicTimer = window.setTimeout(step, 620);
    };

    step();
  }

  stopMusic() {
    this.isPlayingMusic = false;
    if (this.musicTimer) {
      clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.stopMusic();
    } else {
      this.startMusic();
    }
    return this.isMuted;
  }
}

export const sound = new SoundManager();
