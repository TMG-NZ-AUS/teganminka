import React, { useEffect, useRef, useState } from 'react';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface ProcessStageSpec {
  index: number;
  num: string;
  label: string;
  shortLabel: string;
  u: number;
  kind: 'circle' | 'diamond' | 'square' | 'check';
  kinkSign: number;
  detail: string;
}

export const PROCESS_STAGES: ProcessStageSpec[] = [
  {
    index: 0,
    num: '01',
    label: 'Inputs',
    shortLabel: 'Inputs',
    u: 0.21,
    kind: 'circle',
    kinkSign: 1,
    detail: '01 / Inputs: Raw operational, financial, and client data structured at the source.',
  },
  {
    index: 1,
    num: '02',
    label: 'Controls',
    shortLabel: 'Controls',
    u: 0.42,
    kind: 'diamond',
    kinkSign: -1,
    detail: '02 / Controls: Compliance rules, reconciliations, and validation checks built into the flow.',
  },
  {
    index: 2,
    num: '03',
    label: 'Automation',
    shortLabel: 'Automate',
    u: 0.63,
    kind: 'square',
    kinkSign: 1,
    detail: '03 / Automation: Internal handoffs, system integrations, and scheduled workflows running reliably.',
  },
  {
    index: 3,
    num: '04',
    label: 'Outcomes',
    shortLabel: 'Outcomes',
    u: 0.84,
    kind: 'check',
    kinkSign: -1,
    detail: '04 / Outcomes: Audit-ready records, accurate reporting, and clean execution.',
  },
];

