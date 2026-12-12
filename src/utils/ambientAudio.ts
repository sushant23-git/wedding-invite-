/**
 * Gentle procedural Web Audio synthesizer playing a warm royal harp/piano
 * arpeggio progression so ambient music works reliably without external audio files.
 */
class AmbientWeddingAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private isPlaying = false;
  private step = 0;

  // Warm Fmaj7 -> Dm9 -> Bbmaj7 -> C6sus4 progression in Hz
  private readonly chords: number[][] = [
    [174.61, 220.0, 261.63, 329.63, 392.0, 523.25],
    [146.83, 220.0, 261.63, 329.63, 440.0, 523.25],
    [116.54, 174.61, 220.0, 293.66, 349.23, 440.0],
    [130.81, 196.0, 261.63, 293.66, 392.0, 440.0],
  ];

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  public start(): void {
    if (this.isPlaying) return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
    this.masterGain.gain.exponentialRampToValueAtTime(
      0.18,
      this.ctx.currentTime + 1.2
    );
    this.masterGain.connect(this.ctx.destination);

    this.isPlaying = true;
    this.playStep();
    this.timerId = window.setInterval(() => this.playStep(), 680);
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(this.masterGain.gain.value, 0.001),
        now
      );
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    }
  }

  private playStep(): void {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;

    const chordIndex = Math.floor(this.step / 6) % this.chords.length;
    const noteIndex = this.step % 6;
    const freq = this.chords[chordIndex][noteIndex];
    this.step += 1;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const subOsc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const noteGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    subOsc.type = 'triangle';
    subOsc.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.28, now + 0.06);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.4);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.05, now);

    osc.connect(filter);
    subOsc.connect(subGain);
    subGain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + 2.5);
    subOsc.stop(now + 2.5);
  }
}

export const ambientAudio = new AmbientWeddingAudio();
