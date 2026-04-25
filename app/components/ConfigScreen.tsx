'use client';

import React, { useState } from 'react';
import { useSession } from '../context/SessionContext';

export default function ConfigScreen() {
  const { dispatch } = useSession();
  const [names, setNames] = useState<string[]>(['', '']);
  const [error, setError] = useState('');

  const handleAddPlayer = () => {
    if (names.length < 5) {
      setNames([...names, '']);
    }
  };

  const handleRemovePlayer = (index: number) => {
    if (names.length > 2) {
      setNames(names.filter((_, i) => i !== index));
    }
  };

  const handleNameChange = (index: number, value: string) => {
    const newNames = [...names];
    newNames[index] = value;
    setNames(newNames);
    setError('');
  };

  const handleStart = () => {
    const validNames = names.map(n => n.trim()).filter(n => n.length > 0);
    if (validNames.length < 2) {
      setError('At least 2 players are required.');
      return;
    }
    // ensure unique names
    const uniqueNames = Array.from(new Set(validNames));
    if (uniqueNames.length !== validNames.length) {
      setError('All players must have unique names.');
      return;
    }

    dispatch({ type: 'START_SESSION', payload: { names: validNames } });
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen p-6 bg-background text-foreground overflow-hidden">
      {/* Cinematic Spotlight Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.15),transparent_60%)] pointer-events-none animate-spotlight"></div>
      
      <div className="relative w-full max-w-md space-y-12 z-10">
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-serif font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-gold-light via-gold to-[rgba(212,175,55,0.4)] drop-shadow-2xl">
            QUORUM
          </h1>
          <p className="text-foreground font-light tracking-widest uppercase text-sm opacity-80">
            The Consensus Experience
          </p>
        </div>

        <div className="space-y-6 bg-surface/80 p-8 rounded-xl border border-gold/30 backdrop-blur-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)]">
          <h2 className="text-xl font-serif font-semibold text-foreground-strong text-center tracking-wide mb-8 border-b border-surface-light pb-4">
            Guest List
          </h2>
          
          <div className="space-y-4">
            {names.map((name, index) => (
              <div key={index} className="flex gap-3 group">
                <input
                  type="text"
                  placeholder={`Player ${index + 1}`}
                  value={name}
                  onChange={(e) => handleNameChange(index, e.target.value)}
                  className="flex-1 bg-surface-light border border-surface-light group-hover:border-gold/50 rounded-none px-4 py-3 text-foreground-strong focus:outline-none focus:border-gold transition-colors placeholder:text-foreground/50 tracking-wide font-light"
                />
                {names.length > 2 && (
                  <button
                    onClick={() => handleRemovePlayer(index)}
                    className="px-4 text-foreground/50 hover:text-red bg-surface-light border border-surface-light hover:border-red/50 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>

          {names.length < 5 && (
            <button
              onClick={handleAddPlayer}
              className="w-full py-4 text-xs font-semibold tracking-widest uppercase text-gold hover:text-gold-light hover:bg-gold/5 transition-all border border-dashed border-gold/30 mt-4"
            >
              + Add Guest
            </button>
          )}

          {error && <p className="text-red-bright text-xs tracking-wider uppercase font-medium text-center mt-4">{error}</p>}

          <button
            onClick={handleStart}
            className="w-full mt-8 py-5 bg-red hover:bg-red-bright text-foreground-strong font-semibold tracking-widest uppercase text-sm border border-red hover:border-gold/50 shadow-[0_0_30px_-5px_rgba(139,0,0,0.6)] transition-all transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Generate Deck
          </button>
        </div>
      </div>
    </div>
  );
}
