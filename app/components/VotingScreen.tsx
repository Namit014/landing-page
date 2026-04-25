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
    <div className="flex flex-col h-screen bg-background p-6 overflow-hidden touch-none">
      {/* Header */}
      <div className="flex items-center justify-between mt-8 mb-6">
        <div>
          <h2 className="text-zinc-400 font-semibold uppercase tracking-wider text-xs">Voting as</h2>
          <h1 className="text-2xl font-bold text-white">{activePlayer.name}</h1>
        </div>
        <div className="w-12 h-12 rounded-full border-4 border-zinc-800 flex items-center justify-center">
          <span className="text-sm font-bold text-zinc-300">
            {currentIndex + 1}/{state.deck.length}
          </span>
        </div>
      </div>

      {/* Card Stack Area */}
      <div className="relative flex-1 w-full max-w-md mx-auto perspective-1000">
        {visibleCards.map((movie, index) => {
          // Because we reversed, the top card is the last in the array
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
            <p className="text-zinc-500 font-medium">All out of cards...</p>
          </div>
        )}
      </div>

      {/* Instructions / Footer */}
      <div className="mt-8 mb-8 flex justify-center gap-12 text-zinc-500 text-sm font-semibold tracking-wider">
        <button 
          onClick={() => topCardRef.current?.swipe('NO')}
          className="flex flex-col items-center gap-2 hover:text-red-500 transition-colors cursor-pointer"
        >
          <svg className="w-6 h-6 text-red-500/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          NO
        </button>
        <button 
          onClick={() => topCardRef.current?.swipe('LOVE')}
          className="flex flex-col items-center gap-2 hover:text-pink-500 transition-colors cursor-pointer"
        >
          <svg className="w-6 h-6 text-pink-500/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
          LOVE
        </button>
        <button 
          onClick={() => topCardRef.current?.swipe('YES')}
          className="flex flex-col items-center gap-2 hover:text-emerald-500 transition-colors cursor-pointer"
        >
          <svg className="w-6 h-6 text-emerald-500/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
          YES
        </button>
      </div>
    </div>
  );
}
