import { useLayoutEffect, useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';

// Use isomorphic layout effect for SSR/Vite hydration safety
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Custom hook wrapping GSAP's useGSAP with:
 * 1. Automatic reduced-motion bypass
 * 2. Scoped container reference
 * 3. Automatic ScrollTrigger cleanup on unmount
 * 
 * @param {Function} callback - Animation setup callback receiving ({ gsap, isReducedMotion })
 * @param {Object} options - { scope: React.RefObject, dependencies: Array, revertOnUpdate: boolean }
 */
export function useGsapAnimation(callback, options = {}) {
  const { scope, dependencies = [], revertOnUpdate = true } = options;
  const isReduced = prefersReducedMotion();

  return useGSAP(
    (context, contextSafe) => {
      if (typeof callback === 'function') {
        return callback({
          gsap,
          ScrollTrigger,
          context,
          contextSafe,
          isReducedMotion: isReduced,
        });
      }
    },
    {
      scope,
      dependencies,
      revertOnUpdate,
    }
  );
}

export default useGsapAnimation;
