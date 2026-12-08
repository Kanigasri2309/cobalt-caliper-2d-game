/**
 * COBALT CALIPER - Original Web Audio Music & SFX Engine
 * Synthesizes seamless looping background tracks per mood and responsive SFX
 * offline with zero network requests or CORS errors.
 */
(function (global) {
  "use strict";

  const AudioCtx = global.AudioContext || global.webkitAudioContext;

  const TRACKS = {
    menu: {
      tempo: 88,
      wave: "sine",
      bassWave: "triangle",
      arp: [220, 261.63, 329.63, 392, 329.63, 293.66, 261.63, 329.63],
      bass: [110, 0, 110, 0, 98, 0, 130.81, 0],
      drums: false,
    },
    level1: {
      tempo: 100,
      wave: "triangle",
      bassWave: "sine",
      arp: [261.63, 329.63, 392, 523.25, 392, 329.63, 293.66, 392],
      bass: [130.81, 0, 130.81, 0, 146.83, 0, 196.0, 0],
      drums: true,
      kickPattern: [1, 0, 0, 0, 1, 0, 0, 0],
      hatPattern: [0, 0, 1, 0, 0, 0, 1, 0],
    },
    level2: {
      tempo: 112,
      wave: "triangle",
      bassWave: "sawtooth",
      arp: [220, 261.63, 329.63, 293.66, 220, 329.63, 392, 440],
      bass: [110, 110, 0, 110, 98, 98, 0, 130.81],
      drums: true,
      kickPattern: [1, 0, 0, 1, 1, 0, 1, 0],
      hatPattern: [0, 1, 0, 1, 0, 1, 0, 1],
    },
    level3: {
      tempo: 120,
      wave: "sine",
      bassWave: "triangle",
      arp: [329.63, 392, 493.88, 659.25, 587.33, 493.88, 392, 440],
      bass: [164.81, 0, 164.81, 0, 146.83, 0, 196, 0],
      drums: true,
      kickPattern: [1, 0, 1, 0, 1, 0, 0, 1],
      hatPattern: [1, 1, 0, 1, 1, 1, 0, 1],
    },
    level4: {
      tempo: 132,
      wave: "sawtooth",
      bassWave: "sawtooth",
      arp: [185, 277.18, 370, 277.18, 220, 329.63, 440, 329.63],
      bass: [92.5, 92.5, 110, 92.5, 110, 110, 123.47, 110],
      drums: true,
      kickPattern: [1, 0, 1, 0, 1, 0, 1, 1],
      hatPattern: [1, 1, 1, 1, 1, 1, 1, 1],
    },
    level5: {
      tempo: 142,
      wave: "sawtooth",
      bassWave: "square",
      arp: [196, 293.66, 392, 587.33, 466.16, 392, 349.23, 523.25],
      bass: [98, 98, 130.81, 98, 116.54, 116.54, 146.83, 130.81],
      drums: true,
      kickPattern: [1, 0, 1, 1, 1, 0, 1, 0],
      hatPattern: [1, 1, 1, 1, 1, 1, 1, 1],
    },
    victory: {
      tempo: 118,
      wave: "triangle",
      bassWave: "sine",
      arp: [523.25, 659.25, 783.99, 1046.5, 783.99, 880, 987.77, 1046.5],
      bass: [130.81, 0, 196, 0, 174.61, 0, 196, 0],
      drums: true,
      kickPattern: [1, 0, 0, 0, 1, 0, 1, 0],
      hatPattern: [0, 1, 0, 1, 0, 1, 0, 1],
    },
    gameover: {
      tempo: 76,
      wave: "sine",
      bassWave: "sine",
      arp: [261.63, 246.94, 220, 196, 174.61, 0, 196, 0],
      bass: [65.41, 0, 65.41, 0, 58.27, 0, 55.0, 0],
      drums: false,
    },
  };

  class CobaltAudio {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.musicGain = null;
      this.sfxGain = null;
      this.noiseBuffer = null;

      this.musicVolume = 0.7;
      this.sfxVolume = 0.85;
      this.muted = false;

      this.currentTrackName = null;
      this.schedulerTimer = null;
      this.nextNoteTime = 0;
      this.stepIndex = 0;
      this.lastMoveSoundAt = 0;
      this.lastClampTickAt = 0;
    }

    initFromSettings(settings) {
      this.musicVolume = typeof settings.musicVolume === "number" ? settings.musicVolume : 0.7;
      this.sfxVolume = typeof settings.sfxVolume === "number" ? settings.sfxVolume : 0.85;
      this.muted = Boolean(settings.muted);
      this._applyGains();
    }

    unlock() {
      if (!AudioCtx) return false;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.musicGain = this.ctx.createGain();
        this.sfxGain = this.ctx.createGain();

        this.musicGain.connect(this.masterGain);
        this.sfxGain.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);

        this.noiseBuffer = this._createNoiseBuffer();
        this._applyGains();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      if (this.currentTrackName && !this.schedulerTimer) {
        this._startScheduler();
      }
      return true;
    }

    _createNoiseBuffer() {
      if (!this.ctx) return null;
      const len = this.ctx.sampleRate * 0.4;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return buf;
    }

    _applyGains() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 1, now, 0.02);
      this.musicGain.gain.setTargetAtTime(this.musicVolume * 0.38, now, 0.03);
      this.sfxGain.gain.setTargetAtTime(this.sfxVolume * 0.72, now, 0.02);
    }

    setMusicVolume(v) {
      this.musicVolume = Math.max(0, Math.min(1, v));
      this._applyGains();
    }

    setSfxVolume(v) {
      this.sfxVolume = Math.max(0, Math.min(1, v));
      this._applyGains();
    }

    setMuted(m) {
      this.muted = Boolean(m);
      this._applyGains();
    }

    playMusic(trackName) {
      if (!TRACKS[trackName]) return;
      if (this.currentTrackName === trackName && this.schedulerTimer) return;
      this.currentTrackName = trackName;
      this.stepIndex = 0;
      if (this.ctx) {
        this.nextNoteTime = this.ctx.currentTime + 0.04;
        this._startScheduler();
      }
    }

    stopMusic() {
      this.currentTrackName = null;
      if (this.schedulerTimer) {
        clearInterval(this.schedulerTimer);
        this.schedulerTimer = null;
      }
    }

    _startScheduler() {
      if (this.schedulerTimer) clearInterval(this.schedulerTimer);
      if (!this.ctx) return;
      this.nextNoteTime = Math.max(this.nextNoteTime, this.ctx.currentTime + 0.03);
      this.schedulerTimer = setInterval(() => this._scheduleAhead(), 40);
    }

    _scheduleAhead() {
      if (!this.ctx || !this.currentTrackName || this.ctx.state !== "running") return;
      const track = TRACKS[this.currentTrackName];
      const stepDuration = 60 / track.tempo / 2; // 8th-note steps

      while (this.nextNoteTime < this.ctx.currentTime + 0.16) {
        this._scheduleStep(track, this.stepIndex, this.nextNoteTime, stepDuration);
        this.nextNoteTime += stepDuration;
        this.stepIndex = (this.stepIndex + 1) % track.arp.length;
      }
    }

    _scheduleStep(track, idx, time, dur) {
      const leadFreq = track.arp[idx];
      if (leadFreq > 0) {
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();
        osc.type = track.wave;
        osc.frequency.setValueAtTime(leadFreq, time);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(1600, time);

        gain.gain.setValueAtTime(0.001, time);
        gain.gain.linearRampToValueAtTime(0.18, time + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, time + dur * 0.92);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.musicGain);
        osc.start(time);
        osc.stop(time + dur);
      }

      const bassFreq = track.bass[idx];
      if (bassFreq > 0) {
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();
        osc.type = track.bassWave;
        osc.frequency.setValueAtTime(bassFreq, time);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(480, time);

        gain.gain.setValueAtTime(0.001, time);
        gain.gain.linearRampToValueAtTime(0.24, time + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, time + dur * 0.95);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.musicGain);
        osc.start(time);
        osc.stop(time + dur);
      }

      if (track.drums) {
        if (track.kickPattern && track.kickPattern[idx]) {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(125, time);
          osc.frequency.exponentialRampToValueAtTime(42, time + 0.11);
          gain.gain.setValueAtTime(0.32, time);
          gain.gain.exponentialRampToValueAtTime(0.001, time + 0.13);
          osc.connect(gain);
          gain.connect(this.musicGain);
          osc.start(time);
          osc.stop(time + 0.14);
        }
        if (track.hatPattern && track.hatPattern[idx] && this.noiseBuffer) {
          const src = this.ctx.createBufferSource();
          src.buffer = this.noiseBuffer;
          const hp = this.ctx.createBiquadFilter();
          hp.type = "highpass";
          hp.frequency.setValueAtTime(6000, time);
          const gain = this.ctx.createGain();
          gain.gain.setValueAtTime(0.08, time);
          gain.gain.exponentialRampToValueAtTime(0.001, time + 0.045);
          src.connect(hp);
          hp.connect(gain);
          gain.connect(this.musicGain);
          src.start(time);
          src.stop(time + 0.05);
        }
      }
    }

    _tone(freqStart, freqEnd, duration, type, volume, delay = 0) {
      if (!this.unlock() || !this.ctx) return;
      const t = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freqStart, t);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + duration);
      }
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(volume, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + duration + 0.02);
    }

    playClick() {
      this._tone(840, 1260, 0.065, "triangle", 0.24);
    }

    playMove() {
      const now = performance.now();
      if (now - this.lastMoveSoundAt < 140) return;
      this.lastMoveSoundAt = now;
      this._tone(190, 250, 0.055, "sine", 0.075);
    }

    playClampTick(progress) {
      const now = performance.now();
      if (now - this.lastClampTickAt < 75) return;
      this.lastClampTickAt = now;
      const freq = 320 + progress * 460;
      this._tone(freq, freq + 40, 0.05, "triangle", 0.12);
    }

    playCollect() {
      this._tone(660, 880, 0.09, "sine", 0.25, 0);
      this._tone(987.77, 1318.5, 0.14, "sine", 0.22, 0.055);
    }

    playCalibrate(isPerfect) {
      this._tone(523.25, 523.25, 0.08, "triangle", 0.28, 0);
      this._tone(783.99, 1046.5, 0.16, "sine", 0.28, 0.06);
      if (isPerfect) {
        this._tone(1318.5, 1567.98, 0.22, "sine", 0.26, 0.11);
      }
    }

    playPurge() {
      this._tone(540, 140, 0.18, "sawtooth", 0.22, 0);
      this._tone(920, 320, 0.14, "triangle", 0.18, 0.03);
    }

    playObjectiveComplete() {
      this._tone(523.25, 523.25, 0.09, "triangle", 0.24, 0);
      this._tone(659.25, 659.25, 0.09, "triangle", 0.24, 0.08);
      this._tone(1046.5, 1046.5, 0.22, "sine", 0.28, 0.16);
    }

    playLevelWin() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((f, i) => {
        this._tone(f, f * 1.02, 0.18, "triangle", 0.26, i * 0.085);
      });
    }

    playLevelUnlock() {
      const notes = [440, 554.37, 659.25, 880, 1108.73];
      notes.forEach((f, i) => {
        this._tone(f, f, 0.16, "sine", 0.24, 0.12 + i * 0.075);
      });
    }

    playFail() {
      this._tone(240, 110, 0.24, "sawtooth", 0.26, 0);
      this._tone(160, 85, 0.22, "square", 0.16, 0.04);
    }

    playGameOver() {
      const notes = [392.0, 349.23, 311.13, 261.63];
      notes.forEach((f, i) => {
        this._tone(f, f * 0.96, 0.28, "triangle", 0.26, i * 0.17);
      });
    }
  }

  global.CobaltAudio = new CobaltAudio();
})(window);
