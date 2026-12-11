import React from 'react';
import { VeterinaryService } from '../data/clinicData';

export function BrandMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M18 8.5C13.5 11.5 11.5 16 11.5 20.5C11.5 24 14.4 26.8 18 26.8C21.6 26.8 24.5 24 24.5 20.5C24.5 16 22.5 11.5 18 8.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M18 13.5V23.5M14.5 18.5H21.5"
        stroke="#D98268"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeroOrganicCurves() {
  return (
    <svg
      viewBox="0 0 640 520"
      fill="none"
      className="w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    >
      <path
        d="M80 420C45 310 95 165 210 105C325 45 485 75 555 180C625 285 570 430 435 470C300 510 115 530 80 420Z"
        stroke="#C9DDBA"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      <path
        d="M140 390C115 305 165 185 265 145C365 105 495 145 530 240C565 335 505 435 390 455C275 475 165 475 140 390Z"
        stroke="#D98268"
        strokeOpacity="0.28"
        strokeWidth="1.25"
        strokeDasharray="6 8"
      />
      <circle cx="520" cy="110" r="34" fill="#C9DDBA" fillOpacity="0.14" />
      <circle cx="96" cy="148" r="18" stroke="#DCEDE8" strokeOpacity="0.25" strokeWidth="1.5" />
    </svg>
  );
}

export function CatAnatomyLineArt({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 260"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Architectural feline profile & wellness meridians */}
      <path
        d="M92 215C96 178 104 148 128 128C152 108 188 106 232 110C264 113 288 104 304 82C312 71 315 56 315 44L328 60L342 46C346 58 345 72 338 86C345 96 346 112 338 126C328 143 310 148 308 170L314 215"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M128 128C105 124 72 135 56 164C44 186 52 212 72 214C86 215 92 204 88 194"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M164 162L158 215M272 162L276 215"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Heart & Respiratory Wellness Arcs */}
      <circle cx="246" cy="136" r="14" stroke="#D98268" strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="246" cy="136" r="4.5" fill="#D98268" />
      <path
        d="M180 132C195 122 216 122 232 132"
        stroke="#123C43"
        strokeOpacity="0.45"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <line x1="36" y1="215" x2="376" y2="215" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
    </svg>
  );
}

export function DogSilhouetteLineArt({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 260"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Architectural canine contour & orthopedic alignment line */}
      <path
        d="M72 140C84 118 104 106 138 108C178 110 218 106 254 96C274 90 290 74 300 54C307 40 322 36 334 42C348 49 354 64 368 68C376 70 380 78 375 86C368 96 350 98 336 98C326 112 318 134 318 164L322 216M284 160L280 216M136 164L130 216M102 152L94 216"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M72 140C54 134 42 118 46 102"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M312 50C302 62 302 78 310 86C318 82 322 66 312 50Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Mobility & Cardiac Wellness Guides */}
      <circle cx="272" cy="132" r="15" stroke="#D98268" strokeWidth="1.5" />
      <path d="M265 132H279M272 125V139" stroke="#D98268" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="122" cy="148" r="11" stroke="#123C43" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="3 3" />
      <line x1="36" y1="216" x2="390" y2="216" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
    </svg>
  );
}

export function ServiceIllustration({
  type,
  className = 'w-12 h-12',
}: {
  type: VeterinaryService['illustrationKey'];
  className?: string;
}) {
  switch (type) {
    case 'consultation':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 10V20C14 25.5228 18.4772 30 24 30C29.5228 30 34 25.5228 34 20V10"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="24" cy="36" r="4" stroke="#D98268" strokeWidth="1.75" />
          <path d="M24 30V32" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="14" cy="10" r="2" fill="currentColor" />
          <circle cx="34" cy="10" r="2" fill="currentColor" />
        </svg>
      );
    case 'preventive':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 7L38 13V23C38 31.8 32 39 24 41.5C16 39 10 31.8 10 23V13L24 7Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M18.5 24L22.2 27.7L30 19.5"
            stroke="#D98268"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'vaccination':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M31 11L37 17M20 22L26 28M15 27L29 13L35 19L21 33L15 33L15 27Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M10 38L15 33" stroke="#D98268" strokeWidth="2" strokeLinecap="round" />
          <path d="M34 14L38 10" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'surgery':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="32" height="32" rx="8" stroke="currentColor" strokeWidth="1.75" />
          <path d="M24 16V32M16 24H32" stroke="#D98268" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'diagnostics':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="10" width="32" height="24" rx="4" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M13 22H18L21 16L25 28L28 22H35"
            stroke="#D98268"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M18 38H30" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'dental':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M17 11C13 11 10 14.5 10 19C10 25 13 31 15.5 36.5C16.5 38.5 19 38.5 20 35.5L22 29C22.6 27.2 25.4 27.2 26 29L28 35.5C29 38.5 31.5 38.5 32.5 36.5C35 31 38 25 38 19C38 14.5 35 11 31 11C28 11 26.2 12.6 24 12.6C21.8 12.6 20 11 17 11Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M16 18C17.5 16.5 20 16.5 21.5 18" stroke="#D98268" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'nutrition':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M10 24H38C38 31.732 31.732 38 24 38C16.268 38 10 31.732 10 24Z"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M24 10C24 10 28 13.5 28 17C28 19.2 26.2 21 24 21C21.8 21 20 19.2 20 17C20 13.5 24 10 24 10Z"
            stroke="#D98268"
            strokeWidth="1.75"
          />
        </svg>
      );
    case 'senior':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M24 16C20.5 16 18 18.5 18 21.5C18 26.5 24 31 24 31C24 31 30 26.5 30 21.5C30 18.5 27.5 16 24 16Z"
            stroke="#D98268"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'emergency':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="15" stroke="currentColor" strokeWidth="1.75" strokeDasharray="4 3" />
          <path
            d="M12 24H18L21 17L26 31L29 24H36"
            stroke="#D98268"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function FooterAbstractBotanical() {
  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      className="w-full h-full pointer-events-none select-none opacity-20"
      aria-hidden="true"
    >
      <path
        d="M40 210C40 135 95 70 175 55C255 40 305 95 305 170"
        stroke="#C9DDBA"
        strokeWidth="1.25"
      />
      <path
        d="M95 210C95 160 132 115 190 105C248 95 280 135 280 185"
        stroke="#D98268"
        strokeWidth="1.25"
        strokeDasharray="5 6"
      />
      <circle cx="176" cy="55" r="7" fill="#C9DDBA" />
    </svg>
  );
}
