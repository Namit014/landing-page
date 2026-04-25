'use client';

import React, { useState } from 'react';
import { useSession } from '../context/SessionContext';
import DeckBuilder from './DeckBuilder';
import { Movie } from '../data/movies';

export default function LobbyScreen() {
  const { state, dispatch } = useSession();
  const [isBuildingDeck, setIsBuildingDeck] = useState(false);

  const handleSaveDeck = (customDeck: Movie[]) => {
    dispatch({ type: 'SET_DECK', payload: { deck: customDeck } });
    setIsBuildingDeck(false);
  };

  const handleStartTurn = (playerId: string) => {
    dispatch({ type: 'START_VOTING', payload: { playerId } });
  };

  const allVoted = state.players.every((p) => p.hasVoted);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-background text-foreground relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.05),transparent_70%)] pointer-events-none"></div>

      <div className="w-full max-w-md space-y-12 z-10">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-serif font-black tracking-widest text-foreground-strong">The Lobby</h1>
          <p className="text-foreground tracking-widest uppercase text-xs font-semibold">Pass the device to the next guest.</p>
          <div className="pt-4">
            <button
              onClick={() => setIsBuildingDeck(true)}
              className="px-6 py-2 bg-transparent text-gold font-bold tracking-widest uppercase text-[10px] border border-gold/40 rounded-full hover:bg-gold/10 transition-colors"
            >
              Create Custom Deck ({state.deck.length} Movies)
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {state.players.map((player) => (
            <div
              key={player.id}
              className={`p-6 rounded-xl border transition-all duration-500 backdrop-blur-md ${
                player.hasVoted
                  ? 'bg-surface/40 border-surface-light opacity-50'
                  : 'bg-surface border-gold/40 shadow-[0_10px_30px_-10px_rgba(212,175,55,0.1)] hover:border-gold/80 hover:shadow-[0_10px_40px_-10px_rgba(212,175,55,0.2)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className={`text-2xl font-serif font-semibold ${player.hasVoted ? 'text-foreground' : 'text-foreground-strong'}`}>
                    {player.name}
                  </h3>
                  <p className="text-xs font-semibold tracking-widest uppercase mt-2 text-gold/80">
                    {player.hasVoted ? 'Finished' : 'Waiting...'}
                  </p>
                </div>
                {!player.hasVoted && (
                  <button
                    onClick={() => handleStartTurn(player.id)}
                    className="px-6 py-3 bg-surface-light text-foreground-strong font-semibold tracking-widest uppercase text-xs border border-gold/30 hover:bg-gold hover:text-surface hover:border-gold transition-colors active:scale-95"
                  >
                    Start Turn
                  </button>
                )}
                {player.hasVoted && (
                  <div className="w-10 h-10 rounded-full bg-surface-light text-foreground flex items-center justify-center border border-surface-light">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {allVoted && (
          <div className="pt-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <button
              onClick={() => dispatch({ type: 'COMPUTE_RESULTS', payload: { winnerId: '' } })}
              className="w-full py-5 bg-red hover:bg-red-bright text-foreground-strong font-semibold tracking-widest uppercase text-sm border border-red hover:border-gold/50 shadow-[0_0_40px_-10px_rgba(139,0,0,0.6)] transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Reveal Results
            </button>
          </div>
        )}
      </div>
      
      {isBuildingDeck && (
        <DeckBuilder 
          onSave={handleSaveDeck} 
          onCancel={() => setIsBuildingDeck(false)} 
        />
      )}
    </div>
  );
}
