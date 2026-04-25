import { SessionProvider } from './context/SessionContext';
import MainApp from './MainApp';
import AudioController from './components/shared/AudioController';

export default function Home() {
  return (
    <SessionProvider>
      <AudioController />
      <MainApp />
    </SessionProvider>
  );
}
