'use client';

import React, { useState, useRef } from 'react';
import { useSession } from '../context/SessionContext';
import SwipeCard, { SwipeCardHandle } from './SwipeCard';
import { Sentiment } from '../data/movies';

export default function VotingScreen() {
  const { state, dispatch } = useSession();
  const [currentIndex, setCurrentIndex] = useState(0);
  const topCardRef = useRef<SwipeCardHandle>(null);

  const activePlayer = state.players.find((p) => p.id === state.activePlayerId);

  if (!activePlayer) return null;

  const handleSwipe = (sentiment: Sentiment) => {
    const currentMovie = state.deck[currentIndex];
    dispatch({
      type: 'RECORD_SWIPE',
      payload: {
        playerId: activePlayer.id,
        movieId: currentMovie.id,
        sentiment,
      },
    });

    if (currentIndex < state.deck.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Finished deck
      setTimeout(() => {
        dispatch({
          type: 'FINISH_VOTING',
          payload: { playerId: activePlayer.id },
        });
      }, 400); // Wait for the last card throw animation
    }
  };

  // The cards to render (remaining ones in the deck)
  // We render the current card and the one beneath it for a stacked effect
  const visibleCards = state.deck.slice(currentIndex, currentIndex + 2).reverse();

  return (
    <div className="flex flex-col h-screen bg-background p-6 overflow-hidden touch-none relative">
      {/* Background Spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05),transparent_60%)] pointer-events-none"></div>

      {/* Header */}
      <div className="flex items-center justify-between mt-8 mb-6 z-10">
        <div>
          <h2 className="text-foreground font-semibold tracking-widest text-[10px] uppercase">Voting as</h2>
          <h1 className="text-3xl font-serif font-black text-foreground-strong tracking-wide">{activePlayer.name}</h1>
        </div>
        <div className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.1)] bg-surface/50 backdrop-blur-md">
          <span className="text-xs font-semibold tracking-widest text-gold">
            {currentIndex + 1}<span className="text-foreground/50">/{state.deck.length}</span>
          </span>
        </div>
      </div>

      {/* Card Stack Area */}
      <div className="relative flex-1 w-full max-w-md mx-auto perspective-1000 z-10">
        {visibleCards.map((movie, index) => {
          const isTop = index === visibleCards.length - 1;
          
          return (
            <div 
              key={movie.id} 
              className="absolute inset-0 transition-transform duration-300 ease-out"
              style={{
                transform: isTop ? 'scale(1) translateY(0)' : 'scale(0.95) translateY(20px)',
                zIndex: isTop ? 10 : 0,
                opacity: isTop ? 1 : 0.6
              }}
            >
              <SwipeCard
                ref={isTop ? topCardRef : null}
                movie={movie}
                onSwipe={handleSwipe}
                isTop={isTop}
              />
            </div>
          );
        })}

        {currentIndex >= state.deck.length && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-foreground font-medium tracking-widest uppercase text-sm">All out of cards...</p>
          </div>
        )}
      </div>

      {/* Instructions / Footer */}
      <div className="mt-8 mb-8 flex justify-center gap-6 text-xs font-semibold tracking-widest uppercase z-10">
        <button 
          onClick={() => topCardRef.current?.swipe('NO')}
          className="flex flex-col items-center gap-2 text-foreground hover:text-red transition-all cursor-pointer group"
        >
          <div className="w-14 h-14 rounded-full border border-red/40 flex items-center justify-center group-hover:bg-red/10 group-hover:border-red group-hover:shadow-[0_0_20px_rgba(139,0,0,0.4)] transition-all">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <span className="opacity-70 group-hover:opacity-100">NO</span>
        </button>

        <button 
          onClick={() => topCardRef.current?.swipe('LOVE')}
          className="flex flex-col items-center gap-2 text-foreground hover:text-gold transition-all cursor-pointer group translate-y-[-10px]"
        >
          <div className="w-16 h-16 rounded-full border border-gold/40 flex items-center justify-center group-hover:bg-gold/10 group-hover:border-gold group-hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <span className="opacity-70 group-hover:opacity-100">LOVE</span>
        </button>

        <button 
          onClick={() => topCardRef.current?.swipe('YES')}
          className="flex flex-col items-center gap-2 text-foreground hover:text-foreground-strong transition-all cursor-pointer group"
        >
          <div className="w-14 h-14 rounded-full border border-surface-light flex items-center justify-center group-hover:bg-surface-light group-hover:border-foreground group-hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span className="opacity-70 group-hover:opacity-100">YES</span>
        </button>
      </div>
    </div>
  );
}
