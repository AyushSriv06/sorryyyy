import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SORRY_STAGES } from '../data/stages';
import { CardCornerTapes } from './WashiTape';
import CharacterSticker from './CharacterSticker';
import { sound } from '../utils/sound';

export default function SorryCardScene({ onForgive, onFirstInteract }) {
  const [stageIndex, setStageIndex] = useState(0);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const [dodgeCount, setDodgeCount] = useState(0);
  const cardRef = useRef(null);

  const stage = SORRY_STAGES[stageIndex];

  const handleAccept = () => {
    onFirstInteract?.();
    sound.playCelebration();
    onForgive();
  };

  const dodgeNoButton = () => {
    onFirstInteract?.();
    sound.playDodge();
    setDodgeCount((c) => c + 1);

    // Move smoothly to a playful nearby offset within the card/screen area
    const maxX = 140;
    const maxY = 110;
    let nextX = 0;
    let nextY = 0;

    for (let i = 0; i < 8; i += 1) {
      const candidateX = Math.round((Math.random() * 2 - 1) * maxX);
      const candidateY = Math.round((Math.random() * 2 - 1) * maxY);
      const dist = Math.hypot(candidateX - noOffset.x, candidateY - noOffset.y);
      if (dist > 85) {
        nextX = candidateX;
        nextY = candidateY;
        break;
      }
    }
    if (nextX === 0 && nextY === 0) {
      nextX = noOffset.x > 0 ? -105 : 105;
      nextY = noOffset.y > 0 ? -75 : 75;
    }

    setNoOffset({ x: nextX, y: nextY });
  };

  const handleReject = () => {
    onFirstInteract?.();
    if (stage.isRunawayNo) {
      dodgeNoButton();
      return;
    }
    sound.playNoClick();
    if (stageIndex < SORRY_STAGES.length - 1) {
      setNoOffset({ x: 0, y: 0 });
      setDodgeCount(0);
      setStageIndex((prev) => prev + 1);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="w-full flex items-center justify-center px-4 py-6"
    >
      <div
        ref={cardRef}
        className="relative w-full max-w-[560px] min-h-[380px] sm:min-h-[410px] pink-paper rounded-sm px-6 sm:px-10 py-8 flex flex-col items-center justify-between gap-5"
      >
        <CardCornerTapes />

        {/* Top Cream Speech Pill */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`title-${stage.id}`}
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="bg-[#faf7f2] px-6 sm:px-8 py-2.5 rounded-2xl shadow-[0_3px_10px_rgba(90,45,70,0.08)] max-w-[95%] text-center"
          >
            <h1 className="font-hand text-2xl sm:text-[27px] leading-snug text-[#322226] font-normal">
              {stage.title}
            </h1>
          </motion.div>
        </AnimatePresence>

        {/* Center Animated Character Sticker */}
        <div className="flex-1 flex items-center justify-center py-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={`char-${stage.id}`}
              initial={{ opacity: 0, scale: 0.72, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -8 }}
              transition={{ type: 'spring', stiffness: 280, damping: 19 }}
            >
              <CharacterSticker id={stage.id} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Two Pill Buttons */}
        <div className="w-full flex flex-wrap items-center justify-center gap-4 sm:gap-8 pt-1 relative z-10">
          {/* Accept / Forgive Button */}
          <motion.button
            key={`accept-${stage.id}`}
            type="button"
            onClick={handleAccept}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            animate={
              stage.isRunawayNo && dodgeCount > 0
                ? { scale: [1, 1.08, 1] }
                : undefined
            }
            transition={{ duration: 0.3 }}
            className="min-w-[140px] sm:min-w-[168px] px-6 py-2.5 rounded-full bg-[#d698b6] hover:bg-[#cc89aa] text-[#362428] font-hand text-[17px] sm:text-[18.5px] leading-tight whitespace-pre-line text-center shadow-[0_3px_10px_rgba(88,42,66,0.14)] border border-white/30 transition-colors cursor-pointer"
          >
            {stage.acceptText}
          </motion.button>

          {/* Reject / No Button (runs away on final stage!) */}
          <motion.button
            key={`reject-${stage.id}`}
            type="button"
            onClick={handleReject}
            onMouseEnter={stage.isRunawayNo ? dodgeNoButton : undefined}
            onPointerDown={
              stage.isRunawayNo
                ? (e) => {
                    e.preventDefault();
                    dodgeNoButton();
                  }
                : undefined
            }
            onFocus={stage.isRunawayNo ? dodgeNoButton : undefined}
            animate={
              stage.isRunawayNo
                ? { x: noOffset.x, y: noOffset.y }
                : { x: 0, y: 0 }
            }
            whileHover={stage.isRunawayNo ? undefined : { scale: 1.05 }}
            whileTap={stage.isRunawayNo ? undefined : { scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            className="min-w-[140px] sm:min-w-[168px] px-6 py-2.5 rounded-full bg-[#d698b6] hover:bg-[#cc89aa] text-[#362428] font-hand text-[17px] sm:text-[18.5px] leading-tight whitespace-pre-line text-center shadow-[0_3px_10px_rgba(88,42,66,0.14)] border border-white/30 transition-colors cursor-pointer select-none"
          >
            {stage.rejectText}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
