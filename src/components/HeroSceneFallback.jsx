import React from 'react';

/**
 * Static artwork used when WebGL is unavailable or the user asks for reduced motion.
 * Decorative only: the landing page text is real HTML above this layer.
 */
export function StudioFallback() {
  return (
    <div className="st-fallback" aria-hidden="true">
      <div className="st-fallback-ring" />
      <div
        className="st-fallback-card"
        style={{ width: '11%', aspectRatio: '0.75', left: '48%', top: '46%', transform: 'rotate(-6deg)' }}
      />
      <div
        className="st-fallback-card warm"
        style={{ width: '9%', aspectRatio: '0.74', left: '64%', top: '54%', transform: 'rotate(4deg)' }}
      />
      <div
        className="st-fallback-card dark"
        style={{ width: '8.5%', aspectRatio: '0.75', left: '42%', top: '30%', transform: 'rotate(7deg)' }}
      />
      <div
        className="st-fallback-card"
        style={{ width: '7.5%', aspectRatio: '0.75', left: '73%', top: '28%', transform: 'rotate(-3deg)' }}
      />
    </div>
  );
}

export default StudioFallback;
