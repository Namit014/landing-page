'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from '../context/SessionContext';

export default function ResultsScreen() {
  const { state, dispatch } = useSession();
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const winner = state.deck.find(m => m.id === state.winnerId);

  // Compute scores for all movies to build podium
  const movieScores = state.deck.map(movie => {
    let score = 0;
    let loves = 0;
    state.players.forEach(p => {
      const s = p.votes[movie.id];
      if (s === 'YES') score += 1;
      if (s === 'LOVE') { score += 3; loves += 1; }
    });
    return { ...movie, score, loves };
  });

  // Sort by score desc, then loves desc
  movieScores.sort((a, b) => b.score - a.score || b.loves - a.loves);
  const podium = movieScores.slice(0, 3);

  if (!winner) return null;

  // Sentiment colors
  const sentimentColor = (s: string) => {
    if (s === 'LOVE') return 'bg-pink-500';
    if (s === 'YES') return 'bg-emerald-500';
    if (s === 'NO') return 'bg-red-500';
    return 'bg-zinc-800';
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-y-auto no-scrollbar pb-24">
      {/* Confetti overlay (simplified CSS dots for now) */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 flex justify-center">
          {Array.from({ length: 50 }).map((_, i) => (
            <div 
              key={i} 
              className={`absolute w-3 h-3 rounded-full animate-pulse-fast`}
              style={{
                top: `${Math.random() * -20}%`,
                left: `${Math.random() * 100}%`,
                backgroundColor: ['#ec4899', '#10b981', '#8b5cf6', '#f59e0b'][Math.floor(Math.random() * 4)],
                animation: `fall ${2 + Math.random() * 3}s linear forwards`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
          <style>{`
            @keyframes fall {
              to { transform: translateY(120vh) rotate(360deg); }
            }
          `}</style>
        </div>
      )}

      {/* Hero: The Winner */}
      <div className="pt-16 px-6 flex flex-col items-center">
        <h2 className="text-zinc-500 font-bold uppercase tracking-widest text-sm mb-6">The Consensus Is In</h2>
        
        <div className="relative w-full max-w-sm aspect-[2/3] rounded-3xl overflow-hidden shadow-[0_30px_60px_-15px_rgba(236,72,153,0.3)] animate-in zoom-in spin-in-12 duration-700 ease-out">
          <div className={`absolute inset-0 bg-gradient-to-br ${winner.posterColor}`}></div>
          <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
            <h1 className="text-4xl font-black text-white mb-2 leading-tight">{winner.title}</h1>
            <div className="flex flex-wrap gap-2 mb-4">
              {winner.genre.map((g) => (
                <span key={g} className="text-xs uppercase tracking-wider font-semibold text-zinc-400">
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Why it won (Bonus Idea) */}
        <div className="mt-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 max-w-sm w-full text-center">
          <p className="text-zinc-300 text-sm leading-relaxed">
            <span className="font-bold text-pink-400">Winning Rationale: </span>
            {state.players.filter(p => p.votes[winner.id] === 'LOVE').map(p => p.name).join(' and ')} 
            {state.players.filter(p => p.votes[winner.id] === 'LOVE').length > 0 ? ' loved this, while ' : ''}
            the rest compromised with a solid Yes.
          </p>
        </div>
      </div>

      {/* Podium & Matrix */}
      <div className="mt-16 px-6 max-w-md mx-auto space-y-12">
        
        <section>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="text-yellow-500">🏆</span> Top 3 Rankings
          </h3>
          <div className="space-y-4">
            {podium.map((movie, index) => (
              <div key={movie.id} className="flex items-center gap-4 bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800">
                <div className="w-8 text-2xl font-black text-zinc-600">#{index + 1}</div>
                <div className="flex-1">
                  <h4 className="font-bold text-white line-clamp-1">{movie.title}</h4>
                  <div className="flex gap-2 text-xs text-zinc-400 mt-1">
                    <span className="text-primary-400">{movie.score} pts</span>
                    <span>•</span>
                    <span className="text-pink-400">{movie.loves} loves</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-xl font-bold mb-6">Sentiment Matrix</h3>
          <div className="overflow-x-auto no-scrollbar pb-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="p-2 text-xs text-zinc-500 uppercase font-bold sticky left-0 bg-background z-10">Film</th>
                  {state.players.map(p => (
                    <th key={p.id} className="p-2 text-xs text-zinc-500 uppercase font-bold text-center w-16">
                      {p.name.slice(0,3)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {podium.map((movie) => (
                  <tr key={movie.id} className={movie.id === winner.id ? 'bg-zinc-900/40' : ''}>
                    <td className="p-3 font-medium text-sm text-zinc-200 sticky left-0 bg-background max-w-[120px] truncate">
                      {movie.title}
                    </td>
                    {state.players.map(p => (
                      <td key={p.id} className="p-3 text-center">
                        <div className={`w-3 h-3 mx-auto rounded-full ${sentimentColor(p.votes[movie.id])}`}></div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </div>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent">
        <button
          onClick={() => dispatch({ type: 'REMATCH' })}
          className="w-full max-w-md mx-auto block py-4 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-xl transition-all border border-zinc-700 shadow-xl"
        >
          Start Rematch
        </button>
      </div>

    </div>
  );
}
