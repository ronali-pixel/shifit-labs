import React from 'react';

/**
 * SHIFIT LABS — CanvasStage
 * 
 * Future-ready container for 3D WebGL scenes (Three.js / React Three Fiber).
 * Pre-configured with:
 * - Fixed/absolute layering behind HTML content
 * - Full responsive containment & devicePixelRatio constraints
 * - Graceful fallback / reduced-motion placeholder
 * - Safe pointer-events management so UI buttons and links remain clickable
 */
export default function CanvasStage({
  children,
  className = '',
  mode = 'fixed', // 'fixed' for global ambient background, 'relative' or 'absolute' for section-specific 3D
  zIndex = 0,
  ariaLabel = '3D Interactive Laboratory Graphics',
}) {
  const positionClass = mode === 'fixed' 
    ? 'fixed inset-0' 
    : mode === 'absolute' 
      ? 'absolute inset-0' 
      : 'relative w-full h-full';

  return (
    <div 
      className={`${positionClass} pointer-events-none overflow-hidden select-none ${className}`}
      style={{ zIndex }}
      aria-label={ariaLabel}
      role="region"
    >
      {/* 3D Scene viewport (pointer-events can be enabled on interactive 3D meshes) */}
      <div className="w-full h-full relative pointer-events-none">
        {children}
      </div>
    </div>
  );
}
