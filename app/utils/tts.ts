'use client';

let isMuted = false;

export const setTTSMute = (muted: boolean) => {
  isMuted = muted;
  if (muted && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
};

export const speak = (text: string) => {
  if (typeof window === 'undefined' || !window.speechSynthesis || isMuted) return;

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  
  // Configure voice
  const voices = window.speechSynthesis.getVoices();
  // Try to find a good English voice
  const englishVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Google')) || 
                       voices.find(v => v.lang.startsWith('en')) ||
                       voices[0];

  if (englishVoice) utterance.voice = englishVoice;
  
  utterance.rate = 0.9;
  utterance.pitch = 1.0;
  utterance.volume = 1.0;

  window.speechSynthesis.speak(utterance);
};
