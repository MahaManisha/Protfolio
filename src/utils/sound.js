// Web Audio API ambient synth player
class AmbientSoundManager {
  constructor() {
    this.audioCtx = null;
    this.isPlaying = false;
    this.oscillators = [];
    this.gainNode = null;
    this.filterNode = null;
  }

  init() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
    }
  }

  toggle() {
    this.init();
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.play();
      return true;
    }
  }

  play() {
    if (!this.audioCtx) return;

    this.gainNode = this.audioCtx.createGain();
    this.gainNode.gain.setValueAtTime(0.001, this.audioCtx.currentTime);
    this.gainNode.gain.exponentialRampToValueAtTime(0.04, this.audioCtx.currentTime + 3);

    this.filterNode = this.audioCtx.createBiquadFilter();
    this.filterNode.type = 'lowpass';
    this.filterNode.frequency.setValueAtTime(450, this.audioCtx.currentTime);

    // Warm ambient chords: D minor / F Major 7 (D3, A3, F4, C5)
    const freqs = [146.83, 220.0, 349.23, 523.25];

    this.oscillators = freqs.map((freq) => {
      const osc = this.audioCtx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

      // Subtle detune for lush analog warmth
      const detune = (Math.random() - 0.5) * 8;
      osc.detune.setValueAtTime(detune, this.audioCtx.currentTime);

      osc.connect(this.filterNode);
      osc.start();
      return osc;
    });

    this.filterNode.connect(this.gainNode);
    this.gainNode.connect(this.audioCtx.destination);
    this.isPlaying = true;
  }

  stop() {
    if (!this.gainNode || !this.audioCtx) return;
    this.gainNode.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + 1.2);
    setTimeout(() => {
      this.oscillators.forEach(osc => {
        try { osc.stop(); osc.disconnect(); } catch (e) {}
      });
      this.oscillators = [];
      this.isPlaying = false;
    }, 1300);
  }
}

export const soundManager = new AmbientSoundManager();
