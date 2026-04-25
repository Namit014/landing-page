'use client';

import { useRef, useEffect } from 'react';
import { useAudioState } from '../context/AudioContext';

type SoundName = 'heartbeat' | 'tick' | 'award-bg' | 'confetti';

const SOUND_PATHS: Record<SoundName, string> = {
  heartbeat: '/sounds/heartbeat.mp3',
  tick: '/sounds/tick.mp3',
  'award-bg': '/sounds/award-bg.mp3',
  confetti: '/sounds/confetti.mp3',
};

export function useAudio() {
  const { isMuted, volume } = useAudioState();
  const audioRefs = useRef<Record<string, HTMLAudioElement>>({});

  const playSound = (name: SoundName, loop = false, customVolume?: number) => {
    if (typeof window === 'undefined' || isMuted) return;

    let audio = audioRefs.current[name];
    if (!audio) {
      audio = new Audio(SOUND_PATHS[name]);
      audioRefs.current[name] = audio;
    }

    audio.loop = loop;
    audio.volume = (customVolume ?? volume);
    
    // Reset to start if already playing
    audio.currentTime = 0;
    
    audio.play().catch(err => {
      console.warn(`Audio play failed for ${name}:`, err.message);
    });
  };

  const stopSound = (name: SoundName) => {
    const audio = audioRefs.current[name];
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  };

  // Stop all sounds on unmount
  useEffect(() => {
    return () => {
      Object.values(audioRefs.current).forEach(audio => {
        audio.pause();
      });
    };
  }, []);

  return { playSound, stopSound };
}
