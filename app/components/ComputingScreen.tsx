import React, { useEffect, useState } from 'react';
import { useSession } from '../context/SessionContext';
import { useAudio } from '../hooks/useAudio';

export default function ComputingScreen() {
  const { state, dispatch } = useSession();
  const [countdown, setCountdown] = useState(5);
  const { playSound, stopSound } = useAudio();

  useEffect(() => {
    // Start heartbeat
    playSound('heartbeat', true);
    return () => stopSound('heartbeat');
  }, []);

  useEffect(() => {
    if (countdown > 0) {
      playSound('tick');
      const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      // Compute results
      const scores: Record<string, number> = {};
      const loveCounts: Record<string, number> = {};

      state.deck.forEach(movie => {
        scores[movie.id] = 0;
        loveCounts[movie.id] = 0;
      });

      state.players.forEach(player => {
        Object.entries(player.votes).forEach(([movieId, sentiment]) => {
          if (sentiment === 'YES') scores[movieId] += 1;
          if (sentiment === 'LOVE') {
            scores[movieId] += 3;
            loveCounts[movieId] += 1;
          }
        });
      });

      // Find winner: max score. Tiebreaker: most loves.
      let winnerId = state.deck[0].id;
      let maxScore = -1;
      let maxLoves = -1;

      Object.entries(scores).forEach(([movieId, score]) => {
        if (score > maxScore) {
          maxScore = score;
          winnerId = movieId;
          maxLoves = loveCounts[movieId];
        } else if (score === maxScore) {
          if (loveCounts[movieId] > maxLoves) {
            winnerId = movieId;
            maxLoves = loveCounts[movieId];
          }
        }
      });

      dispatch({ type: 'COMPUTE_RESULTS', payload: { winnerId } });
    }
  }, [countdown, state.deck, state.players, dispatch]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground overflow-hidden relative">
      {/* Expanding pulses */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[120vw] h-[120vw] bg-gold/5 rounded-full blur-3xl animate-pulse-fast"></div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[80vw] h-[80vw] bg-gold-light/10 rounded-full blur-3xl animate-pulse-fast delay-75"></div>
      </div>
      
      <div className="z-10 flex flex-col items-center justify-center space-y-8">
        <h2 className="text-sm text-gold font-semibold uppercase tracking-widest animate-pulse">
          Computing Consensus
        </h2>
        <div className="text-[14rem] font-serif font-black leading-none text-transparent bg-clip-text bg-gradient-to-b from-gold-light via-gold to-[rgba(212,175,55,0.2)] drop-shadow-[0_0_50px_rgba(212,175,55,0.4)]">
          {countdown}
        </div>
      </div>
    </div>
  );
}
