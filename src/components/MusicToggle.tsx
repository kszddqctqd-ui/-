'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

/**
 * Generate ambient zen sound using Web Audio API
 * No external file needed — creates a soft drone with pentatonic tones
 */
function createZenAudio(ctx: AudioContext) {
  const masterGain = ctx.createGain();
  masterGain.gain.value = 0;
  masterGain.connect(ctx.destination);

  // Base drone (low C)
  const drone = ctx.createOscillator();
  drone.type = 'sine';
  drone.frequency.value = 65.41; // C2
  const droneGain = ctx.createGain();
  droneGain.gain.value = 0.15;
  drone.connect(droneGain);
  droneGain.connect(masterGain);
  drone.start();

  // Fifth above
  const fifth = ctx.createOscillator();
  fifth.type = 'sine';
  fifth.frequency.value = 98.0; // G2
  const fifthGain = ctx.createGain();
  fifthGain.gain.value = 0.08;
  fifth.connect(fifthGain);
  fifthGain.connect(masterGain);
  fifth.start();

  // Pentatonic bell tones (random soft tones)
  const pentatonic = [130.81, 146.83, 164.81, 196.00, 220.00, 261.63, 293.66, 329.63];
  const bells: { osc: OscillatorNode; gain: GainNode }[] = [];

  function pingBell() {
    const freq = pentatonic[Math.floor(Math.random() * pentatonic.length)];
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start();
    osc.stop(ctx.currentTime + 3);
    bells.push({ osc, gain });
    setTimeout(pingBell, 2000 + Math.random() * 5000);
  }

  setTimeout(pingBell, 1000);

  return { masterGain, drone, fifth, bells };
}

let audioCtx: AudioContext | null = null;
let zenAudio: ReturnType<typeof createZenAudio> | null = null;

export function MusicToggle() {
  const [playing, setPlaying] = useState(false);

  const toggle = useCallback(() => {
    if (!audioCtx) {
      audioCtx = new AudioContext();
      zenAudio = createZenAudio(audioCtx);
    }

    if (!zenAudio) return;

    if (playing) {
      zenAudio.masterGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.5);
      setPlaying(false);
    } else {
      zenAudio.masterGain.gain.linearRampToValueAtTime(1, audioCtx.currentTime + 0.5);
      if (audioCtx.state === 'suspended') audioCtx.resume();
      setPlaying(true);
    }
  }, [playing]);

  useEffect(() => {
    return () => {
      audioCtx?.close();
    };
  }, []);

  return (
    <button
      aria-label="禅修音乐开关"
      onClick={toggle}
      className="p-2 rounded-full border border-gold/20 bg-xuan-card/80 text-gold/60 hover:text-gold hover:border-gold/30 transition-all duration-base"
    >
      {playing ? <Volume2 size={18} /> : <VolumeX size={18} />}
    </button>
  );
}
