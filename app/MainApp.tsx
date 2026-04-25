'use client';

import React from 'react';
import { useSession } from './context/SessionContext';
import ConfigScreen from './components/ConfigScreen';
import LobbyScreen from './components/LobbyScreen';
import VotingScreen from './components/VotingScreen';
import ComputingScreen from './components/ComputingScreen';
import ResultsScreen from './components/ResultsScreen';

export default function MainApp() {
  const { state } = useSession();

  switch (state.phase) {
    case 'CONFIGURING':
      return <ConfigScreen />;
    case 'LOBBY':
      return <LobbyScreen />;
    case 'VOTING':
      return <VotingScreen />;
    case 'COMPUTING':
      return <ComputingScreen />;
    case 'RESULTS':
      return <ResultsScreen />;
    default:
      return null;
  }
}
