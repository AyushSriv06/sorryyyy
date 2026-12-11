import React from 'react';
import { motion } from 'framer-motion';

/* Circular memories/sticker collage shown top-left on the letter page */
export function CircularCollageSticker() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.65, rotate: -14 }}
      animate={{ opacity: 1, scale: 1, rotate: -6 }}
      transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.3 }}
      className="relative w-32 h-32 sm:w-40 sm:h-40 select-none sticker-shadow"
    >
      <svg viewBox="0 0 180 180" className="w-full h-full overflow-visible">
        <defs>
          <clipPath id="collageCircle">
            <circle cx="90" cy="90" r="74" />
          </clipPath>
          <linearGradient id="skyBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde2eb" />
            <stop offset="50%" stopColor="#fff3d6" />
            <stop offset="100%" stopColor="#dce8ff" />
          </linearGradient>
        </defs>

        {/* White circular sticker border */}
        <circle cx="90" cy="90" r="79" fill="#fffdf9" stroke="#f0d9e4" strokeWidth="2" />

        <g clipPath="url(#collageCircle)">
          <rect x="12" y="12" width="156" height="156" fill="url(#skyBg)" />

          {/* Mini Polaroid 1 (top-left) */}
          <g transform="translate(22, 24) rotate(-12)">
            <rect x="0" y="0" width="58" height="66" rx="4" fill="#ffffff" stroke="#e4d6dc" strokeWidth="1.5" />
            <rect x="5" y="5" width="48" height="44" rx="2" fill="#ffd9e6" />
            <circle cx="29" cy="26" r="12" fill="#f9a8c4" />
            <path d="M29 33 l-5-5 a4 4 0 0 1 5-6 a4 4 0 0 1 5 6 z" fill="#fff" />
          </g>

          {/* Mini Polaroid 2 (top-right) */}
          <g transform="translate(92, 18) rotate(11)">
            <rect x="0" y="0" width="58" height="66" rx="4" fill="#ffffff" stroke="#e4d6dc" strokeWidth="1.5" />
            <rect x="5" y="5" width="48" height="44" rx="2" fill="#dbeafe" />
            {/* Cute twin kitties silhouette */}
            <circle cx="21" cy="30" r="9" fill="#fffaf5" stroke="#6b555b" strokeWidth="1.5" />
            <circle cx="37" cy="30" r="9" fill="#f7c89c" stroke="#6b555b" strokeWidth="1.5" />
            <path d="M29 18 l-3-3 a2.5 2.5 0 0 1 3-3.5 a2.5 2.5 0 0 1 3 3.5 z" fill="#f472b6" />
          </g>

          {/* Mini Polaroid 3 (bottom-center) */}
          <g transform="translate(50, 78) rotate(-4)">
            <rect x="0" y="0" width="76" height="72" rx="5" fill="#ffffff" stroke="#e4d6dc" strokeWidth="1.5" />
            <rect x="6" y="6" width="64" height="48" rx="3" fill="#fef0c7" />
            {/* Cute smiley couple hearts */}
            <circle cx="27" cy="32" r="11" fill="#fbcfe8" stroke="#6b555b" strokeWidth="1.6" />
            <circle cx="49" cy="32" r="11" fill="#fde68a" stroke="#6b555b" strokeWidth="1.6" />
            <circle cx="24" cy="30" r="1.5" fill="#4b383b" />
            <circle cx="30" cy="30" r="1.5" fill="#4b383b" />
            <circle cx="46" cy="30" r="1.5" fill="#4b383b" />
            <circle cx="52" cy="30" r="1.5" fill="#4b383b" />
            <path d="M25 35 Q27 38 29 35" fill="none" stroke="#4b383b" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M47 35 Q49 38 51 35" fill="none" stroke="#4b383b" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M38 20 l-3.2-3.2 a2.6 2.6 0 0 1 3.2-3.8 a2.6 2.6 0 0 1 3.2 3.8 z" fill="#ec4899" />
          </g>
        </g>

        {/* Decorative mini sparkles around circle */}
        <motion.path
          d="M158 34 l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"
          fill="#f472b6"
          animate={{ scale: [0.85, 1.2, 0.85], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          style={{ transformOrigin: '158px 41px' }}
        />
        <motion.path
          d="M22 142 l1.8 4 4 1.8-4 1.8-1.8 4-1.8-4-4-1.8 4-1.8z"
          fill="#fbbf24"
          animate={{ scale: [1.1, 0.8, 1.1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          style={{ transformOrigin: '22px 148px' }}
        />
      </svg>
    </motion.div>
  );
}

/* Cute waving/standing ginger tabby cat sticker bottom-left on letter page */
export function WavingLetterCat() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.75 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.65 }}
      className="relative w-28 h-32 sm:w-36 sm:h-40 select-none sticker-shadow"
    >
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        className="w-full h-full"
      >
        <svg viewBox="0 0 160 180" className="w-full h-full overflow-visible">
          {/* Soft white sticker border glow */}
          <g stroke="#fffdf9" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" fill="#fffdf9">
            <ellipse cx="80" cy="126" rx="34" ry="38" />
            <circle cx="80" cy="68" r="36" />
            <polygon points="48,50 42,18 68,36" />
            <polygon points="112,50 118,18 92,36" />
            <ellipse cx="43" cy="108" rx="11" ry="18" transform="rotate(-35 43 108)" />
            <ellipse cx="117" cy="108" rx="11" ry="18" transform="rotate(35 117 108)" />
          </g>

          {/* Tail */}
          <motion.path
            d="M110 144 Q142 136 138 112"
            fill="none"
            stroke="#d98a4e"
            strokeWidth="12"
            strokeLinecap="round"
            animate={{ rotate: [-5, 7, -5] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            style={{ transformOrigin: '110px 144px' }}
          />

          {/* Body */}
          <ellipse cx="80" cy="126" rx="33" ry="37" fill="#e6a066" stroke="#6c452d" strokeWidth="2.4" />
          {/* Cream tummy */}
          <ellipse cx="80" cy="132" rx="20" ry="26" fill="#fff5e9" />

          {/* Feet */}
          <ellipse cx="64" cy="160" rx="12" ry="8" fill="#fff5e9" stroke="#6c452d" strokeWidth="2.2" />
          <ellipse cx="96" cy="160" rx="12" ry="8" fill="#fff5e9" stroke="#6c452d" strokeWidth="2.2" />

          {/* Waving Left Paw */}
          <motion.g
            animate={{ rotate: [-12, 16, -12] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '54px 115px' }}
          >
            <ellipse cx="42" cy="104" rx="10" ry="17" transform="rotate(-36 42 104)" fill="#e6a066" stroke="#6c452d" strokeWidth="2.2" />
            <circle cx="35" cy="93" r="8" fill="#fff5e9" stroke="#6c452d" strokeWidth="2" />
          </motion.g>

          {/* Right Paw holding tiny heart */}
          <ellipse cx="112" cy="116" rx="10" ry="15" transform="rotate(24 112 116)" fill="#e6a066" stroke="#6c452d" strokeWidth="2.2" />
          <path d="M122 108 l-6-6 a4.5 4.5 0 0 1 6-6.5 a4.5 4.5 0 0 1 6 6.5 z" fill="#f43f5e" />

          {/* Ears */}
          <polygon points="48,50 42,18 69,36" fill="#e6a066" stroke="#6c452d" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="50,45 46,25 63,37" fill="#f8b4c4" />
          <polygon points="112,50 118,18 91,36" fill="#e6a066" stroke="#6c452d" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="110,45 114,25 97,37" fill="#f8b4c4" />

          {/* Head */}
          <circle cx="80" cy="68" r="35" fill="#e6a066" stroke="#6c452d" strokeWidth="2.4" />
          {/* Tabby forehead stripes */}
          <path d="M80 34 v10 M71 36 l2 8 M89 36 l-2 8" stroke="#b56734" strokeWidth="3" strokeLinecap="round" />
          {/* White muzzle */}
          <ellipse cx="80" cy="79" rx="18" ry="13" fill="#fff5e9" />

          {/* Glossy puppy eyes */}
          <motion.g
            animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
            transition={{ duration: 3.4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
            style={{ transformOrigin: '80px 64px' }}
          >
            <circle cx="64" cy="64" r="6.5" fill="#2d1e1b" />
            <circle cx="62" cy="61.5" r="2.3" fill="#ffffff" />
            <circle cx="66.2" cy="66.5" r="1" fill="#ffffff" />
            <circle cx="96" cy="64" r="6.5" fill="#2d1e1b" />
            <circle cx="94" cy="61.5" r="2.3" fill="#ffffff" />
            <circle cx="98.2" cy="66.5" r="1" fill="#ffffff" />
          </motion.g>

          {/* Blush */}
          <ellipse cx="53" cy="74" rx="6.5" ry="3.8" fill="#fb7185" opacity="0.55" />
          <ellipse cx="107" cy="74" rx="6.5" ry="3.8" fill="#fb7185" opacity="0.55" />

          {/* Nose & cute :3 mouth */}
          <polygon points="80,76 76.5,72 83.5,72" fill="#f472b6" />
          <path d="M74 80 Q77 84 80 79 Q83 84 86 80" fill="none" stroke="#6c452d" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      </motion.div>
    </motion.div>
  );
}
