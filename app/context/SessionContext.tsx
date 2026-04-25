'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Movie, Sentiment, getRandomDeck } from '../data/movies';

export type SessionPhase = 'CONFIGURING' | 'LOBBY' | 'VOTING' | 'COMPUTING' | 'RESULTS';

export interface PlayerState {
  id: string;
  name: string;
  hasVoted: boolean;
  votes: Record<string, Sentiment>;
}

export interface SessionState {
  phase: SessionPhase;
  players: PlayerState[];
  deck: Movie[];
  activePlayerId: string | null;
  winnerId: string | null;
}

type Action =
  | { type: 'START_SESSION'; payload: { names: string[] } }
  | { type: 'START_VOTING'; payload: { playerId: string } }
  | { type: 'RECORD_SWIPE'; payload: { playerId: string; movieId: string; sentiment: Sentiment } }
  | { type: 'FINISH_VOTING'; payload: { playerId: string } }
  | { type: 'COMPUTE_RESULTS'; payload: { winnerId: string } }
  | { type: 'SET_DECK'; payload: { deck: Movie[] } }
  | { type: 'REMATCH' }
  | { type: 'RESET' };

const initialState: SessionState = {
  phase: 'CONFIGURING',
  players: [],
  deck: [],
  activePlayerId: null,
  winnerId: null,
};

function sessionReducer(state: SessionState, action: Action): SessionState {
  switch (action.type) {
    case 'START_SESSION':
      return {
        ...state,
        phase: 'LOBBY',
        deck: getRandomDeck(15),
        players: action.payload.names.map((name, i) => ({
          id: `p${i}`,
          name,
          hasVoted: false,
          votes: {},
        })),
        activePlayerId: null,
        winnerId: null,
      };
    case 'SET_DECK':
      return {
        ...state,
        deck: action.payload.deck,
      };
    case 'START_VOTING':
      return {
        ...state,
        phase: 'VOTING',
        activePlayerId: action.payload.playerId,
      };
    case 'RECORD_SWIPE':
      return {
        ...state,
        players: state.players.map((p) =>
          p.id === action.payload.playerId
            ? { ...p, votes: { ...p.votes, [action.payload.movieId]: action.payload.sentiment } }
            : p
        ),
      };
    case 'FINISH_VOTING': {
      const updatedPlayers = state.players.map((p) =>
        p.id === action.payload.playerId ? { ...p, hasVoted: true } : p
      );
      const allDone = updatedPlayers.every((p) => p.hasVoted);
      return {
        ...state,
        players: updatedPlayers,
        phase: allDone ? 'COMPUTING' : 'LOBBY',
        activePlayerId: null,
      };
    }
    case 'COMPUTE_RESULTS':
      return {
        ...state,
        phase: 'RESULTS',
        winnerId: action.payload.winnerId,
      };
    case 'REMATCH':
      return {
        ...state,
        phase: 'LOBBY',
        deck: getRandomDeck(15), // Ideally without the previous winner, but we simplify to a random deck for now
        players: state.players.map(p => ({ ...p, hasVoted: false, votes: {} })),
        activePlayerId: null,
        winnerId: null,
      };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

const SessionContext = createContext<{
  state: SessionState;
  dispatch: React.Dispatch<Action>;
} | undefined>(undefined);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(sessionReducer, initialState);

  return (
    <SessionContext.Provider value={{ state, dispatch }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession must be used within a SessionProvider');
  }
  return context;
}
