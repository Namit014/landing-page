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
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-background text-foreground">
      <div className="w-full max-w-md space-y-10">
        <div className="text-center space-y-3">
          <h1 className="text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-primary-500 to-pink-500">
            QUORUM
          </h1>
          <p className="text-zinc-400 font-medium">Find the perfect movie together.</p>
        </div>

        <div className="space-y-6 bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800/50 backdrop-blur-xl">
          <h2 className="text-xl font-bold">Who is watching?</h2>
          
          <div className="space-y-3">
            {names.map((name, index) => (
              <div key={index} className="flex gap-3">
                <input
                  type="text"
                  placeholder={`Player ${index + 1}`}
                  value={name}
                  onChange={(e) => handleNameChange(index, e.target.value)}
                  className="flex-1 bg-zinc-800/50 border border-zinc-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all placeholder:text-zinc-600"
                />
                {names.length > 2 && (
                  <button
                    onClick={() => handleRemovePlayer(index)}
                    className="p-3 text-zinc-500 hover:text-red-400 bg-zinc-800/50 border border-zinc-700/50 rounded-xl transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>

          {names.length < 5 && (
            <button
              onClick={handleAddPlayer}
              className="w-full py-3 text-sm font-bold text-primary-500 hover:text-primary-400 hover:bg-primary-500/10 rounded-xl transition-all border border-dashed border-primary-500/30"
            >
              + Add Player (Max 5)
            </button>
          )}

          {error && <p className="text-red-400 text-sm font-medium text-center">{error}</p>}

          <button
            onClick={handleStart}
            className="w-full py-4 bg-gradient-to-r from-primary-600 to-pink-600 hover:from-primary-500 hover:to-pink-500 text-white font-bold rounded-xl shadow-[0_0_40px_-10px_rgba(236,72,153,0.5)] transition-all transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Generate Deck
          </button>
        </div>
      </div>
    </div>
  );
}
