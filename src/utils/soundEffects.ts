// Web Audio API Retro 8-Bit Sound Synthesizer

let audioCtx: AudioContext | null = null;
let soundEnabled = true;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export const toggleSound = (): boolean => {
  soundEnabled = !soundEnabled;
  if (soundEnabled) {
    playBeep(880, 'sine', 0.1, 0.05);
  }
  return soundEnabled;
};

export const isSoundEnabled = (): boolean => soundEnabled;

function playBeep(freq: number, type: OscillatorType = 'square', duration = 0.08, vol = 0.08) {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Ignore audio errors if blocked
  }
}

export const soundEffects = {
  click: () => {
    playBeep(600, 'square', 0.05, 0.05);
  },
  hover: () => {
    playBeep(400, 'sine', 0.03, 0.02);
  },
  interact: () => {
    playBeep(800, 'square', 0.08, 0.06);
    setTimeout(() => playBeep(1200, 'square', 0.08, 0.06), 60);
  },
  teleport: () => {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    } catch {
      // ignore
    }
  },
  coffee: () => {
    playBeep(523.25, 'triangle', 0.1, 0.08); // C5
    setTimeout(() => playBeep(659.25, 'triangle', 0.1, 0.08), 80); // E5
    setTimeout(() => playBeep(783.99, 'triangle', 0.12, 0.08), 160); // G5
  },
  terminal: () => {
    playBeep(900, 'square', 0.03, 0.03);
  },
  achievement: () => {
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      setTimeout(() => playBeep(freq, 'square', 0.12, 0.08), idx * 80);
    });
  },
  messageSent: () => {
    playBeep(440, 'sine', 0.08, 0.06);
    setTimeout(() => playBeep(880, 'sine', 0.15, 0.08), 90);
  }
};
