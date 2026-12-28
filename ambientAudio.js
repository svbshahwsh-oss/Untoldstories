/**
 * Gentle Web Audio API ambient pad generator.
 * - Never autoplays; only starts after an explicit user toggle gesture.
 * - Zero external audio files needed, so it loads instantaneously and reliably.
 */

class AmbientSoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.nodes = [];
    this.isPlaying = false;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.Q.value = 0.7;

    filter.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    // Warm A-minor 9th suspended cinematic drone
    const freqs = [110, 164.81, 220, 261.63];
    this.nodes = freqs.map((freq, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      osc.detune.value = (idx - 1.5) * 4;

      const oscGain = this.ctx.createGain();
      oscGain.gain.value = idx === 0 ? 0.22 : 0.08;

      const lfo = this.ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.08 + idx * 0.03;

      const lfoGain = this.ctx.createGain();
      lfoGain.gain.value = 0.025;

      lfo.connect(lfoGain);
      lfoGain.connect(oscGain.gain);

      osc.connect(oscGain);
      oscGain.connect(filter);

      osc.start();
      lfo.start();

      return { osc, lfo };
    });
  }

  async toggle() {
    this.init();
    if (!this.ctx || !this.masterGain) return false;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    if (!this.isPlaying) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.065, now + 2.2);
      this.isPlaying = true;
    } else {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
      this.isPlaying = false;
    }

    return this.isPlaying;
  }

  stop() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    this.isPlaying = false;
  }
}

export const ambientSound = new AmbientSoundEngine();
