/**
 * Royal Ambient Music & Audio Controller
 * Supports either an external MP3/audio file configured in WEDDING_CONFIG.media.music.src
 * or a built-in Web Audio API gentle Raag Yaman ambient tanpura + soft harp shimmer.
 */
(function () {
  class RoyalAudioEngine {
    constructor(config) {
      this.config = config || {};
      this.isPlaying = false;
      this.ctx = null;
      this.masterGain = null;
      this.chordTimer = null;
      this.oscNodes = [];
      this.audioEl = null;
      this.usingFile = Boolean(this.config.src);
      this.onStateChange = null;
    }

    initAudioElement() {
      if (!this.usingFile || this.audioEl) return;
      this.audioEl = new Audio(this.config.src);
      this.audioEl.loop = true;
      this.audioEl.volume = this.config.defaultVolume ?? 0.38;
      this.audioEl.addEventListener("error", () => {
        // Fallback smoothly to built-in Web Audio synthesizer if MP3 fails to load
        this.usingFile = false;
        if (this.isPlaying) {
          this.stop();
          this.play();
        }
      });
    }

    initSynth() {
      if (this.ctx) return;
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;

      this.ctx = new AudioContext();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }

    startSynthNotes() {
      this.initSynth();
      if (!this.ctx || !this.masterGain) return;

      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }

      this.stopSynthNodes();

      // Warm tanpura-inspired drone (Sa - Pa - Sa: C3, G3, C4)
      const droneFreqs = [130.81, 196.0, 261.63];
      droneFreqs.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = idx === 0 ? "triangle" : "sine";
        osc.frequency.value = freq;

        filter.type = "lowpass";
        filter.frequency.value = 620;

        gain.gain.value = idx === 0 ? 0.08 : 0.045;

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        osc.start();
        this.oscNodes.push(osc);
      });

      // Gentle Raag Yaman plucked harp shimmer notes (C4, E4, F#4, G4, B4, D5)
      const scale = [261.63, 329.63, 369.99, 392.0, 493.88, 587.33];
      let step = 0;

      const pluck = () => {
        if (!this.isPlaying || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const freq = scale[(step * 2 + (step % 3)) % scale.length];
        step++;

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.055, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 2.9);
      };

      pluck();
      this.chordTimer = window.setInterval(pluck, 2400);

      const targetVol = Math.min(0.45, Math.max(0.12, this.config.defaultVolume ?? 0.35));
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(targetVol, this.ctx.currentTime + 1.4);
    }

    stopSynthNodes() {
      if (this.chordTimer) {
        clearInterval(this.chordTimer);
        this.chordTimer = null;
      }
      this.oscNodes.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch (_) {}
      });
      this.oscNodes = [];
    }

    async play() {
      if (this.isPlaying) return;
      this.isPlaying = true;
      this.emit();

      if (this.usingFile) {
        this.initAudioElement();
        try {
          await this.audioEl.play();
          return;
        } catch (_) {
          this.usingFile = false;
        }
      }

      try {
        this.startSynthNotes();
      } catch (_) {
        this.isPlaying = false;
        this.emit();
      }
    }

    pause() {
      if (!this.isPlaying) return;
      this.isPlaying = false;
      this.emit();

      if (this.audioEl) {
        this.audioEl.pause();
      }
      if (this.ctx && this.masterGain) {
        try {
          this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
          this.masterGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.35);
        } catch (_) {}
        setTimeout(() => {
          if (!this.isPlaying) this.stopSynthNodes();
        }, 380);
      } else {
        this.stopSynthNodes();
      }
    }

    stop() {
      this.pause();
    }

    toggle() {
      if (this.isPlaying) {
        this.pause();
      } else {
        this.play();
      }
      return this.isPlaying;
    }

    emit() {
      if (typeof this.onStateChange === "function") {
        this.onStateChange(this.isPlaying);
      }
    }
  }

  window.RoyalAudioEngine = RoyalAudioEngine;
})();
