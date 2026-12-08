import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { motion } from 'framer-motion';
import { BusinessCordsCanvas } from './BusinessCordsCanvas';

interface LandingStageProps {
  onAnimationFinishedOnce: () => void;
  onUserNavigate?: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#focus', label: 'Focus' },
  { href: '#resume', label: 'Resume' },
  { href: '#references', label: 'References' },
  { href: '#writing', label: 'Writing' },
  { href: '#contact', label: 'Contact' },
];

export const LandingStage: React.FC<LandingStageProps> = ({
  onAnimationFinishedOnce,
  onUserNavigate,
}) => {
  const wordRef = useRef<HTMLHeadingElement | null>(null);
  const [centerOffset, setCenterOffset] = useState<{ dx: number; dy: number } | null>(
    null
  );
  const [roomRevealed, setRoomRevealed] = useState(false);
  const [cordsActive, setCordsActive] = useState(false);

  const completedOnceRef = useRef(false);
  const hoveringCordsRef = useRef(false);
  const autoScrollTimerRef = useRef<number | null>(null);
  const firedTransitionRef = useRef(false);

  useLayoutEffect(() => {
    const measure = () => {
      const el = wordRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const targetCx = rect.left + rect.width / 2;
      const targetCy = rect.top + rect.height / 2;
      setCenterOffset({
        dx: window.innerWidth / 2 - targetCx,
        dy: window.innerHeight / 2 - targetCy,
      });
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    const roomTimer = window.setTimeout(() => {
      setRoomRevealed(true);
    }, 1950);

    const cordStartTimer = window.setTimeout(() => {
      setCordsActive(true);
    }, 2500);

    return () => {
      window.clearTimeout(roomTimer);
      window.clearTimeout(cordStartTimer);
      if (autoScrollTimerRef.current) {
        window.clearTimeout(autoScrollTimerRef.current);
      }
    };
  }, []);

  const scheduleTransitionIfIdle = useCallback(() => {
    if (firedTransitionRef.current || !completedOnceRef.current) return;
    if (hoveringCordsRef.current) return;

    if (autoScrollTimerRef.current) {
      window.clearTimeout(autoScrollTimerRef.current);
    }
    autoScrollTimerRef.current = window.setTimeout(() => {
      if (!hoveringCordsRef.current && !firedTransitionRef.current) {
        firedTransitionRef.current = true;
        onAnimationFinishedOnce();
      }
    }, 900);
  }, [onAnimationFinishedOnce]);

  const handleHoverStateChange = useCallback(
    (hovering: boolean) => {
      hoveringCordsRef.current = hovering;
      if (hovering && autoScrollTimerRef.current) {
        window.clearTimeout(autoScrollTimerRef.current);
      } else if (!hovering && completedOnceRef.current) {
        scheduleTransitionIfIdle();
      }
    },
    [scheduleTransitionIfIdle]
  );

  const handleCordComplete = useCallback(() => {
    completedOnceRef.current = true;
    scheduleTransitionIfIdle();
  }, [scheduleTransitionIfIdle]);

  return (
    <header className="relative w-full min-h-[100svh] bg-white overflow-hidden flex flex-col justify-between px-6 sm:px-10 lg:px-14 py-6 sm:py-9 lg:py-11">
      {/* Top Row: H1 MINKA Wordmark + Top-Right Semantic Navigation */}
      <div className="w-full flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-6">
        <div className="relative z-30 select-none">
          <motion.h1
            ref={wordRef}
            initial={false}
            animate={
              centerOffset
                ? {
                    x: [centerOffset.dx, centerOffset.dx, centerOffset.dx, 0],
                    y: [centerOffset.dy, centerOffset.dy, centerOffset.dy, 0],
                    scale: [0.68, 0.76, 1.38, 1],
                    opacity: [0, 1, 1, 1],
                  }
                : { opacity: 0 }
            }
            transition={{
              duration: 3.1,
              times: [0, 0.23, 0.54, 1],
              ease: [
                [0.22, 1, 0.36, 1],
                [0.34, 0.02, 0.2, 1],
                [0.22, 1, 0.36, 1],
              ],
            }}
            style={{
              transformOrigin: '50% 50%',
              fontSize: 'clamp(2.8rem, 7.6vw, 7.1rem)',
              color: 'var(--majorelle)',
              willChange: 'transform, opacity',
            }}
            className="m-0 font-minka-display uppercase font-normal leading-[0.88] tracking-[0.02em]"
          >
            <a
              href="#top"
              className="no-underline"
              style={{ color: 'var(--majorelle)' }}
            >
              MINKA
            </a>
          </motion.h1>
        </div>

        <motion.nav
          aria-label="Primary"
          initial={{ opacity: 0, y: -6 }}
          animate={{
            opacity: roomRevealed ? 1 : 0,
            y: roomRevealed ? 0 : -6,
          }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="z-30 flex flex-wrap items-center justify-start sm:justify-end gap-x-5 gap-y-2 sm:gap-7 text-xs sm:text-[13px] font-normal tracking-wide pt-1 sm:pt-2"
          style={{
            color: 'var(--majorelle)',
            pointerEvents: roomRevealed ? 'auto' : 'none',
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => onUserNavigate?.()}
              className="no-underline hover:opacity-60 transition-opacity"
              style={{ color: 'var(--majorelle)' }}
            >
              {link.label}
            </a>
          ))}
        </motion.nav>
      </div>

      {/* Responsive Bottom Grid: Subtitle Left + Kinked Business Cords Right */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-8 mt-auto pt-10 sm:pt-14">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{
            opacity: roomRevealed ? 1 : 0,
            y: roomRevealed ? 0 : 10,
          }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 order-2 lg:order-1 pb-1"
          style={{ color: 'var(--majorelle)' }}
        >
          <p className="text-sm sm:text-[15px] font-light leading-relaxed m-0">
            Digital Operations, Compliance
            <br />
            &amp; Governed Automation
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: roomRevealed ? 1 : 0 }}
          transition={{ duration: 1.0, ease: 'easeOut' }}
          className="lg:col-span-8 order-1 lg:order-2 w-full h-[270px] sm:h-[340px] lg:h-[380px]"
        >
          <BusinessCordsCanvas
            active={cordsActive}
            onHoverStateChange={handleHoverStateChange}
            onComplete={handleCordComplete}
          />
        </motion.div>
      </div>
    </header>
  );
};
