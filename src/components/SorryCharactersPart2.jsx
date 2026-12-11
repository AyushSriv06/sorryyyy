import React from 'react';
import { motion } from 'framer-motion';

/* Stage 7: Grey kitten with red knapsack/bag ready to leave (Okay I'm leaving now, don't miss me) */
export function LeavingCat() {
  return (
    <motion.div
      animate={{ x: [0, 3, 0], y: [0, -3, 0] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-40 h-40 sm:w-44 sm:h-44 select-none sticker-shadow"
    >
      <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
        <g stroke="#fffdf9" strokeWidth="12" strokeLinejoin="round" fill="#fffdf9">
          <ellipse cx="92" cy="142" rx="38" ry="38" />
          <circle cx="92" cy="82" r="38" />
          <polygon points="60,64 54,28 82,47" />
          <polygon points="124,64 130,28 102,47" />
          <circle cx="144" cy="148" r="22" />
        </g>

        {/* Body */}
        <ellipse cx="92" cy="142" rx="36" ry="36" fill="#9ca3af" stroke="#4b5563" strokeWidth="2.5" />
        <ellipse cx="92" cy="148" rx="22" ry="26" fill="#f3f4f6" />
        <ellipse cx="76" cy="174" rx="11" ry="7" fill="#f3f4f6" stroke="#4b5563" strokeWidth="2.2" />
        <ellipse cx="108" cy="174" rx="11" ry="7" fill="#f3f4f6" stroke="#4b5563" strokeWidth="2.2" />

        {/* Ears */}
        <polygon points="60,64 54,28 82,47" fill="#9ca3af" stroke="#4b5563" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="63,58 59,36 77,48" fill="#f9a8d4" />
        <polygon points="124,64 130,28 102,47" fill="#9ca3af" stroke="#4b5563" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="121,58 125,36 107,48" fill="#f9a8d4" />

        {/* Head */}
        <circle cx="92" cy="82" r="37" fill="#9ca3af" stroke="#4b5563" strokeWidth="2.5" />
        <ellipse cx="92" cy="94" rx="20" ry="15" fill="#f9fafb" />

        {/* Sad watery eyes */}
        <circle cx="77" cy="80" r="7" fill="#1f2937" />
        <circle cx="75" cy="77.5" r="2.6" fill="#ffffff" />
        <circle cx="107" cy="80" r="7" fill="#1f2937" />
        <circle cx="105" cy="77.5" r="2.6" fill="#ffffff" />
        <path d="M68 69 Q76 64 83 70" fill="none" stroke="#4b5563" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M116 69 Q108 64 101 70" fill="none" stroke="#4b5563" strokeWidth="2.2" strokeLinecap="round" />

        {/* Tiny teardrop */}
        <motion.ellipse
          cx="73"
          cy="90"
          rx="2.6"
          ry="4"
          fill="#60a5fa"
          animate={{ y: [0, 12], opacity: [0.95, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        />

        <polygon points="92,90 89,86 95,86" fill="#f472b6" />
        <path d="M87 97 Q92 94 97 97" fill="none" stroke="#4b5563" strokeWidth="2" strokeLinecap="round" />

        {/* Little red travel bag / bindle */}
        <g transform="translate(122, 124)">
          <line x1="-10" y1="-14" x2="26" y2="6" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
          <path d="M12 4 C28 -2, 42 12, 40 28 C38 42, 12 44, 6 28 C2 16, 4 8, 12 4 Z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2.2" />
          <path d="M14 14 Q24 22 32 14" fill="none" stroke="#fca5a5" strokeWidth="2" strokeLinecap="round" />
          <circle cx="18" cy="28" r="3" fill="#fef2f2" opacity="0.8" />
        </g>

        {/* Paw holding stick */}
        <ellipse cx="116" cy="126" rx="9" ry="7" fill="#f3f4f6" stroke="#4b5563" strokeWidth="2" />
      </svg>
    </motion.div>
  );
}

/* Stage 8: Wide-eyed ginger cat with huge pleading eyes (Pleaseeeeeeeeee...) */
export function PleadingCat() {
  return (
    <motion.div
      animate={{ scale: [1, 1.04, 1], y: [0, -4, 0] }}
      transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-40 h-40 sm:w-44 sm:h-44 select-none sticker-shadow"
    >
      <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
        <g stroke="#fffdf9" strokeWidth="12" strokeLinejoin="round" fill="#fffdf9">
          <ellipse cx="100" cy="146" rx="44" ry="34" />
          <circle cx="100" cy="88" r="48" />
          <polygon points="56,64 52,26 84,45" />
          <polygon points="144,64 148,26 116,45" />
        </g>

        {/* Body */}
        <ellipse cx="100" cy="146" rx="42" ry="32" fill="#eda369" stroke="#6c452d" strokeWidth="2.5" />
        <ellipse cx="100" cy="150" rx="26" ry="22" fill="#fff6eb" />

        {/* Ears drooped slightly */}
        <polygon points="56,64 48,30 82,46" fill="#eda369" stroke="#6c452d" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="60,59 54,37 76,48" fill="#f8b4c4" />
        <polygon points="144,64 152,30 118,46" fill="#eda369" stroke="#6c452d" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="140,59 146,37 124,48" fill="#f8b4c4" />

        {/* Head */}
        <circle cx="100" cy="88" r="46" fill="#eda369" stroke="#6c452d" strokeWidth="2.5" />
        <ellipse cx="100" cy="106" rx="24" ry="16" fill="#fff6eb" />

        {/* Huge Puss-in-Boots sparkling eyes */}
        <circle cx="77" cy="84" r="13.5" fill="#1e1514" />
        <circle cx="73" cy="79" r="5" fill="#ffffff" />
        <circle cx="82" cy="89" r="2.2" fill="#ffffff" />
        <circle cx="123" cy="84" r="13.5" fill="#1e1514" />
        <circle cx="119" cy="79" r="5" fill="#ffffff" />
        <circle cx="128" cy="89" r="2.2" fill="#ffffff" />

        {/* Shimmering stars inside eyes */}
        <motion.circle
          cx="79"
          cy="77"
          r="1.6"
          fill="#fef08a"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
        <motion.circle
          cx="125"
          cy="77"
          r="1.6"
          fill="#fef08a"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.2, delay: 0.3, repeat: Infinity }}
        />

        {/* Blush & nose */}
        <ellipse cx="60" cy="99" rx="7" ry="4" fill="#fb7185" opacity="0.55" />
        <ellipse cx="140" cy="99" rx="7" ry="4" fill="#fb7185" opacity="0.55" />
        <polygon points="100,101 96,96 104,96" fill="#f472b6" />
        <path d="M93 108 Q100 103 107 108" fill="none" stroke="#6c452d" strokeWidth="2.2" strokeLinecap="round" />

        {/* Little paws clasped */}
        <ellipse cx="88" cy="144" rx="11" ry="14" transform="rotate(14 88 144)" fill="#fff6eb" stroke="#6c452d" strokeWidth="2.2" />
        <ellipse cx="112" cy="144" rx="11" ry="14" transform="rotate(-14 112 144)" fill="#fff6eb" stroke="#6c452d" strokeWidth="2.2" />
      </svg>
    </motion.div>
  );
}

/* Stage 9: Chubby white bunny in playful boxing/karate fighting pose (Wanna fight?) */
export function FightBunny() {
  return (
    <motion.div
      animate={{ y: [0, -8, 0], rotate: [-4, 4, -4] }}
      transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-40 h-40 sm:w-44 sm:h-44 select-none sticker-shadow"
    >
      <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
        <g stroke="#fffdf9" strokeWidth="12" strokeLinejoin="round" fill="#fffdf9">
          <ellipse cx="78" cy="40" rx="13" ry="30" transform="rotate(-12 78 40)" />
          <ellipse cx="116" cy="38" rx="13" ry="30" transform="rotate(14 116 38)" />
          <circle cx="96" cy="84" r="36" />
          <ellipse cx="96" cy="136" rx="34" ry="32" />
          <ellipse cx="52" cy="116" rx="14" ry="12" />
          <ellipse cx="144" cy="112" rx="14" ry="12" />
        </g>

        {/* Ears */}
        <ellipse cx="78" cy="40" rx="12" ry="29" transform="rotate(-12 78 40)" fill="#ffffff" stroke="#5b5055" strokeWidth="2.4" />
        <ellipse cx="78" cy="42" rx="6" ry="19" transform="rotate(-12 78 42)" fill="#fbcfe8" />
        <ellipse cx="116" cy="38" rx="12" ry="29" transform="rotate(14 116 38)" fill="#ffffff" stroke="#5b5055" strokeWidth="2.4" />
        <ellipse cx="116" cy="40" rx="6" ry="19" transform="rotate(14 116 40)" fill="#fbcfe8" />

        {/* Body in kicking/fighting stance */}
        <ellipse cx="96" cy="136" rx="33" ry="30" fill="#ffffff" stroke="#5b5055" strokeWidth="2.4" />
        {/* Legs */}
        <ellipse cx="72" cy="166" rx="12" ry="16" transform="rotate(18 72 166)" fill="#ffffff" stroke="#5b5055" strokeWidth="2.4" />
        <ellipse cx="126" cy="162" rx="18" ry="11" transform="rotate(-16 126 162)" fill="#ffffff" stroke="#5b5055" strokeWidth="2.4" />

        {/* Head */}
        <circle cx="96" cy="84" r="35" fill="#ffffff" stroke="#5b5055" strokeWidth="2.4" />
        {/* Determined cute brows & eyes */}
        <circle cx="82" cy="82" r="5" fill="#272024" />
        <circle cx="80.5" cy="80" r="1.8" fill="#ffffff" />
        <circle cx="110" cy="82" r="5" fill="#272024" />
        <circle cx="108.5" cy="80" r="1.8" fill="#ffffff" />
        <path d="M75 73 L88 77" stroke="#5b5055" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M117 73 L104 77" stroke="#5b5055" strokeWidth="2.4" strokeLinecap="round" />

        <ellipse cx="70" cy="91" rx="6" ry="3.5" fill="#f9a8d4" opacity="0.7" />
        <ellipse cx="122" cy="91" rx="6" ry="3.5" fill="#f9a8d4" opacity="0.7" />
        <polygon points="96,90 93,86 99,86" fill="#f472b6" />
        <path d="M90 96 Q96 92 102 96" fill="none" stroke="#5b5055" strokeWidth="2" strokeLinecap="round" />

        {/* Boxing/Karate paws up */}
        <motion.g
          animate={{ x: [-2, 3, -2] }}
          transition={{ duration: 0.45, repeat: Infinity }}
        >
          <ellipse cx="52" cy="116" rx="13" ry="11" fill="#ffffff" stroke="#5b5055" strokeWidth="2.4" />
          <ellipse cx="142" cy="110" rx="13" ry="11" fill="#ffffff" stroke="#5b5055" strokeWidth="2.4" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

/* Stage 10: Same white bunny sitting down with purple bow on head, sniffling & crying (No, I can't fight you) */
export function SadBunny() {
  return (
    <motion.div
      animate={{ y: [0, -3, 0], rotate: [-1, 1, -1] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-40 h-40 sm:w-44 sm:h-44 select-none sticker-shadow"
    >
      <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
        <g stroke="#fffdf9" strokeWidth="12" strokeLinejoin="round" fill="#fffdf9">
          <ellipse cx="78" cy="48" rx="12" ry="28" transform="rotate(-24 78 48)" />
          <ellipse cx="122" cy="48" rx="12" ry="28" transform="rotate(24 122 48)" />
          <circle cx="100" cy="90" r="36" />
          <ellipse cx="100" cy="144" rx="34" ry="32" />
        </g>

        {/* Drooped Ears */}
        <ellipse cx="74" cy="52" rx="11" ry="27" transform="rotate(-26 74 52)" fill="#ffffff" stroke="#5b5055" strokeWidth="2.4" />
        <ellipse cx="74" cy="54" rx="5.5" ry="17" transform="rotate(-26 74 54)" fill="#fbcfe8" />
        <ellipse cx="126" cy="52" rx="11" ry="27" transform="rotate(26 126 52)" fill="#ffffff" stroke="#5b5055" strokeWidth="2.4" />
        <ellipse cx="126" cy="54" rx="5.5" ry="17" transform="rotate(26 126 54)" fill="#fbcfe8" />

        {/* Purple Ribbon Bow on head (exact match to video!) */}
        <g transform="translate(100, 44)">
          <path d="M0 0 L-18 -10 L-14 10 Z" fill="#c084fc" stroke="#6b21a8" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M0 0 L18 -10 L14 10 Z" fill="#c084fc" stroke="#6b21a8" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="0" cy="0" r="5" fill="#a855f7" stroke="#6b21a8" strokeWidth="1.8" />
          <path d="M-2 5 L-8 20 M2 5 L8 20" stroke="#a855f7" strokeWidth="3.5" strokeLinecap="round" />
        </g>

        {/* Body */}
        <ellipse cx="100" cy="144" rx="33" ry="30" fill="#ffffff" stroke="#5b5055" strokeWidth="2.4" />
        <ellipse cx="82" cy="170" rx="12" ry="8" fill="#ffffff" stroke="#5b5055" strokeWidth="2.2" />
        <ellipse cx="118" cy="170" rx="12" ry="8" fill="#ffffff" stroke="#5b5055" strokeWidth="2.2" />

        {/* Head */}
        <circle cx="100" cy="90" r="35" fill="#ffffff" stroke="#5b5055" strokeWidth="2.4" />

        {/* Crying watery eyes */}
        <circle cx="84" cy="88" r="6.5" fill="#272024" />
        <circle cx="82" cy="85.5" r="2.3" fill="#ffffff" />
        <circle cx="116" cy="88" r="6.5" fill="#272024" />
        <circle cx="114" cy="85.5" r="2.3" fill="#ffffff" />
        <path d="M75 78 Q84 73 90 79" fill="none" stroke="#5b5055" strokeWidth="2" strokeLinecap="round" />
        <path d="M125 78 Q116 73 110 79" fill="none" stroke="#5b5055" strokeWidth="2" strokeLinecap="round" />

        {/* Streaming animated tears */}
        <motion.ellipse
          cx="82"
          cy="100"
          rx="3"
          ry="5"
          fill="#60a5fa"
          animate={{ y: [0, 18], opacity: [0.95, 0] }}
          transition={{ duration: 1.1, repeat: Infinity }}
        />
        <motion.ellipse
          cx="118"
          cy="100"
          rx="3"
          ry="5"
          fill="#60a5fa"
          animate={{ y: [0, 18], opacity: [0.95, 0] }}
          transition={{ duration: 1.1, delay: 0.35, repeat: Infinity }}
        />

        <ellipse cx="73" cy="97" rx="5.5" ry="3.2" fill="#f9a8d4" opacity="0.65" />
        <ellipse cx="127" cy="97" rx="5.5" ry="3.2" fill="#f9a8d4" opacity="0.65" />
        <polygon points="100,96 97,92 103,92" fill="#f472b6" />
        <path d="M94 104 Q100 99 106 104" fill="none" stroke="#5b5055" strokeWidth="2" strokeLinecap="round" />

        {/* Little paws wiping/resting */}
        <ellipse cx="86" cy="134" rx="10" ry="12" transform="rotate(20 86 134)" fill="#ffffff" stroke="#5b5055" strokeWidth="2.2" />
        <ellipse cx="114" cy="134" rx="10" ry="12" transform="rotate(-20 114 134)" fill="#ffffff" stroke="#5b5055" strokeWidth="2.2" />
      </svg>
    </motion.div>
  );
}

/* Stage 11: Grey tabby cat pressing paws together in earnest prayer (Please, I won't do it again) */
export function PrayCat() {
  return (
    <motion.div
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-40 h-40 sm:w-44 sm:h-44 select-none sticker-shadow"
    >
      <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
        <g stroke="#fffdf9" strokeWidth="12" strokeLinejoin="round" fill="#fffdf9">
          <ellipse cx="100" cy="144" rx="44" ry="36" />
          <circle cx="100" cy="82" r="42" />
          <polygon points="62,62 56,26 86,46" />
          <polygon points="138,62 144,26 114,46" />
        </g>

        {/* Body */}
        <ellipse cx="100" cy="144" rx="42" ry="34" fill="#a8b0bc" stroke="#475569" strokeWidth="2.5" />
        {/* Cute blue/yellow prayer sleeves/robe accent like in video */}
        <path d="M62 144 C64 126, 82 122, 100 122 C118 122, 136 126, 138 144 L132 174 L68 174 Z" fill="#60a5fa" stroke="#1e40af" strokeWidth="2" />
        <path d="M84 124 L100 164 L116 124 Z" fill="#fde047" />

        {/* Ears */}
        <polygon points="62,62 56,26 86,46" fill="#a8b0bc" stroke="#475569" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="65,57 61,34 81,47" fill="#f9a8d4" />
        <polygon points="138,62 144,26 114,46" fill="#a8b0bc" stroke="#475569" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="135,57 139,34 119,47" fill="#f9a8d4" />

        {/* Head */}
        <circle cx="100" cy="82" r="41" fill="#a8b0bc" stroke="#475569" strokeWidth="2.5" />
        <ellipse cx="100" cy="95" rx="22" ry="15" fill="#f8fafc" />
        <path d="M100 42 v10 M89 44 l2 8 M111 44 l-2 8" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />

        {/* Pleading eyes */}
        <circle cx="82" cy="79" r="8" fill="#1e293b" />
        <circle cx="80" cy="76" r="2.8" fill="#ffffff" />
        <circle cx="118" cy="79" r="8" fill="#1e293b" />
        <circle cx="116" cy="76" r="2.8" fill="#ffffff" />
        <path d="M72 68 Q82 63 89 69" fill="none" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M128 68 Q118 63 111 69" fill="none" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />

        <ellipse cx="69" cy="90" rx="6" ry="3.4" fill="#fb7185" opacity="0.55" />
        <ellipse cx="131" cy="90" rx="6" ry="3.4" fill="#fb7185" opacity="0.55" />
        <polygon points="100,90 96.5,85.5 103.5,85.5" fill="#f472b6" />
        <path d="M94 98 Q100 94 106 98" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" />

        {/* Praying paws together */}
        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 0.9, repeat: Infinity }}
        >
          <path d="M88 148 Q92 118 100 116 Q108 118 112 148 Z" fill="#f8fafc" stroke="#475569" strokeWidth="2.4" strokeLinejoin="round" />
          <line x1="100" y1="118" x2="100" y2="147" stroke="#94a3b8" strokeWidth="1.8" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

/* Stage 12: Shy brown monkey doing 👉👈 finger poke (You can't click "No" now...) */
export function ShyMonkey() {
  return (
    <motion.div
      animate={{ y: [0, -4, 0], rotate: [-1.5, 1.5, -1.5] }}
      transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-40 h-40 sm:w-44 sm:h-44 select-none sticker-shadow"
    >
      <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
        <g stroke="#fffdf9" strokeWidth="12" strokeLinejoin="round" fill="#fffdf9">
          <circle cx="52" cy="84" r="18" />
          <circle cx="148" cy="84" r="18" />
          <circle cx="100" cy="82" r="42" />
          <ellipse cx="100" cy="144" rx="40" ry="34" />
        </g>

        {/* Big round monkey ears */}
        <circle cx="52" cy="84" r="17" fill="#9c6644" stroke="#582f0e" strokeWidth="2.4" />
        <circle cx="52" cy="84" r="10" fill="#f3d5b5" />
        <circle cx="148" cy="84" r="17" fill="#9c6644" stroke="#582f0e" strokeWidth="2.4" />
        <circle cx="148" cy="84" r="10" fill="#f3d5b5" />

        {/* Body */}
        <ellipse cx="100" cy="144" rx="39" ry="33" fill="#9c6644" stroke="#582f0e" strokeWidth="2.5" />
        <ellipse cx="100" cy="146" rx="24" ry="25" fill="#f3d5b5" />

        {/* Head */}
        <circle cx="100" cy="82" r="41" fill="#9c6644" stroke="#582f0e" strokeWidth="2.5" />
        {/* Peach face mask */}
        <path d="M68 82 C68 62, 86 58, 100 68 C114 58, 132 62, 132 82 C132 108, 118 118, 100 118 C82 118, 68 108, 68 82 Z" fill="#f3d5b5" />

        {/* Shy glossy eyes */}
        <circle cx="84" cy="82" r="7" fill="#231710" />
        <circle cx="82" cy="79.5" r="2.5" fill="#ffffff" />
        <circle cx="116" cy="82" r="7" fill="#231710" />
        <circle cx="114" cy="79.5" r="2.5" fill="#ffffff" />

        {/* Rosy shy blush */}
        <ellipse cx="72" cy="93" rx="6.5" ry="3.8" fill="#fb7185" opacity="0.6" />
        <ellipse cx="128" cy="93" rx="6.5" ry="3.8" fill="#fb7185" opacity="0.6" />
        {/* Little monkey nostrils & cute shy smile */}
        <circle cx="96" cy="93" r="1.8" fill="#582f0e" />
        <circle cx="104" cy="93" r="1.8" fill="#582f0e" />
        <path d="M93 102 Q100 106 107 102" fill="none" stroke="#582f0e" strokeWidth="2.2" strokeLinecap="round" />

        {/* Shy 👉👈 pointing fingers! */}
        <motion.g
          animate={{ scale: [0.97, 1.04, 0.97] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '100px 144px' }}
        >
          {/* Left arm & index finger */}
          <path d="M68 140 Q80 132 95 140" fill="none" stroke="#f3d5b5" strokeWidth="11" strokeLinecap="round" />
          <path d="M68 140 Q80 132 95 140" fill="none" stroke="#582f0e" strokeWidth="2.2" strokeLinecap="round" />
          {/* Right arm & index finger */}
          <path d="M132 140 Q120 132 105 140" fill="none" stroke="#f3d5b5" strokeWidth="11" strokeLinecap="round" />
          <path d="M132 140 Q120 132 105 140" fill="none" stroke="#582f0e" strokeWidth="2.2" strokeLinecap="round" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

/* Stage 13: Cute white chibi doodle holding pastel pink "you are amazing" sign */
export function AmazingDoodle() {
  return (
    <motion.div
      animate={{ y: [0, -7, 0] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-52 h-48 sm:w-56 sm:h-52 select-none"
    >
      <svg viewBox="0 0 240 210" className="w-full h-full overflow-visible">
        {/* Doodle head */}
        <circle cx="120" cy="48" r="28" fill="#fffdf9" stroke="#36282a" strokeWidth="3.5" />
        {/* Happy curved eyes & smile */}
        <circle cx="109" cy="45" r="2.8" fill="#36282a" />
        <circle cx="131" cy="45" r="2.8" fill="#36282a" />
        <ellipse cx="102" cy="52" rx="4.5" ry="2.5" fill="#f9a8d4" />
        <ellipse cx="138" cy="52" rx="4.5" ry="2.5" fill="#f9a8d4" />
        <path d="M114 54 Q120 60 126 54" fill="none" stroke="#36282a" strokeWidth="2.5" strokeLinecap="round" />

        {/* Body & legs */}
        <path d="M98 76 L96 154 M142 76 L144 154" stroke="#36282a" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M100 154 L94 186 Q94 192 102 190 L108 186" fill="none" stroke="#36282a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M140 154 L146 186 Q146 192 138 190 L132 186" fill="none" stroke="#36282a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* White torso fill */}
        <rect x="96" y="76" width="48" height="80" rx="14" fill="#fffdf9" stroke="#36282a" strokeWidth="3.5" />

        {/* Pastel pink sign board */}
        <motion.g
          animate={{ rotate: [-1.5, 1.5, -1.5] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '120px 118px' }}
        >
          <rect x="44" y="84" width="152" height="72" rx="10" fill="#f7b7d2" stroke="#36282a" strokeWidth="3.5" />
          <rect x="52" y="91" width="136" height="58" rx="6" fill="#fce4ef" stroke="#36282a" strokeWidth="1.6" />
          <text
            x="120"
            y="115"
            textAnchor="middle"
            fill="#36282a"
            style={{ fontFamily: "'Patrick Hand', cursive", fontSize: '23px', fontWeight: 700 }}
          >
            you are
          </text>
          <text
            x="120"
            y="141"
            textAnchor="middle"
            fill="#36282a"
            style={{ fontFamily: "'Patrick Hand', cursive", fontSize: '25px', fontWeight: 700 }}
          >
            amazing
          </text>
        </motion.g>

        {/* Little white doodle hands gripping left & right edges of sign */}
        <ellipse cx="44" cy="118" rx="10" ry="7" fill="#fffdf9" stroke="#36282a" strokeWidth="3" />
        <ellipse cx="196" cy="118" rx="10" ry="7" fill="#fffdf9" stroke="#36282a" strokeWidth="3" />

        {/* Celebration hearts & sparkles */}
        <motion.path
          d="M28 56 l-6-6 a4.5 4.5 0 0 1 6-6.2 a4.5 4.5 0 0 1 6 6.2 z"
          fill="#fb7185"
          animate={{ y: [0, -10, 0], scale: [0.9, 1.15, 0.9] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.path
          d="M214 52 l-6-6 a4.5 4.5 0 0 1 6-6.2 a4.5 4.5 0 0 1 6 6.2 z"
          fill="#f43f5e"
          animate={{ y: [0, -12, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 2.3, delay: 0.4, repeat: Infinity }}
        />
        <motion.path
          d="M198 18 l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"
          fill="#f59e0b"
          animate={{ rotate: [0, 45, 0], scale: [0.85, 1.2, 0.85] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          style={{ transformOrigin: '198px 25px' }}
        />
      </svg>
    </motion.div>
  );
}
