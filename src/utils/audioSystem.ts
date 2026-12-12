import { birthdayConfig } from '../data/birthdayConfig';

// Audio playback and sound effects engine
// Uses HTMLAudioElement for the background track and Web Audio API for subtle UI SFX

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private volume: number = 0.6;
  private masterGain: GainNode | null = null;
  private isAmbientPlaying: boolean = false;
  private customAudio: HTMLAudioElement | null = null;
  private listeners: Set<() => void> = new Set();

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((listener) => listener());
  }

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  private ensureAudioElement(): HTMLAudioElement {
    if (!this.customAudio) {
      const audio = new Audio(birthdayConfig.audio.src);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = this.volume;
      audio.muted = this.isMuted;
      audio.addEventListener('play', () => {
        this.isAmbientPlaying = true;
        this.notify();
      });
      audio.addEventListener('pause', () => {
        this.isAmbientPlaying = false;
        this.notify();
      });
      this.customAudio = audio;
    }
    return this.customAudio;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain) {
      this.masterGain.gain.value = muted ? 0 : this.volume;
    }
    if (this.customAudio) {
      this.customAudio.muted = muted;
    }
    this.notify();
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public setVolume(vol: number) {
    const clamped = Math.max(0, Math.min(1, vol));
    this.volume = clamped;
    if (this.masterGain) {
      this.masterGain.gain.value = this.isMuted ? 0 : clamped;
    }
    if (this.customAudio) {
      this.customAudio.volume = clamped;
    }
    this.notify();
  }

  public getVolume(): number {
    return this.volume;
  }

  // Futuristic UI click
  public playClick(pitch: number = 880) {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx || !this.masterGain) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(pitch, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.4, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch {
      // Audio autoplay policy fallback
    }
  }

  // Warp / Transmission whoosh transition
  public playWarp() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx || !this.masterGain) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(80, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.8);
      osc.frequency.exponentialRampToValueAtTime(220, this.ctx.currentTime + 1.2);

      gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.25, this.ctx.currentTime + 0.6);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 1.2);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      osc.stop(this.ctx.currentTime + 1.2);
    } catch {
      // Audio autoplay policy fallback
    }
  }

  // Star glimmer / wish discovery chime
  public playStarChime(freqMultiplier: number = 1) {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx || !this.masterGain) return;

      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq * freqMultiplier, this.ctx.currentTime + idx * 0.06);

        gain.gain.setValueAtTime(0.001, this.ctx.currentTime + idx * 0.06);
        gain.gain.linearRampToValueAtTime(0.12, this.ctx.currentTime + idx * 0.06 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + idx * 0.06 + 0.6);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(this.ctx.currentTime + idx * 0.06);
        osc.stop(this.ctx.currentTime + idx * 0.06 + 0.6);
      });
    } catch {
      // Audio autoplay policy fallback
    }
  }

  // Achievement unlock fanfare
  public playFanfare() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx || !this.masterGain) return;

      const chords = [
        { f: 440, t: 0 },
        { f: 554.37, t: 0.12 },
        { f: 659.25, t: 0.24 },
        { f: 880, t: 0.36 },
      ];

      chords.forEach(({ f, t }) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, this.ctx.currentTime + t);

        gain.gain.setValueAtTime(0.15, this.ctx.currentTime + t);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + t + 0.8);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(this.ctx.currentTime + t);
        osc.stop(this.ctx.currentTime + t + 0.8);
      });
    } catch {
      // Audio autoplay policy fallback
    }
  }

  // Fireworks celebration crackle
  public playFirework() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx || !this.masterGain) return;

      // Burst thud
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(160, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(35, this.ctx.currentTime + 0.35);

      gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.35);
    } catch {
      // Audio autoplay policy fallback
    }
  }

  private wasPlayingBeforeMedia: boolean = false;

  public pauseForMedia() {
    this.wasPlayingBeforeMedia = this.isAmbientPlaying;
    if (this.isAmbientPlaying) {
      this.stopAmbientSoundtrack();
    }
  }

  public resumeAfterMedia() {
    if (this.wasPlayingBeforeMedia) {
      this.startAmbientSoundtrack();
    }
  }

  // Background Soundtrack Player
  public startAmbientSoundtrack() {
    if (this.isAmbientPlaying) return;
    try {
      const audio = this.ensureAudioElement();
      audio.volume = this.volume;
      audio.muted = this.isMuted;
      this.isAmbientPlaying = true;
      this.notify();

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Browser blocked autoplay before user interaction
          this.isAmbientPlaying = false;
          this.notify();
        });
      }
    } catch {
      this.isAmbientPlaying = false;
      this.notify();
    }
  }

  public stopAmbientSoundtrack() {
    this.isAmbientPlaying = false;
    if (this.customAudio) {
      this.customAudio.pause();
    }
    this.notify();
  }

  public toggleAmbientSoundtrack(): boolean {
    if (this.isAmbientPlaying) {
      this.stopAmbientSoundtrack();
      return false;
    } else {
      this.startAmbientSoundtrack();
      return true;
    }
  }

  public isPlaying(): boolean {
    return this.isAmbientPlaying;
  }
}

export const soundEngine = new SoundEngine();

