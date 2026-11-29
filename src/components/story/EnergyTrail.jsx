import React, { useId } from 'react';
import { STORY_PATH_DATA, STORY_WAYPOINTS } from '../../utils/storyPath';

/**
 * Continuous Glowing SVG Energy Trail
 * Renders the ONE single, unified path from 0% (Start) to 100% (End).
 * - The entire path is visible as an ambient cyan guide track.
 * - The bright energy trail progressively illuminates along this EXACT single path.
 * - Milestone landmark stations are placed directly on this one path.
 */
export default function EnergyTrail({ progress = 0 }) {
  const trailId = useId().replace(/:/g, '');
  const clampedProgress = Math.max(0, Math.min(1, progress));
  const dashOffset = 100 - (clampedProgress * 100);

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
      aria-hidden="true"
    >
      <defs>
        {/* Dynamic Electric Gradient: Cyan to Violet */}
        <linearGradient id={`trail-glow-${trailId}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.9" />
          <stop offset="35%" stopColor="#38bdf8" stopOpacity="1" />
          <stop offset="70%" stopColor="#818cf8" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#c084fc" stopOpacity="0.9" />
        </linearGradient>

        {/* Soft Volumetric Blur Filter */}
        <filter id={`trail-blur-${trailId}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="1.2" result="blur1" />
          <feGaussianBlur stdDeviation="0.4" result="blur2" />
          <feMerge>
            <feMergeNode in="blur1" />
            <feMergeNode in="blur2" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Layer 1: Ambient Anticipation Single Path (Visible from 0 to End) */}
      <path
        d={STORY_PATH_DATA}
        fill="none"
        stroke="#00f0ff"
        strokeWidth="0.5"
        strokeOpacity="0.25"
        strokeDasharray="1 1.5"
      />

      {/* Layer 2: Broad Volumetric Energy Aura (Scrubbed strictly on this one path) */}
      <path
        d={STORY_PATH_DATA}
        pathLength="100"
        fill="none"
        stroke={`url(#trail-glow-${trailId})`}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeDasharray="100"
        strokeDashoffset={dashOffset}
        filter={`url(#trail-blur-${trailId})`}
        opacity="0.65"
      />

      {/* Layer 3: High-Intensity Glowing Core (Scrubbed strictly on this one path) */}
      <path
        d={STORY_PATH_DATA}
        pathLength="100"
        fill="none"
        stroke={`url(#trail-glow-${trailId})`}
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeDasharray="100"
        strokeDashoffset={dashOffset}
      />

      {/* Layer 4: Ultra-Bright White Filigree Center (Scrubbed strictly on this one path) */}
      <path
        d={STORY_PATH_DATA}
        pathLength="100"
        fill="none"
        stroke="#ffffff"
        strokeWidth="0.35"
        strokeLinecap="round"
        strokeDasharray="100"
        strokeDashoffset={dashOffset}
        opacity="0.95"
      />

      {/* Layer 5: The 6 Phase Milestone Stations along this ONE Path */}
      {STORY_WAYPOINTS.map((wp) => {
        const isReached = clampedProgress >= wp.t - 0.03;
        const isCurrent = Math.abs(clampedProgress - wp.t) < 0.1;

        return (
          <g key={wp.phaseIndex} className="transition-all duration-300">
            {/* Outer milestone pulse ring when reached */}
            {isCurrent && (
              <circle
                cx={wp.x}
                cy={wp.y}
                r="1.8"
                fill="none"
                stroke="#00f0ff"
                strokeWidth="0.2"
                opacity="0.8"
                className="animate-ping"
              />
            )}

            {/* Base milestone node on path */}
            <circle
              cx={wp.x}
              cy={wp.y}
              r={isCurrent ? "1.2" : "0.8"}
              fill={isReached ? "#00f0ff" : "#02071a"}
              stroke={isReached ? "#ffffff" : "#38bdf8"}
              strokeWidth="0.25"
              opacity={isReached ? 1 : 0.5}
            />

            {/* Inner core dot */}
            {isReached && (
              <circle
                cx={wp.x}
                cy={wp.y}
                r="0.35"
                fill="#ffffff"
              />
            )}

            {/* Milestone Text Label directly along this ONE path */}
            <text
              x={wp.x}
              y={wp.y + 2.8}
              fill={isReached ? "#00f0ff" : "#64748b"}
              fontSize="1.4"
              fontFamily="monospace"
              fontWeight="bold"
              textAnchor="middle"
              opacity={isReached ? 0.95 : 0.4}
            >
              {wp.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
