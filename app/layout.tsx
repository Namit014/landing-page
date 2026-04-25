import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Project Quorum",
  description: "A premium cinematic movie consensus experience.",
};

import { AudioProvider } from './context/AudioContext';
import BackgroundAudio from './components/shared/BackgroundAudio';
import ClientVoiceInit from './components/shared/ClientVoiceInit';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AudioProvider>
          <ClientVoiceInit />
          <BackgroundAudio />
          {children}
        </AudioProvider>
      </body>
    </html>
  );
}