interface BusinessCordsCanvasProps {
  /** Starts the single slow tug -> unkink -> streamlined process sequence */
  active: boolean;
  /** Pauses auto-advance while user actively explores stages */
  onHoverStateChange?: (hovering: boolean) => void;
  /** Fired once after the streamlined process flow has run visibly */
  onComplete?: () => void;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function easeInOutSine(t: number) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutBack(t: number) {
  const c1 = 1.55;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

interface LoopCoil {
  uCenter: number;
  uWidth: number;
  rx: number;
  ry: number;
  ox: number;
  oy: number;
  turns: number;
  phase: number;
  zAmp: number;
}

const POWER_COILS: LoopCoil[] = [
  { uCenter: 0.35, uWidth: 0.22, rx: 72, ry: 46, ox: -14, oy: 14, turns: 1.3, phase: 0.3, zAmp: 26 },
  { uCenter: 0.53, uWidth: 0.24, rx: 56, ry: 42, ox: 14, oy: -12, turns: 1.6, phase: 2.1, zAmp: 30 },
  { uCenter: 0.69, uWidth: 0.2, rx: 82, ry: 48, ox: 6, oy: 20, turns: 1.15, phase: 4.0, zAmp: -24 },
];

const ETHERNET_COILS: LoopCoil[] = [
  { uCenter: 0.32, uWidth: 0.19, rx: 50, ry: 46, ox: -22, oy: -14, turns: 1.7, phase: 1.1, zAmp: 34 },
  { uCenter: 0.49, uWidth: 0.23, rx: 64, ry: 54, ox: 4, oy: 6, turns: 2.05, phase: 2.8, zAmp: -32 },
  { uCenter: 0.64, uWidth: 0.2, rx: 52, ry: 44, ox: 24, oy: -8, turns: 1.75, phase: 0.6, zAmp: 28 },
  { uCenter: 0.76, uWidth: 0.16, rx: 42, ry: 38, ox: 14, oy: 18, turns: 1.25, phase: 3.5, zAmp: -22 },
];

const DATA_COILS: LoopCoil[] = [
  { uCenter: 0.41, uWidth: 0.22, rx: 68, ry: 42, ox: -10, oy: -18, turns: 1.55, phase: 3.9, zAmp: -30 },
  { uCenter: 0.59, uWidth: 0.23, rx: 58, ry: 50, ox: 12, oy: 12, turns: 1.85, phase: 1.5, zAmp: 35 },
];

function evalCoils(
  u: number,
  coils: LoopCoil[],
  cinch: number,
  scale: number,
  uncoilProgress: number
): Vec3 {
  let dx = 0;
  let dy = 0;
  let dz = 0;

  for (let i = 0; i < coils.length; i++) {
    const c = coils[i];
    const localDelay = i * 0.08;
    const localP = clamp((uncoilProgress - localDelay) / (1 - localDelay * 0.7), 0, 1);
    const remain = 1 - easeInOutCubic(localP);
    if (remain <= 0.0005) continue;

    const dist = (u - c.uCenter) / c.uWidth;
    if (Math.abs(dist) < 1.35) {
      const w = Math.pow(Math.cos(clamp(dist / 1.35, -1, 1) * (Math.PI * 0.5)), 1.6);
      const theta = dist * Math.PI * c.turns + c.phase + localP * 1.1;
      dx += (c.ox + Math.cos(theta) * c.rx * cinch) * w * remain * scale;
      dy += (c.oy + Math.sin(theta) * c.ry * cinch) * w * remain * scale;
      dz += Math.sin(theta + 0.7) * c.zAmp * w * remain;
    }
  }

  return { x: dx, y: dy, z: dz };
}

/**
 * Evaluates physical sharp kinks in the wire RIGHT AT each process stage u_k.
 * In the initial tangled state, each stage point starts as a tight crimped Z/omega kink in the cord,
 * then pulls taut and opens directly into its streamlined process stage node!
 */
function evalStageKinks(
  u: number,
  laneIdx: number,
  cinch: number,
  scale: number,
  stageOpens: number[]
): { dx: number; dy: number; dz: number } {
  let dx = 0;
  let dy = 0;
  let dz = 0;

  const halfW = 0.034;
  const laneFlip = laneIdx === 1 ? 1 : laneIdx === 0 ? -0.85 : 0.9;

  for (let k = 0; k < PROCESS_STAGES.length; k++) {
    const openAmt = stageOpens[k]; // 0 = tight physical kink, 1 = fully opened streamlined stage
    const kinkRemain = 1 - easeInOutCubic(openAmt);
    if (kinkRemain <= 0.001) continue;

    const st = PROCESS_STAGES[k];
    const s = (u - st.u) / halfW;
    if (Math.abs(s) < 1.8) {
      const env = Math.exp(-s * s * 1.45);
      // Fold-back Z-pinch + sharp transverse crimp (looks unmistakably like a kinked business cable!)
      const pinchTightness = 2 - cinch; // pinches tighter during knot tugs!
      dx += -Math.sin(s * Math.PI * 1.15) * 14 * pinchTightness * env * kinkRemain * scale;
      dy +=
        Math.sin(s * Math.PI * 1.65) *
        19 *
        st.kinkSign *
        laneFlip *
        pinchTightness *
        env *
        kinkRemain *
        scale;
      dz += Math.cos(s * Math.PI) * 14 * env * kinkRemain;
    }
  }

  return { dx, dy, dz };
}

function samplePolyline(pts: Vec3[], t: number): Vec3 {
  const clamped = clamp(t, 0, 1);
  const exact = clamped * (pts.length - 1);
  const i0 = Math.floor(exact);
  const i1 = Math.min(pts.length - 1, i0 + 1);
  const frac = exact - i0;
  return {
    x: lerp(pts[i0].x, pts[i1].x, frac),
    y: lerp(pts[i0].y, pts[i1].y, frac),
    z: lerp(pts[i0].z, pts[i1].z, frac),
  };
}

/** Stroke a smooth continuous curve through Vec3 points (zero per-segment beading!) */
function traceSmoothPath(
  ctx: CanvasRenderingContext2D,
  pts: Vec3[],
  startIdx = 0,
  endIdx = pts.length - 1,
  ox = 0,
  oy = 0
) {
  if (endIdx <= startIdx) return;
  ctx.beginPath();
  ctx.moveTo(pts[startIdx].x + ox, pts[startIdx].y + oy);

  if (endIdx - startIdx === 1) {
    ctx.lineTo(pts[endIdx].x + ox, pts[endIdx].y + oy);
    return;
  }

  for (let i = startIdx + 1; i < endIdx; i++) {
    const mx = (pts[i].x + pts[i + 1].x) * 0.5 + ox;
    const my = (pts[i].y + pts[i + 1].y) * 0.5 + oy;
    ctx.quadraticCurveTo(pts[i].x + ox, pts[i].y + oy, mx, my);
  }
  ctx.lineTo(pts[endIdx].x + ox, pts[endIdx].y + oy);
}

export const BusinessCordsCanvas: React.FC<BusinessCordsCanvasProps> = ({
  active,
  onHoverStateChange,
  onComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeStartRef = useRef<number | null>(null);
  const completedRef = useRef<boolean>(false);
  const hoverBoostRef = useRef<number>(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const [hoveredStageIdx, setHoveredStageIdx] = useState<number | null>(null);
  const [streamlinedReady, setStreamlinedReady] = useState<boolean>(false);

  const hoveredStageRef = useRef<number | null>(null);
  const stageScreenXsRef = useRef<number[]>([]);

  const pointerRef = useRef<{
    x: number;
    y: number;
    prevX: number;
    prevY: number;
    smoothX: number;
    smoothY: number;
    inside: boolean;
    influence: number;
    motionBoost: number;
  }>({
    x: -999,
    y: -999,
    prevX: -999,
    prevY: -999,
    smoothX: -999,
    smoothY: -999,
    inside: false,
    influence: 0,
    motionBoost: 0,
  });

  useEffect(() => {
    if (active && activeStartRef.current === null) {
      activeStartRef.current = performance.now();
    }
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let markedReady = false;
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const drawAcPowerPlug = (
      x: number,
      y: number,
      angle: number,
      color: string,
      s: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(s, s);

      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.7;

      ctx.beginPath();
      ctx.roundRect(-27, -5.5, 10, 3, 1);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.roundRect(-27, 2.5, 10, 3, 1);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(-17, -9, 17, 18, 3.5);
      ctx.fill();

      ctx.beginPath();
      ctx.roundRect(-1, -3.8, 6.5, 7.6, 2);
      ctx.fill();

      ctx.restore();
    };

    const drawAdapterPlug = (
      x: number,
      y: number,
      angle: number,
      color: string,
      pointingRight: boolean,
      s: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      if (!pointingRight) ctx.scale(-s, s);
      else ctx.scale(s, s);

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(-5, -3.5, 6.5, 7, 2);
      ctx.fill();

      ctx.beginPath();
      ctx.roundRect(1, -7.2, 16, 14.4, 3);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(17, -4.2, 7.5, 8.4, 1.5);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    };

    const drawEthernetPlug = (
      x: number,
      y: number,
      angle: number,
      color: string,
      pointingRight: boolean,
      s: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      if (!pointingRight) ctx.scale(-s, s);
      else ctx.scale(s, s);

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(-4.5, -4.8, 11, 9.6, 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-1, -3.3);
      ctx.lineTo(-1, 3.3);
      ctx.moveTo(2, -3.3);
      ctx.lineTo(2, 3.3);
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(6.5, -5.2, 11, 10.4, 1.5);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = color;
      ctx.lineWidth = 1.35;
      ctx.beginPath();
      ctx.moveTo(15, -5.2);
      ctx.lineTo(6, -9);
      ctx.stroke();

      ctx.restore();
    };

    /**
     * Morphs each process point directly on the cord:
     * openAmt = 0 -> tight compressed kink knot/pinch bead sitting right in the cable kink!
     * openAmt = 1 -> opened streamlined geometric Process Stage node!
     */
    const drawKinkToStageNode = (
      x: number,
      y: number,
      kind: ProcessStageSpec['kind'],
      openAmt: number,
      isPrimaryLane: boolean,
      glow: number,
      isHovered: boolean,
      tugStrain: number,
      nodeScale: number
    ) => {
      ctx.save();
      ctx.translate(x, y);

      if (openAmt < 0.35) {
        // KINK STATE: Compressed kink pinch-point right on the bent wire
        const kinkAlpha = isPrimaryLane ? 0.95 : 0.72;
        const r = (isPrimaryLane ? 4.2 : 3.3) * nodeScale;

        // Subtle pinch strain ticks when kinked/tugged
        if (isPrimaryLane && tugStrain > 0.15) {
          ctx.strokeStyle = `rgba(8, 39, 206, ${clamp(tugStrain * 0.55, 0, 0.7)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(0, 0, r + 4 + tugStrain * 4, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = `rgba(8, 39, 206, ${kinkAlpha})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.restore();
        return;
      }

      // OPENING UP -> STREAMLINED STAGE NODE
      const morphT = clamp((openAmt - 0.35) / 0.65, 0, 1);
      const pop = lerp(0.45, 1, easeOutBack(morphT)) * (isHovered ? 1.16 : 1) * nodeScale;
      ctx.scale(pop, pop);

      if (glow > 0.02 || isHovered) {
        const haloStrength = isHovered ? 0.18 : glow * 0.14;
        ctx.fillStyle = `rgba(8, 39, 206, ${haloStrength})`;
        ctx.beginPath();
        ctx.arc(0, 0, isHovered ? 17 : 14 + glow * 3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = isHovered && isPrimaryLane ? '#0827CE' : '#FFFFFF';
      ctx.strokeStyle = '#0827CE';
      ctx.lineWidth = 1.8;
      const fg = isHovered && isPrimaryLane ? '#FFFFFF' : '#0827CE';

      if (kind === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(0, 0, 2.7, 0, Math.PI * 2);
        ctx.fill();
      } else if (kind === 'diamond') {
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(10, 0);
        ctx.lineTo(0, 10);
        ctx.lineTo(-10, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(0, 0, 2.3, 0, Math.PI * 2);
        ctx.fill();
      } else if (kind === 'square') {
        ctx.beginPath();
        ctx.roundRect(-8.2, -8.2, 16.4, 16.4, 3.2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = fg;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-1.8, -3);
        ctx.lineTo(2.2, 0);
        ctx.lineTo(-1.8, 3);
        ctx.stroke();
      } else {
        // Verified Output Circle + Checkmark
        ctx.beginPath();
        ctx.arc(0, 0, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = fg;
        ctx.lineWidth = 1.75;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-3.6, 0.2);
        ctx.lineTo(-0.9, 2.9);
        ctx.lineTo(4.0, -2.5);
        ctx.stroke();
      }

      ctx.restore();
    };

    let lastFrameTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
      lastFrameTime = now;

      if (!isVisible && completedRef.current) {
        rafId = requestAnimationFrame(render);
        return;
      }

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      if (rect.width > 0 && rect.height > 0) {
        const targetW = Math.round(rect.width * dpr);
        const targetH = Math.round(rect.height * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }

        ctx.save();
        ctx.scale(dpr, dpr);
        const w = rect.width;
        const h = rect.height;
        const isCompact = w < 480;

        ctx.clearRect(0, 0, w, h);

        const ptr = pointerRef.current;
        ptr.influence = lerp(ptr.influence, ptr.inside ? 1 : 0, dt * 6);
        if (ptr.smoothX < -500) {
          ptr.smoothX = ptr.x;
          ptr.smoothY = ptr.y;
        } else {
          ptr.smoothX = lerp(ptr.smoothX, ptr.x, dt * 10);
          ptr.smoothY = lerp(ptr.smoothY, ptr.y, dt * 10);
        }

        ptr.motionBoost *= 0.9;
        if (ptr.inside && activeStartRef.current !== null && !completedRef.current) {
          // Gentle, responsive hover-unwind: hovering & brushing across the knot coaxes it open smoothly
          hoverBoostRef.current += dt * (0.42 + Math.min(0.85, ptr.motionBoost * 0.018));
        }

        const rawElapsed =
          activeStartRef.current !== null ? (now - activeStartRef.current) / 1000 : 0;
        const effectiveTime = rawElapsed + hoverBoostRef.current * 2.4;

        let uncoilProgress = 0;
        let tugStrain = 0;
        let flowPhase = 0;

        if (activeStartRef.current !== null) {
          if (effectiveTime < 1.35) {
            uncoilProgress = 0;
            // One clean, natural knot tug before smoothly unwinding
            tugStrain = Math.exp(-Math.pow((effectiveTime - 0.68) / 0.34, 2)) * 0.95;
          } else if (effectiveTime < 4.75) {
            // Balanced 3.4-second unwind: unhurried yet responsive (not dragging on, not snapping)
            const uRaw = clamp((effectiveTime - 1.35) / 3.4, 0, 1);
            uncoilProgress = easeInOutSine(uRaw);
            tugStrain = Math.exp(-Math.pow((effectiveTime - 1.35) / 0.35, 2)) * 0.28;
          } else {
            uncoilProgress = 1;
            flowPhase = clamp((effectiveTime - 4.75) / 1.7, 0, 1);
            if (!markedReady) {
              markedReady = true;
              setStreamlinedReady(true);
            }
            if (flowPhase >= 1 && !completedRef.current) {
              completedRef.current = true;
              if (onCompleteRef.current) onCompleteRef.current();
            }
          }
        }

        // Stagger how each of the 4 kinks opens up left-to-right into its streamlined process stage!
        const stageOpens = PROCESS_STAGES.map((_, idx) => {
          const startAt = 0.38 + idx * 0.13;
          return clamp((uncoilProgress - startAt) / 0.22, 0, 1);
        });

        const scale = clamp(Math.min(w / 640, h / 320), 0.58, 1.05);
        const padX = isCompact ? Math.max(24, w * 0.065) : Math.max(36, w * 0.085);
        const cleanStartX = padX;
        const cleanEndX = w - padX;
        // Leave top headroom for stage headers (01 INTAKE ... 04 OUTPUT) once kinks open!
        const cy = h * 0.56;
        const laneGap = Math.max(30, 44 * scale);
        const lanesY = [cy - laneGap, cy, cy + laneGap];

        stageScreenXsRef.current = PROCESS_STAGES.map((st) =>
          lerp(cleanStartX, cleanEndX, st.u)
        );

        const cinch = 1 - tugStrain * 0.18 * (1 - uncoilProgress);
        const slowShiftX =
          (1 - uncoilProgress) * Math.sin(now * 0.0022) * 2.2 +
          (1 - uncoilProgress) * tugStrain * 3.2;
        const slowShiftY =
          (1 - uncoilProgress) * Math.cos(now * 0.0019) * 2.2 -
          (1 - uncoilProgress) * tugStrain * 1.8;

        const applyHoverYield = (px: number, py: number, u: number): [number, number] => {
          if (ptr.influence < 0.01) return [px, py];
          const dx = px - ptr.smoothX;
          const dy = py - ptr.smoothY;
          const dist = Math.hypot(dx, dy);
          const radius = 105 * scale;
          if (dist < radius && dist > 0.1) {
            // Soften displacement once fully locked into clean flowchart lines so lines stay crisp
            const flexFactor = lerp(1, 0.22, uncoilProgress);
            const env = Math.sin(u * Math.PI);
            const push =
              Math.pow(1 - dist / radius, 2) *
              20 *
              ptr.influence *
              flexFactor *
              (0.25 + 0.75 * env);
            return [px + (dx / dist) * push, py + (dy / dist) * push];
          }
          return [px, py];
        };

        // Dense 200-sample curves so sharp physical kinks & coils render ultra-smoothly
        const SAMPLES = 200;
        const buildBusinessCable = (
          laneIdx: number,
          startTangled: [number, number],
          endTangled: [number, number],
          startClean: [number, number],
          endClean: [number, number],
          coils: LoopCoil[],
          zBias: number
        ): Vec3[] => {
          const pts: Vec3[] = [];
          const tugOut = tugStrain * 11 * scale * (1 - uncoilProgress);
          const easeDock = easeInOutCubic(uncoilProgress);

          for (let i = 0; i <= SAMPLES; i++) {
            const u = i / SAMPLES;

            const tx0 = startTangled[0] - tugOut;
            const ty0 = startTangled[1];
            const tx1 = endTangled[0] + tugOut;
            const ty1 = endTangled[1];

            const tailWave =
              Math.sin(u * Math.PI * 2.2) * 11 * scale * (1 - uncoilProgress);

            const baseTx = lerp(tx0, tx1, u) + slowShiftX * Math.sin(u * Math.PI);
            const baseTy =
              lerp(ty0, ty1, u) + tailWave + slowShiftY * Math.sin(u * Math.PI);

            const coilOffset = evalCoils(u, coils, cinch, scale, uncoilProgress);
            const kinkOffset = evalStageKinks(u, laneIdx, cinch, scale, stageOpens);

            const tangledX = baseTx + coilOffset.x + kinkOffset.dx;
            const tangledY = baseTy + coilOffset.y + kinkOffset.dy;

            const cleanX = lerp(startClean[0], endClean[0], u);
            const cleanY = lerp(startClean[1], endClean[1], u);

            const rawX = lerp(tangledX, cleanX, easeDock) + kinkOffset.dx * easeDock;
            const rawY = lerp(tangledY, cleanY, easeDock) + kinkOffset.dy * easeDock;

            const [fx, fy] = applyHoverYield(rawX, rawY, u);
            pts.push({
              x: fx,
              y: fy,
              z: coilOffset.z + kinkOffset.dz + zBias,
            });
          }
          return pts;
        };

        const powerCord = buildBusinessCable(
          0,
          [cleanStartX + 12 * scale, lanesY[0] - 8 * scale],
          [cleanEndX - 24 * scale, lanesY[2] + 16 * scale],
          [cleanStartX, lanesY[0]],
          [cleanEndX, lanesY[0]],
          POWER_COILS,
          2
        );

        const ethernetCord = buildBusinessCable(
          1,
          [cleanStartX + 6 * scale, lanesY[2] + 8 * scale],
          [cleanEndX - 32 * scale, lanesY[0] - 14 * scale],
          [cleanStartX, lanesY[1]],
          [cleanEndX, lanesY[1]],
          ETHERNET_COILS,
          0
        );

        const dataCord = buildBusinessCable(
          2,
          [cleanStartX + 20 * scale, lanesY[1] + 5 * scale],
          [cleanEndX - 18 * scale, lanesY[1] + 22 * scale],
          [cleanStartX, lanesY[2]],
          [cleanEndX, lanesY[2]],
          DATA_COILS,
          -2
        );

        const allCords = [
          { pts: powerCord, width: Math.max(3.6, 5.0 * scale), color: '#0827CE' },
          { pts: ethernetCord, width: Math.max(3.0, 4.1 * scale), color: '#1235E6' },
          { pts: dataCord, width: Math.max(2.7, 3.6 * scale), color: '#061FA8' },
        ];

        // =====================================================================
        // PASS 0: Vertical Stage Alignment Lines & Stage Column Headers
        // Emerge gracefully directly above each kink as it opens into a stage!
        // =====================================================================
        const activeHoverIdx = hoveredStageRef.current;

        PROCESS_STAGES.forEach((st, idx) => {
          const openAmt = stageOpens[idx];
          if (openAmt <= 0.45) return;

          const colAlpha = clamp((openAmt - 0.45) / 0.55, 0, 1);
          const isHov = activeHoverIdx === idx;
          const dimOthers = activeHoverIdx !== null && !isHov;

          // Average X of this stage point across the 3 cords
          const pTop = samplePolyline(powerCord, st.u);
          const pBot = samplePolyline(dataCord, st.u);
          const sx = (pTop.x + pBot.x) * 0.5;

          // Vertical dotted coordination hairline linking the 3 parallel cords
          ctx.save();
          ctx.strokeStyle = `rgba(8, 39, 206, ${
            colAlpha * (isHov ? 0.55 : dimOthers ? 0.12 : 0.24)
          })`;
          ctx.lineWidth = isHov ? 1.5 : 1.1;
          ctx.setLineDash([3, 3.5]);
          ctx.beginPath();
          ctx.moveTo(pTop.x, pTop.y - 16 * scale);
          ctx.lineTo(pBot.x, pBot.y);
          ctx.stroke();
          ctx.restore();

          // Stage Number & Stage Name directly above top cord (responsive font & label!)
          const labelY = pTop.y - Math.max(24, 30 * scale) - (1 - colAlpha) * 6;
          ctx.save();
          ctx.globalAlpha = colAlpha * (dimOthers ? 0.42 : 1);
          ctx.fillStyle = '#0827CE';
          ctx.textAlign = 'center';

          // Tiny index numeral ('01')
          ctx.font = `400 ${isCompact ? 9 : 10}px "Inter", sans-serif`;
          ctx.fillText(st.num, sx, labelY - (isCompact ? 12 : 14));

          // Stage title ('INPUTS', 'CONTROLS', 'AUTOMATE', 'OUTCOMES')
          ctx.font = `${isHov ? 600 : 500} ${
            isCompact ? 8.2 : 11
          }px "Inter", sans-serif`;
          const textToDraw = (isCompact ? st.shortLabel : st.label).toUpperCase();
          ctx.fillText(textToDraw, sx, labelY);
          ctx.restore();
        });

        // =====================================================================
        // PASS 1: Continuous Soft Table Cast Shadow on Pure White (Zero Beading!)
        // =====================================================================
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = 'rgba(8, 39, 206, 0.09)';
        for (const c of allCords) {
          traceSmoothPath(ctx, c.pts, 0, c.pts.length - 1, 3.5, 6.5);
          ctx.lineWidth = c.width + 2.2;
          ctx.stroke();
        }
        ctx.restore();

        // =====================================================================
        // PASS 2: Silky-Smooth Solid Cords with True 3D Over/Under Crossings!
        // Chunked multi-point continuous spans eliminate ALL round-cap beading!
        // =====================================================================
        if (uncoilProgress > 0.94) {
          // Completely untangled: draw each cord as ONE unbroken continuous spline!
          ctx.save();
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          for (const c of allCords) {
            traceSmoothPath(ctx, c.pts, 0, c.pts.length - 1);
            ctx.strokeStyle = c.color;
            ctx.lineWidth = c.width;
            ctx.stroke();
          }
          ctx.restore();
        } else {
          // Tangled / Uncoiling: sort contiguous 10-sample ribbon chunks by Z
          interface RibbonChunk {
            pts: Vec3[];
            i0: number;
            i1: number;
            zMid: number;
            width: number;
            color: string;
          }

          const CHUNK = 10;
          const chunks: RibbonChunk[] = [];
          for (const c of allCords) {
            for (let i = 0; i < c.pts.length - 1; i += CHUNK) {
              const i1 = Math.min(c.pts.length - 1, i + CHUNK);
              let zSum = 0;
              for (let k = i; k <= i1; k++) zSum += c.pts[k].z;
              chunks.push({
                pts: c.pts,
                i0: i,
                i1,
                zMid: zSum / (i1 - i + 1),
                width: c.width,
                color: c.color,
              });
            }
          }

          chunks.sort((a, b) => a.zMid - b.zMid);

          ctx.save();
          ctx.lineJoin = 'round';

          for (const ch of chunks) {
            // 1. White crossing bridge halo with 'butt' caps so it NEVER caps over its own neighbor!
            ctx.lineCap = 'butt';
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = ch.width + 3.0;
            traceSmoothPath(ctx, ch.pts, ch.i0, ch.i1);
            ctx.stroke();

            // 2. Solid Majorelle Blue core with 'round' caps welding seamlessly to adjacent chunks!
            ctx.lineCap = 'round';
            ctx.strokeStyle = ch.color;
            ctx.lineWidth = ch.width;
            traceSmoothPath(ctx, ch.pts, ch.i0, ch.i1);
            ctx.stroke();
          }

          // Re-weld chunk seam joints (2-sample micro-bridge) so even sharp curves have zero white hairline nick
          ctx.lineCap = 'round';
          for (const c of allCords) {
            ctx.strokeStyle = c.color;
            ctx.lineWidth = c.width;
            for (let j = CHUNK; j < c.pts.length - 1; j += CHUNK) {
              traceSmoothPath(ctx, c.pts, Math.max(0, j - 1), Math.min(c.pts.length - 1, j + 1));
              ctx.stroke();
            }
          }
          ctx.restore();
        }

        // =====================================================================
        // PASS 3: Signal Pulses (Bottlenecked at Kinks vs. Streamlined Flow)
        // =====================================================================
        const pulseWave = uncoilProgress >= 0.96 ? ((now * 0.00048) % 1) : -1;

        if (uncoilProgress < 0.55) {
          // While kinked: signal pulses travel up to the first kink (u=0.21), bottleneck & recoil!
          const messyFade = 1 - clamp(uncoilProgress / 0.55, 0, 1);
          ctx.save();
          allCords.forEach((c, idx) => {
            const cycle = (now * 0.0005 + idx * 0.33) % 1;
            const hitKink = cycle > 0.55;
            const uPos = hitKink
              ? PROCESS_STAGES[0].u - Math.sin((cycle - 0.55) * Math.PI * 5) * 0.015
              : lerp(0.03, PROCESS_STAGES[0].u, cycle / 0.55);

            const pt = samplePolyline(c.pts, uPos);
            const alpha = hitKink
              ? messyFade * (1 - (cycle - 0.55) / 0.45)
              : messyFade * 0.85;

            ctx.fillStyle = `rgba(8, 39, 206, ${alpha})`;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 4.2 * scale, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.restore();
        } else if (pulseWave >= 0) {
          // Streamlined: clean pulses glide smoothly across all 4 opened process stages!
          ctx.save();
          for (let lane = 0; lane < 3; lane++) {
            const px = lerp(cleanStartX, cleanEndX, pulseWave);
            const py = lanesY[lane];

            const grad = ctx.createLinearGradient(px - 26 * scale, py, px, py);
            grad.addColorStop(0, 'rgba(8, 39, 206, 0)');
            grad.addColorStop(1, 'rgba(8, 39, 206, 0.4)');
            ctx.strokeStyle = grad;
            ctx.lineWidth = 4.5 * scale;
            ctx.beginPath();
            ctx.moveTo(Math.max(cleanStartX, px - 26 * scale), py);
            ctx.lineTo(px, py);
            ctx.stroke();

            ctx.fillStyle = '#0827CE';
            ctx.beginPath();
            ctx.arc(px, py, 4.6 * scale, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(px, py, 1.9 * scale, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // =====================================================================
        // PASS 4: Business Hardware Plugs
        // =====================================================================
        const angleStart = (pts: Vec3[]) =>
          Math.atan2(pts[4].y - pts[0].y, pts[4].x - pts[0].x);
        const angleEnd = (pts: Vec3[]) => {
          const n = pts.length - 1;
          return Math.atan2(pts[n].y - pts[n - 4].y, pts[n].x - pts[n - 4].x);
        };

        const plugScale = clamp(scale, 0.72, 1);

        drawAcPowerPlug(
          powerCord[0].x,
          powerCord[0].y,
          lerp(angleStart(powerCord) - 0.2, 0, uncoilProgress),
          '#0827CE',
          plugScale
        );
        const pLast = powerCord[powerCord.length - 1];
        drawAdapterPlug(
          pLast.x,
          pLast.y,
          lerp(angleEnd(powerCord) + 0.3, 0, uncoilProgress),
          '#0827CE',
          true,
          plugScale
        );

        drawEthernetPlug(
          ethernetCord[0].x,
          ethernetCord[0].y,
          lerp(angleStart(ethernetCord) + Math.PI + 0.24, Math.PI, uncoilProgress),
          '#1235E6',
          true,
          plugScale
        );
        const eLast = ethernetCord[ethernetCord.length - 1];
        drawEthernetPlug(
          eLast.x,
          eLast.y,
          lerp(angleEnd(ethernetCord) - 0.35, 0, uncoilProgress),
          '#1235E6',
          true,
          plugScale
        );

        drawAdapterPlug(
          dataCord[0].x,
          dataCord[0].y,
          lerp(angleStart(dataCord) + Math.PI - 0.18, Math.PI, uncoilProgress),
          '#061FA8',
          true,
          plugScale
        );
        const dLast = dataCord[dataCord.length - 1];
        drawAdapterPlug(
          dLast.x,
          dLast.y,
          lerp(angleEnd(dataCord) + 0.25, 0, uncoilProgress),
          '#061FA8',
          true,
          plugScale
        );

        // =====================================================================
        // PASS 5: Kinks -> Streamlined Process Points Riding Directly on Cords!
        // =====================================================================
        const nodeScale = clamp(scale, 0.76, 1);
        for (let sIdx = 0; sIdx < PROCESS_STAGES.length; sIdx++) {
          const st = PROCESS_STAGES[sIdx];
          const openAmt = stageOpens[sIdx];
          const distToPulse = pulseWave >= 0 ? Math.abs(pulseWave - st.u) : 1;
          const glow = clamp(1 - distToPulse / 0.12, 0, 1);
          const isHov = activeHoverIdx === sIdx;

          for (let lane = 0; lane < 3; lane++) {
            // While kinked, show the primary kink pinch on each cord right at st.u!
            const pt = samplePolyline(allCords[lane].pts, st.u);
            drawKinkToStageNode(
              pt.x,
              pt.y,
              st.kind,
              openAmt,
              lane === 1,
              glow,
              isHov,
              tugStrain,
              nodeScale
            );
          }
        }

        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const updateHoveredStage = (clientX: number, rect: DOMRect) => {
    const localX = clientX - rect.left;
    const xs = stageScreenXsRef.current;
    if (!xs.length) return;

    let bestIdx: number | null = null;
    let bestDist = 56;
    for (let i = 0; i < xs.length; i++) {
      const d = Math.abs(localX - xs[i]);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    if (hoveredStageRef.current !== bestIdx) {
      hoveredStageRef.current = bestIdx;
      setHoveredStageIdx(bestIdx);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;
    if (pointerRef.current.prevX > -500) {
      const dist = Math.hypot(nx - pointerRef.current.prevX, ny - pointerRef.current.prevY);
      pointerRef.current.motionBoost = Math.min(45, pointerRef.current.motionBoost + dist * 0.4);
    }
    pointerRef.current.prevX = nx;
    pointerRef.current.prevY = ny;
    pointerRef.current.x = nx;
    pointerRef.current.y = ny;
    if (!pointerRef.current.inside) {
      pointerRef.current.inside = true;
      if (onHoverStateChange) onHoverStateChange(true);
    }
    updateHoveredStage(e.clientX, rect);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    updateHoveredStage(e.clientX, rect);
  };

  const handlePointerLeave = () => {
    pointerRef.current.inside = false;
    hoveredStageRef.current = null;
    setHoveredStageIdx(null);
    if (onHoverStateChange) onHoverStateChange(false);
  };

  const activeStageDetail =
    hoveredStageIdx !== null ? PROCESS_STAGES[hoveredStageIdx].detail : null;

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-1 min-h-0 w-full">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Interactive animation showing tangled business cords unwinding into four streamlined workflow stages: Inputs, Controls, Automation, and Outcomes."
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerDown}
          onPointerLeave={handlePointerLeave}
          className="w-full h-full block bg-transparent cursor-pointer touch-pan-y"
        />
      </div>

      {/* Fixed-height responsive stage readout so tapping on mobile does not resize the canvas */}
      <div
        className="h-[2.4rem] sm:h-[1.6rem] px-3 sm:px-6 text-right text-[11px] sm:text-xs font-light tracking-wide transition-opacity duration-300 overflow-hidden"
        style={{
          color: 'var(--majorelle)',
          opacity: streamlinedReady && activeStageDetail ? 0.9 : 0,
        }}
      >
        {activeStageDetail || ''}
      </div>
    </div>
  );
};
