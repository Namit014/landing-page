'use client';

import React from 'react';
import { useAudioState } from '../../context/AudioContext';

export default function AudioController() {
  const { isMuted, toggleMute } = useAudioState();

  return (
    <div className="fixed top-6 left-1/2 ml-2 z-[100] flex items-center gap-3">
      <button
        onClick={toggleMute}
        className={`w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-xl border transition-all duration-300 shadow-2xl ${
          isMuted 
            ? 'bg-red-500/20 border-red-500/50 text-red-500' 
            : 'bg-zinc-900/60 border-zinc-700 text-zinc-300 hover:border-pink-500/50 hover:text-pink-400'
        }`}
        title={isMuted ? 'Unmute Voice' : 'Mute Voice'}
      >
        {isMuted ? (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
        )}
      </button>

      {!isMuted && (
        <div className="hidden md:flex flex-col items-start animate-in fade-in slide-in-from-left duration-500">
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Voice Live</span>
          <div className="flex gap-1">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-1 h-3 bg-pink-500/50 rounded-full animate-pulse" style={{ animationDelay: `${i * 200}ms` }}></div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
