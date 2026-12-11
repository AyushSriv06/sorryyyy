import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LETTER_LINES } from '../data/stages';
import { LetterNoteTapes } from './WashiTape';
import { CircularCollageSticker, WavingLetterCat } from './LetterCharacters';
import { sound } from '../utils/sound';

const FULL_LETTER = LETTER_LINES.join('\n');

export default function LetterScene({ onComplete, onFirstInteract }) {
  const [charCount, setCharCount] = useState(0);
  const isFinished = charCount >= FULL_LETTER.length;

  useEffect(() => {
    if (isFinished) return;
    // Fast, readable typewriter pace (~18ms per char => ~9s total)
    const timer = window.setTimeout(() => {
      setCharCount((prev) => Math.min(prev + 2, FULL_LETTER.length));
    }, 34);
    return () => clearTimeout(timer);
  }, [charCount, isFinished]);

  const handlePaperClick = () => {
    onFirstInteract?.();
    if (!isFinished) {
      sound.playSoftTap();
      setCharCount(FULL_LETTER.length);
    }
  };

  const handleContinue = (e) => {
    e.stopPropagation();
    onFirstInteract?.();
    sound.playAcceptClick();
    onComplete();
  };

  const visibleText = FULL_LETTER.slice(0, charCount);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45 }}
      className="w-full max-w-5xl mx-auto px-4 sm:px-8 py-6 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10"
    >
      {/* Left Scrapbook Side: Circular Photo Sticker + "To my Fav Person" + Waving Cat */}
      <div className="w-full md:w-[46%] flex flex-col items-center md:items-start justify-between gap-4 md:min-h-[450px] py-2">
        {/* Top-left: Circular Collage + "To my Fav Person" */}
        <div className="flex items-center gap-3 sm:gap-5 self-center md:self-start">
          <CircularCollageSticker />
          <motion.div
            initial={{ opacity: 0, x: -12, rotate: -6 }}
            animate={{ opacity: 1, x: 0, rotate: -8 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="font-script text-3xl sm:text-4xl text-[#3b292c] leading-tight select-none drop-shadow-sm"
          >
            <div>To my</div>
            <div className="pl-3">Fav Person</div>
          </motion.div>
        </div>

        {/* Bottom-left: Cute Waving Kitty */}
        <div className="self-center md:self-end md:pr-8 mt-1 md:mt-auto">
          <WavingLetterCat />
        </div>
      </div>

      {/* Right Scrapbook Side: Pink Taped Letter Paper */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        onClick={handlePaperClick}
        title={!isFinished ? 'Click to reveal full letter' : undefined}
        className="relative w-full max-w-[360px] sm:max-w-[390px] pink-paper rounded-sm px-6 sm:px-8 py-7 sm:py-8 cursor-pointer select-text"
      >
        <LetterNoteTapes />

        <div className="min-h-[370px] sm:min-h-[410px] flex flex-col justify-between">
          <pre className="whitespace-pre-wrap font-hand text-[17px] sm:text-[18.5px] leading-[1.38] text-[#322226] tracking-[0.01em]">
            {visibleText}
            {!isFinished && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.75, repeat: Infinity }}
                className="inline-block w-[2px] h-[18px] bg-[#5e3a46] align-middle ml-0.5"
              />
            )}
          </pre>

          {/* Continue button smoothly appears once letter finishes */}
          <div className="mt-5 h-11 flex items-center justify-center">
            <AnimatePresence>
              {isFinished ? (
                <motion.button
                  key="continue-btn"
                  type="button"
                  onClick={handleContinue}
                  initial={{ opacity: 0, y: 8, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  className="bg-[#faf6f0] hover:bg-white text-[#3d2c2e] font-hand text-lg px-7 py-1.5 rounded-full shadow-[0_3px_10px_rgba(90,45,70,0.16)] border border-white/70 transition-colors"
                >
                  Continue ♡
                </motion.button>
              ) : (
                <motion.span
                  key="skip-hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.55 }}
                  exit={{ opacity: 0 }}
                  className="text-xs font-sansUI text-[#4e343c]"
                >
                  tap letter to reveal all
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
