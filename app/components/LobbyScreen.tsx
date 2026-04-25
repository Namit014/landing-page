'use client';

import React from 'react';
import { useSession } from '../context/SessionContext';

export default function LobbyScreen() {
  const { state, dispatch } = useSession();

  const handleStartTurn = (playerId: string) => {
    dispatch({ type: 'START_VOTING', payload: { playerId } });
  };

  const allVoted = state.players.every((p) => p.hasVoted);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-background">
      <div className="w-full max-w-md space-y-10">
        <div className="text-center space-y-3">
          <h1 className="text-3xl font-black tracking-tight">The Lobby</h1>
          <p className="text-zinc-400">Pass the device to the next player.</p>
        </div>

        <div className="space-y-4">
          {state.players.map((player) => (
            <div
              key={player.id}
              className={`p-6 rounded-2xl border transition-all ${
                player.hasVoted
                  ? 'bg-zinc-900/30 border-zinc-800/30 opacity-60'
                  : 'bg-zinc-900/80 border-zinc-700/80 shadow-lg'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className={`text-xl font-bold ${player.hasVoted ? 'text-zinc-500' : 'text-white'}`}>
                    {player.name}
                  </h3>
                  <p className="text-sm font-medium mt-1 text-zinc-400">
                    {player.hasVoted ? 'Finished' : 'Waiting...'}
                  </p>
                </div>
                {!player.hasVoted && (
                  <button
                    onClick={() => handleStartTurn(player.id)}
                    className="px-6 py-3 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-colors active:scale-95"
                  >
                    Start Turn
                  </button>
                )}
                {player.hasVoted && (
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {allVoted && (
          <div className="pt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <button
              onClick={() => dispatch({ type: 'COMPUTE_RESULTS', payload: { winnerId: '' } })} // We'll trigger compute phase here
              className="w-full py-5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-black text-lg rounded-2xl shadow-[0_0_40px_-10px_rgba(16,185,129,0.5)] transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Reveal Results
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
