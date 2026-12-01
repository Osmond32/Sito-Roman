import React from 'react';

/**
 * Layered organic sage & olive watercolor-style shapes peeking from the right edge,
 * inspired by the editorial botanical mockup.
 */
export const RightSageCluster = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 260 360"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none animate-float-slow ${className}`}
  >
    {/* Upper pale apricot organic lobe */}
    <path
      d="M260 22C210 18 162 56 150 108C138 160 168 206 218 218C234 222 248 220 260 214V22Z"
      fill="#FADCC1"
      fillOpacity="0.82"
    />
    {/* Lower warm soft orange organic wing */}
    <path
      d="M260 148C214 146 156 154 106 168C64 180 44 208 62 232C82 258 144 244 176 266C208 288 226 330 260 346V148Z"
      fill="#F2BE94"
      fillOpacity="0.72"
    />
    {/* Subtle overlapping deeper apricot accent */}
    <path
      d="M260 198C226 196 192 214 182 246C174 272 198 304 260 322V198Z"
      fill="#E49D6E"
      fillOpacity="0.45"
    />
  </svg>
);

/**
 * Warm matte peach organic pebble peeking from the left edge.
 */
export const LeftPeachPebble = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 180 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none animate-float-slow ${className}`}
  >
    <path
      d="M0 24C52 34 104 68 112 118C120 172 72 224 0 242V24Z"
      fill="#F3C197"
      fillOpacity="0.75"
    />
    <path
      d="M0 78C36 86 68 112 72 146C76 184 44 218 0 232V78Z"
      fill="#EEB281"
      fillOpacity="0.45"
    />
  </svg>
);

/**
 * Soft peach organic curve peeking from the right edge (lower sections).
 */
export const RightPeachWave = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 200 280"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none animate-float-slow ${className}`}
  >
    <path
      d="M200 26C142 36 88 82 82 144C76 202 126 248 200 260V26Z"
      fill="#F6CBA6"
      fillOpacity="0.65"
    />
    <path
      d="M200 94C162 104 134 134 132 172C130 208 158 238 200 248V94Z"
      fill="#E9DEC4"
      fillOpacity="0.55"
    />
  </svg>
);

/**
 * Soft sage organic curve peeking from the left edge (lower sections).
 */
export const LeftSagePebble = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 190 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none animate-float-slow ${className}`}
  >
    <path
      d="M0 30C58 38 110 78 116 134C122 188 74 232 0 244V30Z"
      fill="#FADCC1"
      fillOpacity="0.75"
    />
    <path
      d="M0 102C42 108 76 136 80 172C84 206 50 232 0 240V102Z"
      fill="#F0B98D"
      fillOpacity="0.45"
    />
  </svg>
);

/**
 * Delicate botanical line-art branch peeking from the right edge.
 */
export const RightBotanicalSprig = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 150 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none text-olive-700/70 origin-bottom-right animate-sway-slow ${className}`}
  >
    <path
      d="M142 188C112 140 88 88 74 18"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M84 68C60 56 44 38 38 18C58 24 76 42 84 68Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
      fill="#F7DEC7"
      fillOpacity="0.5"
    />
    <path
      d="M90 82C112 68 128 50 136 28C114 34 98 54 90 82Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
      fill="#F7DEC7"
      fillOpacity="0.5"
    />
    <path
      d="M104 118C78 106 58 88 50 66C72 74 92 92 104 118Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
      fill="#F7DEC7"
      fillOpacity="0.45"
    />
    <path
      d="M112 132C132 118 144 100 148 80C128 88 116 106 112 132Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
      fill="#F7DEC7"
      fillOpacity="0.45"
    />
  </svg>
);
