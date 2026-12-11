import React from 'react';
import { motion } from 'framer-motion';

/* Stage 1: Grey-and-white tabby cat making heart hands (I Am Sorry) */
export function HeartCat() {
  return (
    <motion.div
      animate={{ y: [0, -5, 0], scale: [1, 1.02, 1] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-40 h-40 sm:w-44 sm:h-44 select-none sticker-shadow"
    >
      <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
        {/* White sticker border */}
        <g stroke="#fffdf9" strokeWidth="12" strokeLinejoin="round" fill="#fffdf9">
          <ellipse cx="100" cy="144" rx="48" ry="38" />
          <circle cx="100" cy="84" r="46" />
          <polygon points="58,64 52,26 84,46" />
          <polygon points="142,64 148,26 116,46" />
        </g>

        {/* Body */}
        <ellipse cx="100" cy="144" rx="46" ry="36" fill="#c7b8b3" stroke="#5b4a47" strokeWidth="2.5" />
        <ellipse cx="100" cy="148" rx="28" ry="26" fill="#fffaf7" />

        {/* Ears */}
        <polygon points="58,64 52,26 84,46" fill="#b4a39d" stroke="#5b4a47" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="62,58 58,34 78,48" fill="#f7b7c6" />
        <polygon points="142,64 148,26 116,46" fill="#b4a39d" stroke="#5b4a47" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="138,58 142,34 122,48" fill="#f7b7c6" />

        {/* Head */}
        <circle cx="100" cy="84" r="45" fill="#c7b8b3" stroke="#5b4a47" strokeWidth="2.5" />
        {/* White face patch */}
        <path d="M68 88 C68 68, 86 64, 100 72 C114 64, 132 68, 132 88 C132 114, 118 124, 100 124 C82 124, 68 114, 68 88 Z" fill="#fffaf7" />
        {/* Tabby stripes */}
        <path d="M100 40 v12 M88 43 l3 10 M112 43 l-3 10" stroke="#857470" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M58 84 h10 M58 92 h9 M142 84 h-10 M142 92 h-9" stroke="#857470" strokeWidth="2.5" strokeLinecap="round" />

        {/* Big glossy pleading eyes */}
        <motion.g
          animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
          style={{ transformOrigin: '100px 80px' }}
        >
          <circle cx="80" cy="80" r="8.5" fill="#231a18" />
          <circle cx="77.5" cy="77" r="3" fill="#ffffff" />
          <circle cx="82.5" cy="83" r="1.4" fill="#ffffff" />
          <circle cx="120" cy="80" r="8.5" fill="#231a18" />
          <circle cx="117.5" cy="77" r="3" fill="#ffffff" />
          <circle cx="122.5" cy="83" r="1.4" fill="#ffffff" />
        </motion.g>

        {/* Blush */}
        <ellipse cx="67" cy="92" rx="7" ry="4" fill="#f472b6" opacity="0.55" />
        <ellipse cx="133" cy="92" rx="7" ry="4" fill="#f472b6" opacity="0.55" />

        {/* Nose & soft cat mouth */}
        <polygon points="100,90 96,85 104,85" fill="#f48fa4" />
        <path d="M93 95 Q96.5 99 100 94 Q103.5 99 107 95" fill="none" stroke="#5b4a47" strokeWidth="2.2" strokeLinecap="round" />

        {/* Paws making heart hands */}
        <motion.g
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '100px 140px' }}
        >
          <path d="M68 142 Q76 122 93 130 Q100 135 100 144" fill="#fffaf7" stroke="#5b4a47" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M132 142 Q124 122 107 130 Q100 135 100 144" fill="#fffaf7" stroke="#5b4a47" strokeWidth="2.4" strokeLinecap="round" />
          {/* Little pink heart inside the paws */}
          <path
            d="M100 148 l-9-9 a6.5 6.5 0 0 1 9-9.2 a6.5 6.5 0 0 1 9 9.2 z"
            fill="#fb7185"
            stroke="#fffdf9"
            strokeWidth="1.5"
          />
        </motion.g>

        {/* Floating mini hearts */}
        <motion.path
          d="M156 54 l-5-5 a3.5 3.5 0 0 1 5-5 a3.5 3.5 0 0 1 5 5 z"
          fill="#f43f5e"
          animate={{ y: [0, -14, -22], opacity: [0, 1, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        />
      </svg>
    </motion.div>
  );
}

/* Stage 2: Adorable chubby pink-and-white piglet looking up (Pleaseeeeee) */
export function SadPiglet() {
  return (
    <motion.div
      animate={{ y: [0, -4, 0], rotate: [-1.5, 1.5, -1.5] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-40 h-40 sm:w-44 sm:h-44 select-none sticker-shadow"
    >
      <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
        <g stroke="#fffdf9" strokeWidth="12" strokeLinejoin="round" fill="#fffdf9">
          <ellipse cx="100" cy="140" rx="46" ry="38" />
          <circle cx="100" cy="92" r="48" />
          <ellipse cx="62" cy="54" rx="16" ry="20" transform="rotate(-28 62 54)" />
          <ellipse cx="138" cy="54" rx="16" ry="20" transform="rotate(28 138 54)" />
        </g>

        {/* Body */}
        <ellipse cx="100" cy="142" rx="44" ry="36" fill="#ffd8e2" stroke="#7d4f5a" strokeWidth="2.5" />
        {/* Little front trotters */}
        <ellipse cx="82" cy="164" rx="10" ry="14" fill="#ffc2d1" stroke="#7d4f5a" strokeWidth="2.2" />
        <ellipse cx="118" cy="164" rx="10" ry="14" fill="#ffc2d1" stroke="#7d4f5a" strokeWidth="2.2" />

        {/* Ears */}
        <ellipse cx="62" cy="54" rx="15" ry="19" transform="rotate(-28 62 54)" fill="#ffb5c7" stroke="#7d4f5a" strokeWidth="2.4" />
        <ellipse cx="62" cy="56" rx="8" ry="11" transform="rotate(-28 62 56)" fill="#ff8da8" />
        <ellipse cx="138" cy="54" rx="15" ry="19" transform="rotate(28 138 54)" fill="#ffb5c7" stroke="#7d4f5a" strokeWidth="2.4" />
        <ellipse cx="138" cy="56" rx="8" ry="11" transform="rotate(28 138 56)" fill="#ff8da8" />

        {/* Head */}
        <circle cx="100" cy="92" r="46" fill="#ffe5ec" stroke="#7d4f5a" strokeWidth="2.5" />

        {/* Teary glossy eyes */}
        <g>
          <circle cx="77" cy="84" r="9" fill="#23191c" />
          <circle cx="74" cy="80.5" r="3.2" fill="#ffffff" />
          <circle cx="80" cy="87" r="1.5" fill="#ffffff" />
          <circle cx="123" cy="84" r="9" fill="#23191c" />
          <circle cx="120" cy="80.5" r="3.2" fill="#ffffff" />
          <circle cx="126" cy="87" r="1.5" fill="#ffffff" />
          {/* Sad eyebrows */}
          <path d="M67 71 Q76 66 84 72" fill="none" stroke="#7d4f5a" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M133 71 Q124 66 116 72" fill="none" stroke="#7d4f5a" strokeWidth="2.4" strokeLinecap="round" />
        </g>

        {/* Animated teardrop */}
        <motion.ellipse
          cx="73"
          cy="96"
          rx="3"
          ry="4.5"
          fill="#60a5fa"
          animate={{ y: [0, 14], opacity: [0.95, 0] }}
          transition={{ duration: 1.3, repeat: Infinity }}
        />

        {/* Rosy cheeks */}
        <ellipse cx="62" cy="98" rx="8" ry="4.5" fill="#fb7185" opacity="0.5" />
        <ellipse cx="138" cy="98" rx="8" ry="4.5" fill="#fb7185" opacity="0.5" />

        {/* Piggy snout */}
        <ellipse cx="100" cy="102" rx="18" ry="13" fill="#ff9eb5" stroke="#7d4f5a" strokeWidth="2.3" />
        <ellipse cx="94" cy="102" rx="3.2" ry="4.5" fill="#7d4f5a" />
        <ellipse cx="106" cy="102" rx="3.2" ry="4.5" fill="#7d4f5a" />

        {/* Tiny sad quivering lip */}
        <path d="M94 120 Q100 116 106 120" fill="none" stroke="#7d4f5a" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}

/* Stage 3: Cute ginger kitten wrapped cozily in a pink blanket (Are you sure?) */
export function BlanketCat() {
  return (
    <motion.div
      animate={{ rotate: [-2.5, 2.5, -2.5], y: [0, -3, 0] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-40 h-40 sm:w-44 sm:h-44 select-none sticker-shadow"
    >
      <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
        <g stroke="#fffdf9" strokeWidth="12" strokeLinejoin="round" fill="#fffdf9">
          <path d="M46 156 C40 100, 56 54, 100 54 C144 54, 160 100, 154 156 C152 174, 48 174, 46 156 Z" />
        </g>

        {/* Outer pink blanket burrito */}
        <path
          d="M46 156 C40 96, 58 52, 100 52 C142 52, 160 96, 154 156 C152 174, 48 174, 46 156 Z"
          fill="#f9a8c9"
          stroke="#7b4a5e"
          strokeWidth="2.6"
        />
        {/* Blanket folds */}
        <path d="M50 132 Q100 146 150 132" fill="none" stroke="#d97aa2" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M56 150 Q100 162 144 150" fill="none" stroke="#d97aa2" strokeWidth="2.2" strokeLinecap="round" />

        {/* Peeking Kitten Face */}
        <circle cx="100" cy="94" r="34" fill="#f4b179" stroke="#6c452d" strokeWidth="2.4" />
        {/* Little ears peeking under hood */}
        <polygon points="72,72 68,54 84,64" fill="#f4b179" stroke="#6c452d" strokeWidth="2.2" />
        <polygon points="128,72 132,54 116,64" fill="#f4b179" stroke="#6c452d" strokeWidth="2.2" />
        {/* White muzzle */}
        <ellipse cx="100" cy="105" rx="18" ry="13" fill="#fff6eb" />
        {/* Forehead stripes */}
        <path d="M100 62 v9 M91 64 l2 7 M109 64 l-2 7" stroke="#c2723b" strokeWidth="2.6" strokeLinecap="round" />

        {/* Huge round puppy eyes */}
        <motion.g
          animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
          style={{ transformOrigin: '100px 92px' }}
        >
          <circle cx="85" cy="92" r="7.5" fill="#231917" />
          <circle cx="83" cy="89.5" r="2.8" fill="#ffffff" />
          <circle cx="87.5" cy="95" r="1.2" fill="#ffffff" />
          <circle cx="115" cy="92" r="7.5" fill="#231917" />
          <circle cx="113" cy="89.5" r="2.8" fill="#ffffff" />
          <circle cx="117.5" cy="95" r="1.2" fill="#ffffff" />
        </motion.g>

        {/* Blush & nose */}
        <ellipse cx="75" cy="101" rx="5.5" ry="3.2" fill="#fb7185" opacity="0.55" />
        <ellipse cx="125" cy="101" rx="5.5" ry="3.2" fill="#fb7185" opacity="0.55" />
        <polygon points="100,101 97,97 103,97" fill="#f472b6" />
        <path d="M94 106 Q97 109 100 105 Q103 109 106 106" fill="none" stroke="#6c452d" strokeWidth="2" strokeLinecap="round" />

        {/* Blanket hood rim overlapping */}
        <path
          d="M64 114 C64 78, 76 62, 100 62 C124 62, 136 78, 136 114 C122 126, 78 126, 64 114 Z"
          fill="none"
          stroke="#f472a8"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}

/* Stage 4: Calico cat holding out a bouquet of roses (Flowers for you) */
export function FlowerCat() {
  return (
    <motion.div
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-40 h-40 sm:w-44 sm:h-44 select-none sticker-shadow"
    >
      <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
        <g stroke="#fffdf9" strokeWidth="12" strokeLinejoin="round" fill="#fffdf9">
          <ellipse cx="96" cy="142" rx="44" ry="38" />
          <circle cx="96" cy="82" r="42" />
          <polygon points="58,62 52,26 82,45" />
          <polygon points="134,62 140,26 110,45" />
        </g>

        {/* Body */}
        <ellipse cx="96" cy="142" rx="42" ry="36" fill="#fffaf5" stroke="#594642" strokeWidth="2.5" />
        {/* Calico patches */}
        <ellipse cx="122" cy="138" rx="14" ry="18" fill="#e59a62" opacity="0.85" />

        {/* Ears */}
        <polygon points="58,62 52,26 82,45" fill="#4f4342" stroke="#4f4342" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="61,57 57,34 77,46" fill="#f7b7c6" />
        <polygon points="134,62 140,26 110,45" fill="#e59a62" stroke="#594642" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="131,57 135,34 115,46" fill="#f7b7c6" />

        {/* Head */}
        <circle cx="96" cy="82" r="41" fill="#fffaf5" stroke="#594642" strokeWidth="2.5" />
        <path d="M56 76 C58 52, 78 40, 95 44 C86 58, 76 74, 56 76 Z" fill="#4f4342" />
        <path d="M136 74 C132 50, 114 40, 100 44 C108 58, 120 72, 136 74 Z" fill="#e59a62" />

        {/* Hopeful eyes */}
        <circle cx="78" cy="82" r="7.5" fill="#231a18" />
        <circle cx="76" cy="79.5" r="2.6" fill="#ffffff" />
        <circle cx="114" cy="82" r="7.5" fill="#231a18" />
        <circle cx="112" cy="79.5" r="2.6" fill="#ffffff" />

        <ellipse cx="67" cy="93" rx="6" ry="3.5" fill="#fb7185" opacity="0.55" />
        <ellipse cx="125" cy="93" rx="6" ry="3.5" fill="#fb7185" opacity="0.55" />
        <polygon points="96,91 92.5,86.5 99.5,86.5" fill="#f472b6" />
        <path d="M90 95 Q93 99 96 94 Q99 99 102 95" fill="none" stroke="#594642" strokeWidth="2" strokeLinecap="round" />

        {/* Bouquet of roses held forward */}
        <motion.g
          animate={{ rotate: [-3, 3, -3] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '115px 145px' }}
        >
          {/* Wrapping cone */}
          <polygon points="104,132 146,120 124,174" fill="#fde68a" stroke="#785b3a" strokeWidth="2" strokeLinejoin="round" />
          <path d="M113 152 Q124 156 134 148" fill="none" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" />
          {/* Leaves */}
          <ellipse cx="110" cy="122" rx="10" ry="5" transform="rotate(-35 110 122)" fill="#4ade80" stroke="#166534" strokeWidth="1.5" />
          <ellipse cx="144" cy="116" rx="10" ry="5" transform="rotate(25 144 116)" fill="#4ade80" stroke="#166534" strokeWidth="1.5" />
          {/* Roses */}
          <circle cx="116" cy="118" r="10" fill="#fb7185" stroke="#9f1239" strokeWidth="1.6" />
          <circle cx="136" cy="114" r="10" fill="#f43f5e" stroke="#9f1239" strokeWidth="1.6" />
          <circle cx="126" cy="106" r="11" fill="#fda4af" stroke="#9f1239" strokeWidth="1.6" />
          <path d="M122 106 Q126 102 130 106" fill="none" stroke="#be123c" strokeWidth="1.5" />
        </motion.g>

        {/* Paws holding bouquet */}
        <ellipse cx="94" cy="144" rx="11" ry="8" fill="#fffaf5" stroke="#594642" strokeWidth="2.2" />
      </svg>
    </motion.div>
  );
}

/* Stage 5: Ginger kitten holding a cute frosted strawberry cake (Okay Cake too...) */
export function CakeCat() {
  return (
    <motion.div
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-40 h-40 sm:w-44 sm:h-44 select-none sticker-shadow"
    >
      <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
        <g stroke="#fffdf9" strokeWidth="12" strokeLinejoin="round" fill="#fffdf9">
          <ellipse cx="88" cy="142" rx="40" ry="38" />
          <circle cx="88" cy="82" r="40" />
          <polygon points="54,62 48,26 76,46" />
          <polygon points="122,62 128,26 100,46" />
        </g>

        {/* Body */}
        <ellipse cx="88" cy="142" rx="38" ry="36" fill="#eba46b" stroke="#6c452d" strokeWidth="2.5" />
        <ellipse cx="88" cy="146" rx="22" ry="26" fill="#fff5e9" />

        {/* Ears */}
        <polygon points="54,62 48,26 76,46" fill="#eba46b" stroke="#6c452d" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="57,57 53,34 71,47" fill="#f8b4c4" />
        <polygon points="122,62 128,26 100,46" fill="#eba46b" stroke="#6c452d" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="119,57 123,34 105,47" fill="#f8b4c4" />

        {/* Head */}
        <circle cx="88" cy="82" r="39" fill="#eba46b" stroke="#6c452d" strokeWidth="2.5" />
        <ellipse cx="88" cy="93" rx="20" ry="14" fill="#fff5e9" />
        <path d="M88 44 v10 M78 46 l2 8 M98 46 l-2 8" stroke="#bd6f38" strokeWidth="2.8" strokeLinecap="round" />

        {/* Eyes */}
        <circle cx="72" cy="78" r="7" fill="#231a18" />
        <circle cx="70" cy="75.5" r="2.5" fill="#ffffff" />
        <circle cx="104" cy="78" r="7" fill="#231a18" />
        <circle cx="102" cy="75.5" r="2.5" fill="#ffffff" />

        <ellipse cx="62" cy="88" rx="5.5" ry="3.2" fill="#fb7185" opacity="0.55" />
        <ellipse cx="114" cy="88" rx="5.5" ry="3.2" fill="#fb7185" opacity="0.55" />
        <polygon points="88,87 85,83 91,83" fill="#f472b6" />
        <path d="M82 91 Q85 95 88 90 Q91 95 94 91" fill="none" stroke="#6c452d" strokeWidth="2" strokeLinecap="round" />

        {/* Cake held out on right */}
        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Plate */}
          <ellipse cx="144" cy="150" rx="30" ry="8" fill="#ffffff" stroke="#9ca3af" strokeWidth="2" />
          {/* Cake base */}
          <rect x="122" y="122" width="44" height="26" rx="5" fill="#fde68a" stroke="#785b3a" strokeWidth="2" />
          {/* Strawberry frosting drip */}
          <path
            d="M122 128 Q128 134 134 128 Q140 135 146 128 Q152 134 158 128 Q163 132 166 126 L166 122 Q166 118 160 118 L128 118 Q122 118 122 122 Z"
            fill="#fb7185"
            stroke="#9f1239"
            strokeWidth="1.6"
          />
          {/* Top strawberry */}
          <path d="M144 104 C138 104, 136 114, 144 118 C152 114, 150 104, 144 104 Z" fill="#e11d48" />
          <path d="M141 104 L144 100 L147 104" fill="#4ade80" />
        </motion.g>

        {/* Paws supporting plate */}
        <ellipse cx="114" cy="144" rx="11" ry="8" fill="#fff5e9" stroke="#6c452d" strokeWidth="2.2" />
      </svg>
    </motion.div>
  );
}

/* Stage 6: Grey/white cat offering steaming momos (Momos?) */
export function MomoCat() {
  return (
    <motion.div
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-40 h-40 sm:w-44 sm:h-44 select-none sticker-shadow"
    >
      <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
        <g stroke="#fffdf9" strokeWidth="12" strokeLinejoin="round" fill="#fffdf9">
          <ellipse cx="102" cy="142" rx="44" ry="38" />
          <circle cx="102" cy="82" r="42" />
          <polygon points="64,62 58,26 88,45" />
          <polygon points="140,62 146,26 116,45" />
        </g>

        {/* Body */}
        <ellipse cx="102" cy="142" rx="42" ry="36" fill="#9ca3af" stroke="#4b5563" strokeWidth="2.5" />
        <ellipse cx="102" cy="146" rx="26" ry="26" fill="#ffffff" />

        {/* Ears */}
        <polygon points="64,62 58,26 88,45" fill="#9ca3af" stroke="#4b5563" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="67,57 63,34 83,46" fill="#f9a8d4" />
        <polygon points="140,62 146,26 116,45" fill="#9ca3af" stroke="#4b5563" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="137,57 141,34 121,46" fill="#f9a8d4" />

        {/* Head */}
        <circle cx="102" cy="82" r="41" fill="#9ca3af" stroke="#4b5563" strokeWidth="2.5" />
        <path d="M72 88 C74 66, 92 64, 102 72 C112 64, 130 66, 132 88 C132 114, 118 122, 102 122 C86 122, 72 114, 72 88 Z" fill="#ffffff" />

        {/* Eyes */}
        <circle cx="85" cy="82" r="7" fill="#1f2937" />
        <circle cx="83" cy="79.5" r="2.5" fill="#ffffff" />
        <circle cx="119" cy="82" r="7" fill="#1f2937" />
        <circle cx="117" cy="79.5" r="2.5" fill="#ffffff" />

        <ellipse cx="73" cy="92" rx="5.5" ry="3.2" fill="#fb7185" opacity="0.55" />
        <ellipse cx="131" cy="92" rx="5.5" ry="3.2" fill="#fb7185" opacity="0.55" />
        <polygon points="102,91 98.5,86.5 105.5,86.5" fill="#f472b6" />
        <path d="M96 95 Q99 99 102 94 Q105 99 108 95" fill="none" stroke="#4b5563" strokeWidth="2" strokeLinecap="round" />

        {/* Bamboo steamer / plate of momos held on left-front */}
        <g transform="translate(18, 102)">
          {/* Rising steam wisps */}
          <motion.path
            d="M22 14 Q18 6 24 -2"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            animate={{ y: [0, -8], opacity: [0.85, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <motion.path
            d="M38 12 Q42 4 36 -4"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            animate={{ y: [0, -8], opacity: [0.85, 0] }}
            transition={{ duration: 1.5, delay: 0.5, repeat: Infinity }}
          />
          <motion.path
            d="M52 15 Q48 7 54 -1"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            animate={{ y: [0, -8], opacity: [0.85, 0] }}
            transition={{ duration: 1.5, delay: 0.9, repeat: Infinity }}
          />
          {/* Steamer basket */}
          <ellipse cx="38" cy="48" rx="32" ry="12" fill="#d9a066" stroke="#784922" strokeWidth="2.2" />
          <rect x="6" y="34" width="64" height="14" fill="#e6b884" stroke="#784922" strokeWidth="2.2" />
          <ellipse cx="38" cy="34" rx="32" ry="11" fill="#f3d5a5" stroke="#784922" strokeWidth="2.2" />
          {/* Three plump momos / dumplings */}
          <path d="M16 35 C16 20, 34 20, 34 35 Z" fill="#fffdf7" stroke="#c8b8a2" strokeWidth="1.6" />
          <path d="M40 35 C40 20, 58 20, 58 35 Z" fill="#fffdf7" stroke="#c8b8a2" strokeWidth="1.6" />
          <path d="M27 38 C27 22, 47 22, 47 38 Z" fill="#fffef9" stroke="#c8b8a2" strokeWidth="1.6" />
          {/* Red spicy chutney dip cup */}
          <circle cx="58" cy="37" r="6" fill="#ef4444" stroke="#991b1b" strokeWidth="1.2" />
        </g>

        {/* Paws */}
        <ellipse cx="80" cy="146" rx="10" ry="8" fill="#ffffff" stroke="#4b5563" strokeWidth="2.2" />
      </svg>
    </motion.div>
  );
}
