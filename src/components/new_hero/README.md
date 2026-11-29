# SHIFIT LABS — Cinematic 3D Hero Section (Archived Standalone Component)

This directory contains the complete code for the **Cinematic 3D Hero Section** designed for SHIFIT LABS:

### Files:
- `CinematicHeroSection.jsx`: The master hero section component featuring giant crystal glass typography, white light drop-shadow aura, GSAP entrance timeline, and interactive parallax.
- `Hero3DCanvas.jsx`: Real-time Three.js / React Three Fiber canvas featuring the organic morphing iridescent liquid innovation core, procedural GLSL shaders, 800+ orbiting stardust sparks, and physical crystal shards.
- `FlyingHeroRobot.jsx`: The cute flying fairy robot companion with multi-waypoint patrol flight paths, fluttering iridescent wings, stardust particle emitter, and click/hover reactions.
- `HolographicCore.jsx`: The procedural geometric core variant.

### How to Use in the Future:
To mount this hero section into any page:
```jsx
import CinematicHeroSection from '../components/new_hero/CinematicHeroSection';

export default function MyPage() {
  return (
    <div>
      <CinematicHeroSection onOpenShowreel={() => setShowreelOpen(true)} />
      {/* ...rest of page... */}
    </div>
  );
}
```
