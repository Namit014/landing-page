'use client';

import { useEffect } from 'react';

export default function ClientVoiceInit() {
  useEffect(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      // Browsers often need a first call or an event listener to populate voices
      window.speechSynthesis.getVoices();
      
      const handleVoicesChanged = () => {
        window.speechSynthesis.getVoices();
      };

      window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);
      return () => {
        window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
      };
    }
  }, []);

  return null;
}
