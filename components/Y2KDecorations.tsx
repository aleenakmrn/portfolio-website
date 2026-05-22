'use client';

export const ChromeHeart = () => (
  <svg
    viewBox="0 0 200 200"
    className="w-full h-full"
    style={{ filter: 'drop-shadow(0 0 30px rgba(255, 20, 147, 0.5)) drop-shadow(0 0 60px rgba(0, 217, 255, 0.3))' }}
  >
    {/* Outer glow */}
    <defs>
      <radialGradient id="chromeGradient" cx="40%" cy="40%">
        <stop offset="0%" stopColor="rgba(255, 215, 0, 0.8)" />
        <stop offset="50%" stopColor="rgba(0, 217, 255, 0.5)" />
        <stop offset="100%" stopColor="rgba(255, 20, 147, 0.6)" />
      </radialGradient>
      <filter id="iridecentFilter">
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" />
        <feDisplacementMap in="SourceGraphic" scale="8" />
      </filter>
    </defs>
    {/* Heart shape with chrome effect */}
    <path
      d="M100,170 C30,130 10,100 10,75 C10,55 25,40 45,40 C60,40 75,50 100,70 C125,50 140,40 155,40 C175,40 190,55 190,75 C190,100 170,130 100,170 Z"
      fill="url(#chromeGradient)"
      stroke="rgba(0, 217, 255, 0.8)"
      strokeWidth="2"
      filter="url(#iridecentFilter)"
    />
    {/* Highlight for 3D effect */}
    <ellipse cx="70" cy="60" rx="25" ry="35" fill="rgba(255, 255, 255, 0.3)" opacity="0.6" />
  </svg>
);

export const Starburst = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={`w-full h-full ${className}`}>
    <defs>
      <linearGradient id="starGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ff1493" />
        <stop offset="50%" stopColor="#00d9ff" />
        <stop offset="100%" stopColor="#ff1493" />
      </linearGradient>
    </defs>
    {[...Array(8)].map((_, i) => {
      const angle = (i / 8) * Math.PI * 2;
      const x1 = 50 + 20 * Math.cos(angle);
      const y1 = 50 + 20 * Math.sin(angle);
      const x2 = 50 + 45 * Math.cos(angle);
      const y2 = 50 + 45 * Math.sin(angle);
      return (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="url(#starGradient)"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.8"
        />
      );
    })}
    <circle cx="50" cy="50" r="8" fill="url(#starGradient)" />
  </svg>
);

export const GeometricGrid = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={`w-full h-full ${className}`}>
    <defs>
      <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="rgba(0, 217, 255, 0.3)" />
        <stop offset="100%" stopColor="rgba(255, 20, 147, 0.2)" />
      </linearGradient>
    </defs>
    {/* Hexagon grid pattern */}
    {[...Array(3)].map((_, row) =>
      [...Array(3)].map((_, col) => {
        const x = col * 70 + 35;
        const y = row * 70 + 35;
        return (
          <circle
            key={`${row}-${col}`}
            cx={x}
            cy={y}
            r="20"
            fill="none"
            stroke="url(#gridGradient)"
            strokeWidth="1.5"
            opacity="0.6"
          />
        );
      })
    )}
  </svg>
);

export const GlitchText = ({ text, className = '' }: { text: string; className?: string }) => (
  <div className={`relative inline-block ${className}`}>
    {/* Base text */}
    <span className="relative z-10 block">{text}</span>
    {/* Glitch layer 1 */}
    <span
      className="absolute left-0 top-0 z-0 text-pink-600 opacity-70 animate-pulse"
      style={{ clip: 'rect(0, 900px, 0, 0)' }}
    >
      {text}
    </span>
    {/* Glitch layer 2 */}
    <span
      className="absolute left-0 top-0 z-0 text-cyan-400 opacity-50 animate-pulse"
      style={{ clip: 'rect(0, 900px, 0, 0)', animation: 'glitch 0.3s infinite reverse' }}
    >
      {text}
    </span>
  </div>
);

export const IridescentCircle = ({ size = 'w-32', className = '' }: { size?: string; className?: string }) => (
  <div
    className={`${size} aspect-square rounded-full ${className}`}
    style={{
      background: 'radial-gradient(circle at 30% 30%, rgba(255, 215, 0, 0.8), rgba(0, 217, 255, 0.5) 30%, rgba(255, 20, 147, 0.6) 100%)',
      boxShadow: `
        0 0 40px rgba(255, 20, 147, 0.6),
        0 0 80px rgba(0, 217, 255, 0.4),
        inset -30px -30px 60px rgba(0, 0, 0, 0.3),
        inset 20px 20px 40px rgba(255, 255, 255, 0.2)
      `,
      filter: 'saturate(1.5) brightness(1.2)',
    }}
  />
);
