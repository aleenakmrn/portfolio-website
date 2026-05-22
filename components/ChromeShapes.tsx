'use client';

export function ChromeTriangle() {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-lg">
      <defs>
        <filter id="chrome-filter" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.8" />
        </filter>
        <radialGradient id="triangle-grad" cx="45%" cy="35%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="12%" stopColor="#f5f5f5" stopOpacity="1" />
          <stop offset="28%" stopColor="#d0d0d0" stopOpacity="1" />
          <stop offset="50%" stopColor="#808080" stopOpacity="1" />
          <stop offset="75%" stopColor="#3a3a3a" stopOpacity="1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="1" />
        </radialGradient>
      </defs>
      <polygon points="100,20 180,160 20,160" fill="url(#triangle-grad)" filter="url(#chrome-filter)" />
      <path d="M 100,25 L 170,155" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.7" />
    </svg>
  );
}

export function ChromeStar4() {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-lg">
      <defs>
        <filter id="chrome-filter-4" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.8" />
        </filter>
        <radialGradient id="star4-grad" cx="40%" cy="38%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="10%" stopColor="#f0f0f0" stopOpacity="1" />
          <stop offset="25%" stopColor="#d5d5d5" stopOpacity="1" />
          <stop offset="45%" stopColor="#888888" stopOpacity="1" />
          <stop offset="70%" stopColor="#3a3a3a" stopOpacity="1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="1" />
        </radialGradient>
      </defs>
      <polygon points="100,20 130,80 190,100 130,120 100,180 70,120 10,100 70,80" fill="url(#star4-grad)" filter="url(#chrome-filter-4)" />
      <path d="M 100,25 L 130,78" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.6" />
    </svg>
  );
}

export function ChromeHeart3D() {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-lg">
      <defs>
        <filter id="chrome-filter-heart" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1" />
        </filter>
        <radialGradient id="heart-grad" cx="38%" cy="35%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="12%" stopColor="#f0f0f0" stopOpacity="1" />
          <stop offset="28%" stopColor="#d5d5d5" stopOpacity="1" />
          <stop offset="50%" stopColor="#808080" stopOpacity="1" />
          <stop offset="75%" stopColor="#3a3a3a" stopOpacity="1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="1" />
        </radialGradient>
      </defs>
      <path d="M100,160 C60,130 30,100 30,75 C30,55 45,40 60,40 C75,40 90,50 100,65 C110,50 125,40 140,40 C155,40 170,55 170,75 C170,100 140,130 100,160 Z" fill="url(#heart-grad)" filter="url(#chrome-filter-heart)" />
      <path d="M 75,50 Q 85,45 95,60" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.6" />
    </svg>
  );
}

export function ChromeStar6() {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-lg">
      <defs>
        <filter id="chrome-filter-6" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.8" />
        </filter>
        <radialGradient id="star6-grad" cx="42%" cy="40%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="11%" stopColor="#f5f5f5" stopOpacity="1" />
          <stop offset="26%" stopColor="#d8d8d8" stopOpacity="1" />
          <stop offset="48%" stopColor="#888888" stopOpacity="1" />
          <stop offset="72%" stopColor="#3a3a3a" stopOpacity="1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="1" />
        </radialGradient>
      </defs>
      <polygon points="100,15 130,50 165,50 140,80 170,115 130,115 100,150 70,115 30,115 60,80 35,50 70,50" fill="url(#star6-grad)" filter="url(#chrome-filter-6)" />
      <path d="M 100,20 L 130,50" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.6" />
    </svg>
  );
}

