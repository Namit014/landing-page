import React from 'react';
import { SessionProvider } from './context/SessionContext';
import MainApp from './MainApp';

export default function Home() {
  return (
    <SessionProvider>
      <MainApp />
    </SessionProvider>
  );
}
