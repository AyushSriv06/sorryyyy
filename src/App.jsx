import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import LetterScene from './components/LetterScene';
import SorryCardScene from './components/SorryCardScene';
import FinalScene from './components/FinalScene';
import { sound } from './utils/sound';

export default function App() {
  // Phases: 'letter' -> 'cards' -> 'final'
  const [phase, setPhase] = useState('letter');
  const [isMuted, setIsMuted] = useState(false);

  const handleFirstInteract = () => {
    if (!sound.isMuted && !sound.isPlayingMusic) {
      sound.startMusic();
    }
  };

  const handleToggleAudio = (e) => {
    e.stopPropagation();
    const muted = sound.toggleMute();
    setIsMuted(muted);
  };

  return (
    <div
      onClick={handleFirstInteract}
      className={`sorry-wallpaper relative w-full flex flex-col items-center justify-center overflow-x-hidden ${phase === 'final' ? 'min-h-[100dvh] overflow-y-visible' : 'min-h-screen overflow-hidden'}`}
    >
      {/* Top-center circular sound toggle button (matching video) */}
      <button
        type="button"
        onClick={handleToggleAudio}
        aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
        title={isMuted ? 'Turn on music' : 'Mute music'}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-40 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#4b383c] shadow-md border border-black/5 flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
      >
        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </button>

      {/* Main Centered Stage */}
      <main className={`w-full flex-1 ${phase === 'final' ? 'flex flex-col' : 'flex items-center justify-center pt-14 pb-6'}`}>
        <AnimatePresence mode="wait">
          {phase === 'letter' && (
            <LetterScene
              key="letter-scene"
              onFirstInteract={handleFirstInteract}
              onComplete={() => setPhase('cards')}
            />
          )}

          {phase === 'cards' && (
            <SorryCardScene
              key="sorry-cards"
              onFirstInteract={handleFirstInteract}
              onForgive={() => setPhase('final')}
            />
          )}

          {phase === 'final' && (
            <FinalScene
              key="final-scene"
              onReplay={() => setPhase('letter')}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