export function ChromeButterfly() {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-lg">
      <defs>
        <filter id="chrome-filter-butterfly" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1" />
        </filter>
        <radialGradient id="butterfly-grad-left" cx="35%" cy="38%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="12%" stopColor="#f0f0f0" stopOpacity="1" />
          <stop offset="28%" stopColor="#d5d5d5" stopOpacity="1" />
          <stop offset="50%" stopColor="#808080" stopOpacity="1" />
          <stop offset="75%" stopColor="#3a3a3a" stopOpacity="1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="1" />
        </radialGradient>
        <radialGradient id="butterfly-grad-right" cx="65%" cy="38%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="12%" stopColor="#f0f0f0" stopOpacity="1" />
          <stop offset="28%" stopColor="#d5d5d5" stopOpacity="1" />
          <stop offset="50%" stopColor="#808080" stopOpacity="1" />
          <stop offset="75%" stopColor="#3a3a3a" stopOpacity="1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="1" />
        </radialGradient>
      </defs>
      {/* Left wing - pointed leaf shape */}
      <path d="M 80,60 Q 50,50 45,80 Q 55,95 80,90 Q 75,75 80,60 Z" fill="url(#butterfly-grad-left)" filter="url(#chrome-filter-butterfly)" />
      {/* Right wing - pointed leaf shape */}
      <path d="M 120,60 Q 150,50 155,80 Q 145,95 120,90 Q 125,75 120,60 Z" fill="url(#butterfly-grad-right)" filter="url(#chrome-filter-butterfly)" />
      {/* Body */}
      <ellipse cx="100" cy="75" rx="8" ry="28" fill="#1a1a1a" filter="url(#chrome-filter-butterfly)" />
      {/* Wing highlight left */}
      <path d="M 70,62 Q 60,65 58,80" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.6" />
      {/* Wing highlight right */}
      <path d="M 130,62 Q 140,65 142,80" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.6" />
    </svg>
  );
}

export function ChromeStar5() {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-lg">
      <defs>
        <filter id="chrome-filter-5" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.8" />
        </filter>
        <radialGradient id="star5-grad" cx="40%" cy="36%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="10%" stopColor="#f5f5f5" stopOpacity="1" />
          <stop offset="25%" stopColor="#d8d8d8" stopOpacity="1" />
          <stop offset="48%" stopColor="#888888" stopOpacity="1" />
          <stop offset="72%" stopColor="#3a3a3a" stopOpacity="1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="1" />
        </radialGradient>
      </defs>
      <polygon points="100,20 120,70 175,75 135,115 155,165 100,135 45,165 65,115 25,75 80,70" fill="url(#star5-grad)" filter="url(#chrome-filter-5)" />
      <path d="M 100,25 L 120,70" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.6" />
    </svg>
  );
}

export function ChromeTeardrop() {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-lg">
      <defs>
        <filter id="chrome-filter-teardrop" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1" />
        </filter>
        <radialGradient id="teardrop-grad" cx="38%" cy="30%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="12%" stopColor="#f0f0f0" stopOpacity="1" />
          <stop offset="28%" stopColor="#d5d5d5" stopOpacity="1" />
          <stop offset="50%" stopColor="#808080" stopOpacity="1" />
          <stop offset="75%" stopColor="#3a3a3a" stopOpacity="1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="1" />
        </radialGradient>
      </defs>
      <path d="M100,20 C130,40 150,80 150,120 C150,160 130,180 100,180 C70,180 50,160 50,120 C50,80 70,40 100,20 Z" fill="url(#teardrop-grad)" filter="url(#chrome-filter-teardrop)" />
      <path d="M 100,30 Q 135,60 140,110" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.6" />
    </svg>
  );
}

export function ChromeCross() {
  return (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-lg">
      <defs>
        <filter id="chrome-filter-cross" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.8" />
        </filter>
        <radialGradient id="cross-grad" cx="40%" cy="40%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="10%" stopColor="#f5f5f5" stopOpacity="1" />
          <stop offset="26%" stopColor="#d8d8d8" stopOpacity="1" />
          <stop offset="48%" stopColor="#888888" stopOpacity="1" />
          <stop offset="72%" stopColor="#3a3a3a" stopOpacity="1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect x="80" y="20" width="40" height="160" fill="url(#cross-grad)" filter="url(#chrome-filter-cross)" />
      <rect x="20" y="80" width="160" height="40" fill="url(#cross-grad)" filter="url(#chrome-filter-cross)" />
      <rect x="82" y="25" width="12" height="150" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.5" />
      <rect x="25" y="82" width="150" height="12" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.5" />
    </svg>
  );
}
