'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useSession } from '../context/SessionContext';
import { useAudio } from '../hooks/useAudio';
import { speak } from '../utils/tts';

export default function ResultsScreen() {
  const { state, dispatch } = useSession();
  const [showConfetti, setShowConfetti] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const { playSound, stopSound } = useAudio();

  useEffect(() => {
    // Start award music
    playSound('award-bg', true, 0.3);

    // Compute scores first to ensure we have podium for announcements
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
    movieScores.sort((a, b) => b.score - a.score || b.loves - a.loves);
    const podium = movieScores.slice(0, 3);
    const winner = state.deck.find(m => m.id === state.winnerId);

    // Staggered Nominee Announcements (3rd, 2nd, 1st)
    const nominations = podium.slice().reverse(); 
    nominations.forEach((movie, i) => {
      setTimeout(() => {
        speak(`Nominee number ${3 - i}. ${movie.title}`);
      }, (i + 1) * 2500);
    });

    // Winner reveal after nominations
    const winnerDelay = (nominations.length + 1) * 2500;
    setTimeout(() => {
      speak(`And the winner is... ${winner?.title}`);
      setShowConfetti(true);
      playSound('confetti');
    }, winnerDelay + 1500);

    const confettiTimer = setTimeout(() => setShowConfetti(false), winnerDelay + 7500);
    
    return () => {
      stopSound('award-bg');
      clearTimeout(confettiTimer);
    };
  }, [state.deck, state.players, state.winnerId]);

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
    if (s === 'LOVE') return 'bg-gold';
    if (s === 'YES') return 'bg-foreground-strong';
    if (s === 'NO') return 'bg-red';
    return 'bg-surface-light';
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-y-auto no-scrollbar pb-24 relative">
      {/* Background Cinematic Lighting */}
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.1),transparent_70%)] pointer-events-none z-0"></div>

      {/* Confetti overlay */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 flex justify-center">
          {Array.from({ length: 50 }).map((_, i) => (
            <div 
              key={i} 
              className={`absolute w-2 h-4 animate-pulse-fast`}
              style={{
                top: `${Math.random() * -20}%`,
                left: `${Math.random() * 100}%`,
                backgroundColor: ['#D4AF37', '#F3E5AB', '#8B0000', '#FFFFFF'][Math.floor(Math.random() * 4)],
                boxShadow: '0 0 10px currentColor',
                animation: `fall ${2 + Math.random() * 3}s linear forwards`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
          <style>{`
            @keyframes fall {
              to { transform: translateY(120vh) rotate(720deg); }
            }
          `}</style>
        </div>
      )}

      {/* Hero: The Winner */}
      <div className="pt-16 px-6 flex flex-col items-center relative z-10">
        <h2 className="text-gold font-semibold uppercase tracking-widest text-xs mb-6 tracking-[0.3em]">The Consensus Is In</h2>
        
        <div className="relative w-full max-w-sm aspect-[2/3] rounded-sm overflow-hidden shadow-[0_30px_60px_-15px_rgba(212,175,55,0.3)] animate-in zoom-in spin-in-12 duration-700 ease-out border border-gold/30">
          <div 
            className={`absolute inset-0 ${winner.posterUrl ? '' : `bg-gradient-to-br ${winner.posterColor}`}`}
            style={winner.posterUrl ? { backgroundImage: `url(${winner.posterUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
          ></div>
          <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-[#0B0B0B] via-[#121212]/80 to-transparent">
            <h1 className="text-5xl font-serif font-black text-foreground-strong mb-2 leading-tight drop-shadow-2xl">{winner.title}</h1>
            <div className="flex flex-wrap gap-2 mb-4">
              {winner.genre.map((g) => (
                <span key={g} className="text-[10px] uppercase tracking-widest font-bold text-gold">
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Why it won */}
        <div className="mt-8 bg-surface/80 border border-gold/20 backdrop-blur-md rounded-sm p-6 max-w-sm w-full text-center shadow-lg">
          <p className="text-foreground text-sm leading-relaxed font-light tracking-wide">
            <span className="font-semibold text-gold tracking-widest uppercase text-xs block mb-2">Winning Rationale</span>
            {state.players.filter(p => p.votes[winner.id] === 'LOVE').map(p => p.name).join(' and ')} 
            {state.players.filter(p => p.votes[winner.id] === 'LOVE').length > 0 ? ' passionately chose this, while ' : ''}
            the rest agreed to compromise.
          </p>
        </div>
      </div>

      {/* Podium & Matrix */}
      <div className="mt-16 px-6 max-w-md mx-auto space-y-16 relative z-10">
        
        <section>
          <h3 className="text-2xl font-serif font-bold mb-10 text-center flex items-center justify-center gap-3 text-foreground-strong">
            <span className="w-12 h-px bg-gold/50"></span>
            Stage
            <span className="w-12 h-px bg-gold/50"></span>
          </h3>
          <div className="flex items-end justify-center gap-2 h-48 mb-8">
            {/* 2nd Place */}
            {podium[1] && (
              <div className="flex flex-col items-center w-1/3">
                <div className="text-[10px] font-bold text-foreground tracking-widest uppercase text-center mb-3 line-clamp-2 px-1">{podium[1].title}</div>
                <div className="w-full bg-surface-light rounded-t-sm h-24 flex flex-col items-center justify-start pt-3 border-t border-gold/40 relative shadow-[inset_0_10px_20px_rgba(0,0,0,0.5)]">
                  <span className="text-xl font-serif font-black text-foreground">II</span>
                  <span className="text-[9px] text-foreground/50 mt-1 font-bold tracking-widest">{podium[1].score} PTS</span>
                </div>
              </div>
            )}
            {/* 1st Place */}
            {podium[0] && (
              <div className="flex flex-col items-center w-1/3 z-10">
                <div className="text-xs font-bold text-gold tracking-widest uppercase text-center mb-3 line-clamp-2 px-1 drop-shadow-md">{podium[0].title}</div>
                <div className="w-full bg-gradient-to-t from-surface via-surface to-gold/10 rounded-t-sm h-32 flex flex-col items-center justify-start pt-3 border-t-2 border-gold relative shadow-[0_-10px_30px_-5px_rgba(212,175,55,0.4)]">
                  <span className="text-3xl font-serif font-black text-gold drop-shadow-[0_0_10px_rgba(212,175,55,0.8)]">I</span>
                  <span className="text-[9px] text-gold mt-1 font-bold tracking-widest">{podium[0].score} PTS</span>
                </div>
              </div>
            )}
            {/* 3rd Place */}
            {podium[2] && (
              <div className="flex flex-col items-center w-1/3">
                <div className="text-[10px] font-bold text-foreground/70 tracking-widest uppercase text-center mb-3 line-clamp-2 px-1">{podium[2].title}</div>
                <div className="w-full bg-surface-light/80 rounded-t-sm h-16 flex flex-col items-center justify-start pt-3 border-t border-red/40 relative shadow-[inset_0_10px_20px_rgba(0,0,0,0.5)]">
                  <span className="text-lg font-serif font-black text-foreground/70">III</span>
                  <span className="text-[9px] text-foreground/40 mt-1 font-bold tracking-widest">{podium[2].score} PTS</span>
                </div>
              </div>
            )}
          </div>
        </section>

        <section>
          <h3 className="text-xl font-serif font-bold mb-6 text-foreground-strong">Official Rankings</h3>
          <div className="space-y-3">
            {movieScores.map((movie, index) => (
              <div key={movie.id} className={`flex items-center gap-4 bg-surface p-4 rounded-sm border transition-all ${index === 0 ? 'border-gold/50 shadow-[0_0_15px_rgba(212,175,55,0.1)]' : 'border-surface-light'}`}>
                <div className="w-6 text-sm font-serif font-black text-foreground/50 text-right">{index + 1}.</div>
                <div className="flex-1">
                  <h4 className={`font-semibold tracking-wide text-sm line-clamp-1 ${index === 0 ? 'text-gold' : 'text-foreground-strong'}`}>{movie.title}</h4>
                </div>
                <div className="flex gap-4 text-[10px] tracking-widest text-foreground/50 text-right font-semibold">
                  <div className="flex flex-col">
                    <span className="text-foreground-strong text-xs">{movie.score}</span>
                    <span>PTS</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-gold text-xs">{movie.loves}</span>
                    <span>LOVES</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-xl font-serif font-bold mb-6 text-foreground-strong">Audience Analytics</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {playerProfiles.map(profile => (
              <div key={profile.id} className="bg-surface p-5 rounded-sm border border-surface-light">
                <h4 className="font-serif font-bold text-gold mb-4 text-lg">{profile.name}</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs tracking-widest uppercase">
                    <span className="text-foreground/50">Prefers</span>
                    <span className="text-foreground-strong font-bold">{profile.topGenre}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs tracking-widest uppercase">
                    <span className="text-foreground/50">Avoids</span>
                    <span className="text-red font-bold">{profile.bottomGenre}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-xl font-serif font-bold mb-6 text-foreground-strong">Consensus Matrix</h3>
          <div className="overflow-x-auto no-scrollbar pb-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="p-3 text-[10px] text-foreground/50 tracking-widest uppercase font-bold sticky left-0 bg-background z-10 border-b border-surface-light">Title</th>
                  {state.players.map(p => (
                    <th key={p.id} className="p-3 text-[10px] text-foreground/50 tracking-widest uppercase font-bold text-center w-16 border-b border-surface-light">
                      {p.name.slice(0,3)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-light/50">
                {movieScores.map((movie) => (
                  <tr key={movie.id} className={movie.id === winner.id ? 'bg-surface/50' : ''}>
                    <td className="p-3 font-light tracking-wide text-xs text-foreground-strong sticky left-0 bg-background max-w-[120px] truncate">
                      {movie.title}
                    </td>
                    {state.players.map(p => (
                      <td key={p.id} className="p-3 text-center">
                        <div className={`w-2 h-2 mx-auto rounded-sm rotate-45 ${sentimentColor(p.votes[movie.id])} ${p.votes[movie.id] === 'LOVE' ? 'shadow-[0_0_8px_rgba(212,175,55,0.8)]' : ''}`}></div>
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
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/90 to-transparent z-20">
        <button
          onClick={() => dispatch({ type: 'REMATCH' })}
          className="w-full max-w-md mx-auto block py-5 bg-red hover:bg-red-bright text-foreground-strong font-semibold tracking-widest uppercase text-sm border border-red hover:border-gold/50 shadow-[0_0_40px_-10px_rgba(139,0,0,0.6)] transition-all transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Start Rematch
        </button>
      </div>

    </div>
  );
}
