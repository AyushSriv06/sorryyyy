import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CardCornerTapes } from './WashiTape';
import { sound } from '../utils/sound';
import usVideo from '../data/video-01.mp4';
import ScrapbookSection from './ScrapbookSection';

export default function FinalScene({ onReplay }) {
  const videoRef = useRef(null);
  const [isRewinding, setIsRewinding] = useState(false);

  useEffect(() => {
    const colors = ['#f472b6', '#fda4af', '#fde047', '#c4b5fd', '#ffffff'];

    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.58 },
      colors,
    });

    const timer = window.setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.65 },
        colors,
      });
    }, 350);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isRewinding || !videoRef.current) return;

    const video = videoRef.current;
    video.pause();

    let rewindFrame;
    const rewindStart = performance.now();
    const rewindFrom = video.duration && Number.isFinite(video.duration)
      ? video.duration
      : video.currentTime;

    const rewind = (now) => {
      const elapsed = (now - rewindStart) / 1000;
      const nextTime = rewindFrom - elapsed;

      if (nextTime <= 0) {
        video.currentTime = 0;
        setIsRewinding(false);
        video.play().catch(() => {});
        return;
      }

      video.currentTime = nextTime;
      rewindFrame = window.requestAnimationFrame(rewind);
    };

    rewindFrame = window.requestAnimationFrame(rewind);
    return () => window.cancelAnimationFrame(rewindFrame);
  }, [isRewinding]);

  const handleVideoEnd = () => {
    setIsRewinding(true);
  };

  const handleReplay = () => {
    sound.playSoftTap();
    setIsRewinding(false);
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
    onReplay();
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94 }}
        transition={{ type: 'spring', stiffness: 250, damping: 20 }}
        className="w-full flex flex-col items-center justify-center px-4 py-6 gap-5"
      >
        <div className="relative w-full max-w-[560px] min-h-[380px] sm:min-h-[410px] pink-paper rounded-sm px-6 sm:px-10 py-8 flex flex-col items-center justify-between gap-4">
          <CardCornerTapes />

          {/* Top Celebration Pill */}
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.12, type: 'spring', stiffness: 260, damping: 18 }}
            className="bg-[#faf7f2] px-6 sm:px-8 py-2.5 rounded-2xl shadow-[0_3px_10px_rgba(90,45,70,0.08)] text-center"
          >
            <h1 className="font-hand text-2xl sm:text-[28px] leading-snug text-[#322226]">
              Yayyyy!! Thank you so so much my panda!
            </h1>
          </motion.div>

          {/* Video Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.72 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.18, type: 'spring', stiffness: 240, damping: 16 }}
            className="w-full flex-1 min-h-[220px] sm:min-h-[260px] flex items-center justify-center overflow-hidden rounded-xl"
          >
            <video
              ref={videoRef}
              src={usVideo}
              autoPlay
              muted
              playsInline
              preload="auto"
              onEnded={handleVideoEnd}
              aria-label="Our video"
              className="block max-w-full max-h-[300px] w-auto h-auto rounded-xl shadow-[0_4px_16px_rgba(90,45,70,0.16)] object-contain"
            />
          </motion.div>
        </div>

        {/* Subtle replay option below the card */}
        <motion.button
          type="button"
          onClick={handleReplay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          whileHover={{ opacity: 1, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ delay: 1.1 }}
          className="text-sm font-hand text-[#5a3d46] bg-[#faf7f2]/85 hover:bg-[#faf7f2] px-4 py-1.5 rounded-full shadow-sm border border-[#e7d4dc]"
        >
          Replay from start ↺
        </motion.button>
      </motion.div>

      {/* Scrapbook Section */}
      <ScrapbookSection />
    </>
  );
}
