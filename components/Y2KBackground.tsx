'use client';

import { ChromeHeart, Starburst, GeometricGrid, IridescentCircle } from './Y2KDecorations';
import {
  ChromeTriangle,
  ChromeStar4,
  ChromeHeart3D,
  ChromeStar6,
  ChromeButterfly,
  ChromeStar5,
  ChromeTeardrop,
  ChromeCross,
} from './ChromeShapes';

export default function Y2KBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* STRATEGIC POSITIONING - Top Tier */}
      <div className="absolute top-8 left-12 w-20 h-20 opacity-20">
        <ChromeTriangle />
      </div>

      <div className="absolute top-12 right-16 w-24 h-24 opacity-25 animate-pulse">
        <ChromeStar4 />
      </div>

      <div className="absolute top-40 left-1/4 w-20 h-20 opacity-15">
        <ChromeStar6 />
      </div>

      {/* STRATEGIC POSITIONING - Middle Tier */}
      <div className="absolute top-1/3 right-1/4 w-32 h-32 opacity-20">
        <ChromeHeart3D />
      </div>

      <div className="absolute top-1/2 left-1/3 w-24 h-24 opacity-18">
        <ChromeButterfly />
      </div>

      <div className="absolute top-2/3 right-1/3 w-20 h-20 opacity-22">
        <ChromeStar5 />
      </div>

      {/* STRATEGIC POSITIONING - Bottom Tier */}
      <div className="absolute bottom-32 left-16 w-28 h-28 opacity-20">
        <ChromeTeardrop />
      </div>

      <div className="absolute bottom-16 right-20 w-24 h-24 opacity-25">
        <ChromeCross />
      </div>

      <div className="absolute bottom-40 left-1/2 w-20 h-20 opacity-15 animate-float-decoration">
        <ChromeHeart />
      </div>

      {/* Scenic Decorations */}
      <div className="absolute top-10 left-1/2 w-20 h-20 opacity-15 animate-pulse">
        <Starburst className="text-cyan-500" />
      </div>

      <div className="absolute top-1/4 right-10 w-28 h-28 opacity-12">
        <GeometricGrid className="text-cyan-400" />
      </div>

      <div className="absolute bottom-20 right-1/4 w-24 h-24 opacity-15">
        <IridescentCircle size="w-full" />
      </div>

      {/* Animated floating particles - Staggered but positioned strategically */}
      <div
        className="absolute w-2 h-2 rounded-full opacity-0"
        style={{
          background: '#ff1493',
          left: '15%',
          top: '80%',
          animation: `float-up 4s linear 0s infinite`,
        }}
      />
      <div
        className="absolute w-2 h-2 rounded-full opacity-0"
        style={{
          background: '#00d9ff',
          left: '25%',
          top: '85%',
          animation: `float-up 5s linear 0.5s infinite`,
        }}
      />
      <div
        className="absolute w-2 h-2 rounded-full opacity-0"
        style={{
          background: '#ffd700',
          left: '35%',
          top: '90%',
          animation: `float-up 6s linear 1s infinite`,
        }}
      />
      <div
        className="absolute w-2 h-2 rounded-full opacity-0"
        style={{
          background: '#c4d9ff',
          left: '55%',
          top: '88%',
          animation: `float-up 5.5s linear 0.3s infinite`,
        }}
      />
      <div
        className="absolute w-2 h-2 rounded-full opacity-0"
        style={{
          background: '#ff1493',
          left: '70%',
          top: '85%',
          animation: `float-up 4.5s linear 0.8s infinite`,
        }}
      />
      <div
        className="absolute w-2 h-2 rounded-full opacity-0"
        style={{
          background: '#00d9ff',
          left: '80%',
          top: '90%',
          animation: `float-up 5.5s linear 0.2s infinite`,
        }}
      />
      <div
        className="absolute w-2 h-2 rounded-full opacity-0"
        style={{
          background: '#ffd700',
          left: '45%',
          top: '92%',
          animation: `float-up 6.5s linear 1.2s infinite`,
        }}
      />
      <div
        className="absolute w-2 h-2 rounded-full opacity-0"
        style={{
          background: '#c4d9ff',
          left: '65%',
          top: '87%',
          animation: `float-up 5s linear 0.7s infinite`,
        }}
      />
    </div>
  );
}
