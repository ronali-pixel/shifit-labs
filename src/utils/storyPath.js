/**
 * Master Unified Pathway Function
 * Single source of truth for the entire journey from 0.0 to 1.0.
 * Used identically by:
 * 1. The SVG Energy Trail (renders the full path and the animated scrubbed glow)
 * 2. The 3D Robot position (rides exactly on this one path)
 * 3. The 6 Milestone Nodes (stationed exactly on the path at 0.0, 0.2, 0.4, 0.6, 0.8, 1.0)
 */

export const STORY_WAYPOINTS = [
  { phaseIndex: 0, t: 0.0, x: 8,  y: 70, label: '01.DISCOVER' },
  { phaseIndex: 1, t: 0.2, x: 24, y: 60, label: '02.PLAN' },
  { phaseIndex: 2, t: 0.4, x: 42, y: 46, label: '03.DESIGN' },
  { phaseIndex: 3, t: 0.6, x: 58, y: 50, label: '04.DEVELOP' },
  { phaseIndex: 4, t: 0.8, x: 74, y: 36, label: '05.LAUNCH' },
  { phaseIndex: 5, t: 1.0, x: 90, y: 22, label: '06.EVOLVE' },
];

// Precomputed Cubic Bezier segments between the 6 waypoints
const segments = [];
for (let i = 0; i < STORY_WAYPOINTS.length - 1; i++) {
  const p0 = STORY_WAYPOINTS[Math.max(i - 1, 0)];
  const p1 = STORY_WAYPOINTS[i];
  const p2 = STORY_WAYPOINTS[i + 1];
  const p3 = STORY_WAYPOINTS[Math.min(i + 2, STORY_WAYPOINTS.length - 1)];

  segments.push({
    p0: p1,
    cp1: { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 },
    cp2: { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 },
    p1: p2
  });
}

// Generate the master SVG path string in 0..100 viewBox coordinate space
function buildPathData() {
  let d = `M ${STORY_WAYPOINTS[0].x} ${STORY_WAYPOINTS[0].y}`;
  for (let i = 0; i < segments.length; i++) {
    const s = segments[i];
    d += ` C ${s.cp1.x.toFixed(2)} ${s.cp1.y.toFixed(2)}, ${s.cp2.x.toFixed(2)} ${s.cp2.y.toFixed(2)}, ${s.p1.x.toFixed(2)} ${s.p1.y.toFixed(2)}`;
  }
  return d;
}

export const STORY_PATH_DATA = buildPathData();

// Evaluate cubic bezier at parameter u (0..1)
function evalCubicBezier(p0, cp1, cp2, p1, u) {
  const u2 = u * u;
  const u3 = u2 * u;
  const mt = 1 - u;
  const mt2 = mt * mt;
  const mt3 = mt2 * mt;

  return {
    x: mt3 * p0.x + 3 * mt2 * u * cp1.x + 3 * mt * u2 * cp2.x + u3 * p1.x,
    y: mt3 * p0.y + 3 * mt2 * u * cp1.y + 3 * mt * u2 * cp2.y + u3 * p1.y
  };
}

/**
 * Returns { x, y } in percentage (0..100) along the single unified pathway
 * @param {number} t - Journey progress from 0.0 to 1.0
 */
export function getPathPoint(t) {
  const ct = Math.max(0, Math.min(1, t));
  const scaled = ct * segments.length;
  const segIdx = Math.min(segments.length - 1, Math.floor(scaled));
  const u = scaled - segIdx;
  const seg = segments[segIdx];
  return evalCubicBezier(seg.p0, seg.cp1, seg.cp2, seg.p1, u);
}
