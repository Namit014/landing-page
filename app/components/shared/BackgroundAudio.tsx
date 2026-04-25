'use client';

import React, { useEffect } from 'react';
import { useBackgroundAudio } from '../../hooks/useBackgroundAudio';
import AudioToggleButton from './AudioToggleButton';

export default function BackgroundAudio() {
  const { start, toggleMute, isMuted, isPlaying } = useBackgroundAudio();

  useEffect(() => {
    const handleFirstClick = () => {
      start();
      // Remove listener after first interaction
      window.removeEventListener('click', handleFirstClick);
      window.removeEventListener('touchstart', handleFirstClick);
    };

    if (!isPlaying) {
      window.addEventListener('click', handleFirstClick);
      window.addEventListener('touchstart', handleFirstClick);
    }

    return () => {
      window.removeEventListener('click', handleFirstClick);
      window.removeEventListener('touchstart', handleFirstClick);
    };
  }, [start, isPlaying]);

  return <AudioToggleButton isMuted={isMuted} onToggle={toggleMute} />;
}
