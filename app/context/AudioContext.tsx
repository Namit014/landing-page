'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { setTTSMute } from '../utils/tts';

interface AudioContextType {
  isMuted: boolean;
  volume: number;
  toggleMute: () => void;
  updateVolume: (value: number) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: ReactNode }) {
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);

  const toggleMute = () => {
    setIsMuted(prev => {
      const newState = !prev;
      setTTSMute(newState);
      return newState;
    });
  };

  const updateVolume = (value: number) => {
    setVolume(value);
  };

  // Sync with TTS utility on load
  useEffect(() => {
    setTTSMute(isMuted);
  }, [isMuted]);

  return (
    <AudioContext.Provider value={{ isMuted, volume, toggleMute, updateVolume }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudioState() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudioState must be used within an AudioProvider');
  }
  return context;
}
