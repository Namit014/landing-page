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

  // Compute Player Profiles (Genre Affinity)
  const playerProfiles = state.players.map(player => {
    const genreScores: Record<string, number> = {};

    state.deck.forEach(movie => {
      const vote = player.votes[movie.id];
      if (!vote) return;
      
      movie.genre.forEach(g => {
        if (!genreScores[g]) genreScores[g] = 0;
        if (vote === 'LOVE') genreScores[g] += 3;
        else if (vote === 'YES') genreScores[g] += 1;
        else if (vote === 'NO') genreScores[g] -= 1;
      });
    });

    const sortedGenres = Object.entries(genreScores).sort((a, b) => b[1] - a[1]);
    
    return {
      id: player.id,
      name: player.name,
      topGenre: sortedGenres.length > 0 ? sortedGenres[0][0] : 'Mixed',
      bottomGenre: sortedGenres.length > 1 ? sortedGenres[sortedGenres.length - 1][0] : 'Mixed',
    };
  });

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
          <h3 className="text-xl font-bold mb-8 text-center flex items-center justify-center gap-2">
            <span className="text-yellow-500">🏆</span> Podium
          </h3>
          <div className="flex items-end justify-center gap-3 h-48 mb-8">
            {/* 2nd Place */}
            {podium[1] && (
              <div className="flex flex-col items-center w-1/3">
                <div className="text-xs font-bold text-zinc-400 text-center mb-2 line-clamp-2 px-1">{podium[1].title}</div>
                <div className="w-full bg-zinc-800 rounded-t-lg h-24 flex flex-col items-center justify-start pt-2 border-t-4 border-zinc-400 relative">
                  <span className="text-2xl font-black text-zinc-300">2</span>
                  <span className="text-[10px] text-zinc-400 mt-1 font-bold">{podium[1].score} pts</span>
                </div>
              </div>
            )}
            {/* 1st Place */}
            {podium[0] && (
              <div className="flex flex-col items-center w-1/3 z-10">
                <div className="text-xs font-bold text-yellow-500 text-center mb-2 line-clamp-2 px-1">{podium[0].title}</div>
                <div className="w-full bg-gradient-to-t from-yellow-900/20 to-yellow-600/20 rounded-t-lg h-32 flex flex-col items-center justify-start pt-2 border-t-4 border-yellow-500 relative shadow-[0_-10px_20px_-5px_rgba(234,179,8,0.3)]">
                  <span className="text-3xl font-black text-yellow-500">1</span>
                  <span className="text-[10px] text-yellow-500 mt-1 font-bold">{podium[0].score} pts</span>
                </div>
              </div>
            )}
            {/* 3rd Place */}
            {podium[2] && (
              <div className="flex flex-col items-center w-1/3">
                <div className="text-xs font-bold text-orange-400 text-center mb-2 line-clamp-2 px-1">{podium[2].title}</div>
                <div className="w-full bg-zinc-800 rounded-t-lg h-16 flex flex-col items-center justify-start pt-2 border-t-4 border-orange-700 relative">
                  <span className="text-xl font-black text-orange-400">3</span>
                  <span className="text-[10px] text-orange-400 mt-1 font-bold">{podium[2].score} pts</span>
                </div>
              </div>
            )}
          </div>
        </section>

        <section>
          <h3 className="text-xl font-bold mb-6">Full Leaderboard</h3>
          <div className="space-y-3">
            {movieScores.map((movie, index) => (
              <div key={movie.id} className={`flex items-center gap-4 bg-zinc-900/50 p-3 rounded-2xl border ${index === 0 ? 'border-yellow-500/50' : 'border-zinc-800'}`}>
                <div className="w-6 text-lg font-black text-zinc-600 text-right">#{index + 1}</div>
                <div className="flex-1">
                  <h4 className={`font-bold text-sm line-clamp-1 ${index === 0 ? 'text-yellow-500' : 'text-white'}`}>{movie.title}</h4>
                </div>
                <div className="flex gap-3 text-xs text-zinc-400 text-right">
                  <div className="flex flex-col">
                    <span className="text-primary-400 font-bold">{movie.score}</span>
                    <span className="text-[10px] uppercase">pts</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-pink-400 font-bold">{movie.loves}</span>
                    <span className="text-[10px] uppercase">loves</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-xl font-bold mb-6">Player Vibe Check</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {playerProfiles.map(profile => (
              <div key={profile.id} className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800">
                <h4 className="font-bold text-white mb-3 text-lg">{profile.name}</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-500">Loves:</span>
                    <span className="text-pink-400 font-bold bg-pink-500/10 px-2 py-1 rounded-md">{profile.topGenre}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-500">Avoids:</span>
                    <span className="text-red-400 font-bold bg-red-500/10 px-2 py-1 rounded-md">{profile.bottomGenre}</span>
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
                {movieScores.map((movie) => (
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
