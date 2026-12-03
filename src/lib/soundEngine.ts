"use client";

export type SoundEffectName =
  | "pop"
  | "squeak"
  | "rustle"
  | "sparkle"
  | "boxOpen"
  | "flowerChime"
  | "celebration"
  | "swipe";

/**
 * Self-contained Web Audio synthesizer tuned for a warm, dreamy collectible
 * toy-box / music-box aesthetic. Respects iOS Safari autoplay restrictions
 * (only creates/resumes AudioContext on user gesture) and never fails on
 * missing external audio files.
 */
class CollectibleSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private enabled = true;
  private unlocked = false;
  private musicTimer: ReturnType<typeof setInterval> | null = null;
  private melodyStep = 0;

  // Dreamy music-box waltz in C major (frequencies in Hz)
  private readonly melodyNotes: Array<number | null> = [
    523.25, // C5
    659.25, // E5
    783.99, // G5
    1046.5, // C6
    987.77, // B5
    783.99, // G5
    659.25, // E5
    null,
    587.33, // D5
    698.46, // F5
    880.0, // A5
    783.99, // G5
    659.25, // E5
    587.33, // D5
    523.25, // C5
    null,
    659.25, // E5
    783.99, // G5
    880.0, // A5
    1046.5, // C6
    880.0, // A5
    783.99, // G5
    698.46, // F5
    659.25, // E5
    587.33, // D5
    659.25, // E5
    783.99, // G5
    659.25, // E5
    523.25, // C5
    null,
    null,
    null,
  ];

  private readonly bassNotes: Array<number | null> = [
    261.63, // C4
    null,
    329.63, // E4
    null,
    246.94, // B3
    null,
    293.66, // D4
    null,
    220.0, // A3
    null,
    261.63, // C4
    null,
    196.0, // G3
    null,
    246.94, // B3
    null,
    174.61, // F3
    null,
    220.0, // A3
    null,
    261.63, // C4
    null,
    196.0, // G3
    null,
    293.66, // D4
    null,
    196.0, // G3
    null,
    261.63, // C4
    null,
    null,
    null,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? 1 : 0;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.14;
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.34;
      this.sfxGain.connect(this.masterGain);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlockAndStartMusic() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.unlocked = true;
    if (this.enabled && !this.musicTimer) {
      this.startMusicLoop();
    }
  }

  public setEnabled(next: boolean) {
    this.enabled = next;
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(next ? 1 : 0, now, 0.04);
    }
    if (next && this.unlocked) {
      this.ensureContext();
      this.startMusicLoop();
    } else if (!next) {
      this.stopMusicLoop();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public pauseForHidden() {
    this.stopMusicLoop();
    if (this.ctx && this.ctx.state === "running") {
      this.ctx.suspend().catch(() => {});
    }
  }

  public resumeFromVisible() {
    if (this.enabled && this.unlocked) {
      this.ensureContext();
      this.startMusicLoop();
    }
  }

  private startMusicLoop() {
    if (this.musicTimer) return;
    this.musicTimer = setInterval(() => {
      if (!this.enabled || !this.ctx || !this.musicGain) return;
      if (this.ctx.state !== "running") return;

      const idx = this.melodyStep % this.melodyNotes.length;
      const melodyFreq = this.melodyNotes[idx];
      const bassFreq = this.bassNotes[idx];
      const now = this.ctx.currentTime;

      if (melodyFreq) {
        this.playMusicBoxNote(melodyFreq, now, 0.85, 0.35);
      }
      if (bassFreq) {
        this.playWarmPadNote(bassFreq, now, 1.1, 0.22);
      }
      this.melodyStep += 1;
    }, 440);
  }

  private stopMusicLoop() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  private playMusicBoxNote(
    freq: number,
    startTime: number,
    duration: number,
    gainPeak: number
  ) {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.value = 0.12;

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(gainPeak, startTime + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(this.musicGain);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + duration + 0.02);
    overtone.stop(startTime + duration + 0.02);
  }

  private playWarmPadNote(
    freq: number,
    startTime: number,
    duration: number,
    gainPeak: number
  ) {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(gainPeak, startTime + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(env);
    env.connect(this.musicGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  public play(name: SoundEffectName, variantIndex = 0) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    this.unlocked = true;
    if (!this.musicTimer) {
      this.startMusicLoop();
    }

    const now = ctx.currentTime;
    switch (name) {
      case "pop":
        this.playPop(ctx, now, 1 + variantIndex * 0.14);
        break;
      case "squeak":
        this.playSqueak(ctx, now);
        break;
      case "rustle":
        this.playRustle(ctx, now);
        break;
      case "sparkle":
        this.playSparkle(ctx, now);
        break;
      case "boxOpen":
        this.playBoxOpen(ctx, now);
        break;
      case "flowerChime":
        this.playFlowerChime(ctx, now, variantIndex);
        break;
      case "celebration":
        this.playCelebration(ctx, now);
        break;
      case "swipe":
        this.playSwipe(ctx, now);
        break;
    }
  }

  private playPop(ctx: AudioContext, now: number, pitchScale = 1) {
    if (!this.sfxGain) return;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(280 * pitchScale, now);
    osc.frequency.exponentialRampToValueAtTime(620 * pitchScale, now + 0.07);
    osc.frequency.exponentialRampToValueAtTime(420 * pitchScale, now + 0.12);

    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.65, now + 0.01);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  private playSqueak(ctx: AudioContext, now: number) {
    if (!this.sfxGain) return;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.06);
    osc.frequency.exponentialRampToValueAtTime(720, now + 0.12);
    osc.frequency.exponentialRampToValueAtTime(1120, now + 0.17);

    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.42, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.21);
  }

  private playRustle(ctx: AudioContext, now: number) {
    if (!this.sfxGain) return;
    const bufferSize = Math.floor(ctx.sampleRate * 0.22);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.45));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(4200, now + 0.18);
    filter.Q.value = 1.6;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.28, now + 0.03);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    noise.connect(filter);
    filter.connect(env);
    env.connect(this.sfxGain);
    noise.start(now);
  }

  private playSparkle(ctx: AudioContext, now: number) {
    if (!this.sfxGain) return;
    const notes = [1046.5, 1318.5, 1567.98, 2093.0];
    notes.forEach((freq, i) => {
      const t = now + i * 0.055;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      env.gain.setValueAtTime(0.001, t);
      env.gain.linearRampToValueAtTime(0.28, t + 0.01);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(env);
      env.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.37);
    });
  }

  private playBoxOpen(ctx: AudioContext, now: number) {
    if (!this.sfxGain) return;
    this.playRustle(ctx, now);
    this.playPop(ctx, now + 0.06, 1.35);
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    chord.forEach((freq, i) => {
      const t = now + 0.12 + i * 0.06;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);
      env.gain.setValueAtTime(0.001, t);
      env.gain.linearRampToValueAtTime(0.32, t + 0.02);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.75);
      osc.connect(env);
      env.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.78);
    });
  }

  private playFlowerChime(ctx: AudioContext, now: number, index: number) {
    if (!this.sfxGain) return;
    const scale = [523.25, 587.33, 659.25, 783.99, 1046.5];
    const base = scale[index % scale.length];
    [base, base * 1.5].forEach((freq, i) => {
      const t = now + i * 0.045;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      env.gain.setValueAtTime(0.001, t);
      env.gain.linearRampToValueAtTime(0.38, t + 0.012);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      osc.connect(env);
      env.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.47);
    });
  }

  private playCelebration(ctx: AudioContext, now: number) {
    if (!this.sfxGain) return;
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    fanfare.forEach((freq, i) => {
      const t = now + i * 0.07;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = i % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, t);
      env.gain.setValueAtTime(0.001, t);
      env.gain.linearRampToValueAtTime(0.32, t + 0.015);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
      osc.connect(env);
      env.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.92);
    });
  }

  private playSwipe(ctx: AudioContext, now: number) {
    if (!this.sfxGain) return;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.08);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.22, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.11);
  }
}

export const soundEngine = new CollectibleSoundEngine();
