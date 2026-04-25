'use client';

import { useRef, useState, useCallback, useEffect } from 'react';

export function useBackgroundAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && !audioRef.current) {
      const audio = new Audio('/sounds/awards-theme.mp3');
      audio.loop = true;
      audio.volume = 0.25;
      audioRef.current = audio;
    }
  }, []);

  const start = useCallback(() => {
    if (audioRef.current && !isPlaying) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.warn('Autoplay prevented, waiting for interaction:', err);
      });
    }
  }, [isPlaying]);

  const toggleMute = useCallback(() => {
    if (audioRef.current) {
      const newMuteState = !isMuted;
      audioRef.current.muted = newMuteState;
      setIsMuted(newMuteState);
    }
  }, [isMuted]);

  return { start, toggleMute, isMuted, isPlaying };
}
