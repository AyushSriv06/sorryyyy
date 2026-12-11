import React from 'react';

export function CardCornerTapes() {
  return (
    <>
      {/* Top-left corner tape */}
      <div
        className="washi-tape pointer-events-none absolute -top-2.5 -left-5 w-16 h-6 -rotate-[32deg] rounded-[2px] z-20"
        aria-hidden="true"
      />
      {/* Top-right corner tape */}
      <div
        className="washi-tape pointer-events-none absolute -top-2.5 -right-5 w-16 h-6 rotate-[32deg] rounded-[2px] z-20"
        aria-hidden="true"
      />
      {/* Bottom-left corner tape */}
      <div
        className="washi-tape pointer-events-none absolute -bottom-2.5 -left-5 w-16 h-6 rotate-[30deg] rounded-[2px] z-20"
        aria-hidden="true"
      />
      {/* Bottom-right corner tape */}
      <div
        className="washi-tape pointer-events-none absolute -bottom-2.5 -right-5 w-16 h-6 -rotate-[30deg] rounded-[2px] z-20"
        aria-hidden="true"
      />
    </>
  );
}

export function LetterNoteTapes() {
  return (
    <>
      {/* Top masking tape strip */}
      <div
        className="washi-tape pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 h-7 -rotate-2 rounded-[2px] z-20"
        aria-hidden="true"
      />
      {/* Bottom masking tape strip */}
      <div
        className="washi-tape pointer-events-none absolute -bottom-3.5 left-1/2 -translate-x-1/2 w-24 h-7 rotate-1 rounded-[2px] z-20"
        aria-hidden="true"
      />
    </>
  );
}
