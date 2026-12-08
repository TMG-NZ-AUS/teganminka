import React, { useCallback, useEffect, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import { LandingStage } from './components/LandingStage';
import { EditorialBody } from './components/EditorialBody';

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export const App: React.FC = () => {
  const userInteractedRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const markInteracted = () => {
      userInteractedRef.current = true;
    };
    window.addEventListener('wheel', markInteracted, { passive: true });
    window.addEventListener('touchstart', markInteracted, { passive: true });
    window.addEventListener('keydown', markInteracted);
    return () => {
      window.removeEventListener('wheel', markInteracted);
      window.removeEventListener('touchstart', markInteracted);
      window.removeEventListener('keydown', markInteracted);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Smoothly move into About once the single cord run completes (unless user already scrolled/navigated)
  const handleLandingFinishedOnce = useCallback(() => {
    if (userInteractedRef.current || window.scrollY > 40) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const aboutEl = document.getElementById('about');
    if (!aboutEl) return;

    const startY = window.scrollY;
    const targetY = aboutEl.getBoundingClientRect().top + window.scrollY;
    const duration = 1350;
    const startTime = performance.now();

    let cancelled = false;
    const cancelOnUserInput = () => {
      cancelled = true;
      userInteractedRef.current = true;
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('wheel', cancelOnUserInput);
      window.removeEventListener('touchstart', cancelOnUserInput);
      window.removeEventListener('keydown', cancelOnUserInput);
      window.removeEventListener('pointerdown', cancelOnUserInput);
    };

    window.addEventListener('wheel', cancelOnUserInput, { passive: true });
    window.addEventListener('touchstart', cancelOnUserInput, { passive: true });
    window.addEventListener('keydown', cancelOnUserInput);
    window.addEventListener('pointerdown', cancelOnUserInput);

    const step = (now: number) => {
      if (cancelled) return;
      const t = Math.min(1, (now - startTime) / duration);
      const eased = easeInOutCubic(t);
      window.scrollTo(0, startY + (targetY - startY) * eased);

      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        window.removeEventListener('wheel', cancelOnUserInput);
        window.removeEventListener('touchstart', cancelOnUserInput);
        window.removeEventListener('keydown', cancelOnUserInput);
        window.removeEventListener('pointerdown', cancelOnUserInput);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-white">
        <LandingStage
          onAnimationFinishedOnce={handleLandingFinishedOnce}
          onUserNavigate={() => {
            userInteractedRef.current = true;
          }}
        />
        <main>
          <EditorialBody />
        </main>
      </div>
    </MotionConfig>
  );
};

export default App;
