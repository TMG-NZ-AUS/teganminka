import React, { useEffect, useRef, useState } from 'react';

export type PipelineVariationMode =
  | 'ai-research'
  | 'compliance-radar'
  | 'empirical-research'
  | 'cross-system-ops';

interface StageCaption {
  shortTitle: string;
  sub: string;
  description: string;
  xRatio: number;
}

const VARIATION_STAGES: Record<PipelineVariationMode, StageCaption[]> = {
  'ai-research': [
    {
      shortTitle: 'Sources',
      sub: 'Scheduled runs',
      description:
        '01 / Scheduled Collection: Cloud runs gather primary inputs on planned windows rather than running wasteful always-on servers.',
      xRatio: 0.09,
    },
    {
      shortTitle: 'Central Sync',
      sub: 'Health checks',
      description:
        '02 / Automated Handoff: Raw inputs transfer into structured regional storage with status summaries so gaps are spotted early.',
      xRatio: 0.3,
    },
    {
      shortTitle: 'Quality Gate',
      sub: 'Completeness rules',
      description:
        '03 / Validation & Packaging: Automated checks filter out incomplete samples and lock verified datasets so figures stay tamper-proof.',
      xRatio: 0.51,
    },
    {
      shortTitle: 'Git Repos',
      sub: 'Templated updates',
      description:
        '04 / Version Control: Verified figures flow into independent repositories via structured templates rather than manual copy-pasting.',
      xRatio: 0.74,
    },
    {
      shortTitle: 'Release',
      sub: 'Human sign-off',
      description:
        '05 / Governed Release: Pre-release checks confirm accuracy and hold any unexpected shifts for human approval before publishing.',
      xRatio: 0.92,
    },
  ],
  'compliance-radar': [
    {
      shortTitle: 'Obligations',
      sub: 'Routine schedule',
      description:
        '01 / Routine Obligations: Tracking recurring licensing, disclosure, and statutory reporting deadlines on a live compliance calendar.',
      xRatio: 0.1,
    },
    {
      shortTitle: 'Reg Updates',
      sub: 'Policy radar',
      description:
        '02 / Regulatory Monitoring: Scanning incoming legislative or framework shifts early and mapping exactly which internal policies are impacted.',
      xRatio: 0.3,
    },
    {
      shortTitle: 'Risk Register',
      sub: 'Live tracking',
      description:
        '03 / Risk Registers & Logs: Maintaining live risk registers, breach and incident logs, and clear remediation ownership.',
      xRatio: 0.5,
    },
    {
      shortTitle: 'Rollout',
      sub: 'Project delivery',
      description:
        '04 / Compliance Project Management: Coordinating leadership, staff, and external consultants to implement licensing or process changes on time.',
      xRatio: 0.7,
    },
    {
      shortTitle: 'Audit Ready',
      sub: 'Verified trail',
      description:
        '05 / Continuous Audit Readiness: Every check, policy update, and sign-off logged cleanly so external audits require zero scrambling.',
      xRatio: 0.9,
    },
  ],
  'empirical-research': [
    {
      shortTitle: 'Raw Sources',
      sub: 'Primary records',
      description:
        '01 / Primary Gathering: Collecting public registries, archival records, financial datasets, and field evidence from original sources.',
      xRatio: 0.1,
    },
    {
      shortTitle: 'Methodology',
      sub: 'Verification lens',
      description:
        '02 / Methodological Filtering: Applying consistent inclusion criteria to separate verifiable evidence from noise or confounded figures.',
      xRatio: 0.3,
    },
    {
      shortTitle: 'Analysis',
      sub: 'Cross-checking',
      description:
        '03 / Quantitative & Policy Analysis: Tracing incentives, longitudinal patterns, and cohort comparisons without losing source provenance.',
      xRatio: 0.5,
    },
    {
      shortTitle: 'Citations',
      sub: 'Linked lineage',
      description:
        '04 / Citation Architecture: Keeping every claim, calculation, and archival fact explicitly linked back to its underlying primary document.',
      xRatio: 0.7,
    },
    {
      shortTitle: 'Synthesis',
      sub: 'Clear findings',
      description:
        '05 / Structured Outputs: Turning rigorous research into legible executive briefs, datasets, essays, or private archival portals.',
      xRatio: 0.9,
    },
  ],
  'cross-system-ops': [
    {
      shortTitle: 'Inputs',
      sub: 'Single entry',
      description:
        '01 / Single Point of Entry: Client or operational data enters once rather than being re-keyed across email, forms, and spreadsheets.',
      xRatio: 0.1,
    },
    {
      shortTitle: 'Sync Ring',
      sub: 'Unified API bus',
      description:
        '02 / Central Orchestration: Connecting CRM, finance, internal workspaces, and automation layers through one coordinated synchronization hub.',
      xRatio: 0.3,
    },
    {
      shortTitle: 'Reconcile',
      sub: 'Cross-system check',
      description:
        '03 / Automated Controls: Cross-checking records, commissions, and status updates across platforms so discrepancies surface immediately.',
      xRatio: 0.5,
    },
    {
      shortTitle: 'Team Flow',
      sub: 'Clean handoffs',
      description:
        '04 / Coordinated Handoffs: Specialists, operations, and finance stay in sync automatically without chasing status emails.',
      xRatio: 0.7,
    },
    {
      shortTitle: 'Visibility',
      sub: 'Live reporting',
      description:
        '05 / Operational Clarity: Accurate management reporting, cleaner onboarding, and hours returned to high-value client work.',
      xRatio: 0.9,
    },
  ],
};

interface FlowPacket {
  leg: number;
  t: number;
  speed: number;
  lane: number;
  flagged?: boolean;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function evalCubic(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x3: number,
  y3: number,
  t: number
): [number, number] {
  const u = 1 - t;
  const uu = u * u;
  const tt = t * t;
  return [
    uu * u * x0 + 3 * uu * t * x1 + 3 * u * tt * x2 + tt * t * x3,
    uu * u * y0 + 3 * uu * t * y1 + 3 * u * tt * y2 + tt * t * y3,
  ];
}

export const WorkflowVariationsCanvas: React.FC<{
  mode: PipelineVariationMode;
}> = ({ mode }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeStage, setActiveStage] = useState<number>(2);
  const activeStageRef = useRef<number>(2);
  const hoveredStageRef = useRef<number | null>(null);
  const modeRef = useRef<PipelineVariationMode>(mode);
  const stageXsRef = useRef<number[]>([]);
  const actionPulseRef = useRef<number>(0);

  useEffect(() => {
    activeStageRef.current = activeStage;
  }, [activeStage]);

  useEffect(() => {
    modeRef.current = mode;
    setActiveStage(2);
    actionPulseRef.current = 1;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);
    let packets: FlowPacket[] = [];
    let currentRenderedMode: PipelineVariationMode = modeRef.current;
    let spawnClock = 0;
    let counter = 0;
    let gateFlash = 0;
    let hubPulse = 0;
    let regAlertWave = 0;
    let syncWaveAngle = 0;
    let syncPulseRadius = 0;
    let activeToolTrigger = 0;
    let lastTime = performance.now();

    const spawnAiPackets = (count: number) => {
      for (let i = 0; i < count; i++) {
        counter++;
        packets.push({
          leg: 0,
          t: Math.random() * 0.14,
          speed: 0.52 + Math.random() * 0.14,
          lane: (counter + i) % 6,
          flagged: counter % 6 === 0,
        });
      }
    };

    const spawnResearchPackets = (count: number) => {
      for (let i = 0; i < count; i++) {
        counter++;
        packets.push({
          leg: 0,
          t: Math.random() * 0.12,
          speed: 0.44 + Math.random() * 0.12,
          lane: (counter + i) % 7,
          flagged: counter % 5 === 0,
        });
      }
    };

    spawnAiPackets(5);

    const drawTick = (cx: number, cy: number, color: string, scale = 1) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.45;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-2.8, 0.2);
      ctx.lineTo(-0.7, 2.3);
      ctx.lineTo(3.1, -2.0);
      ctx.stroke();
      ctx.restore();
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isVisible) {
        rafId = requestAnimationFrame(render);
        return;
      }

      if (currentRenderedMode !== modeRef.current) {
        currentRenderedMode = modeRef.current;
        packets = [];
        regAlertWave = 0;
        syncPulseRadius = 0;
        if (currentRenderedMode === 'ai-research') spawnAiPackets(6);
        if (currentRenderedMode === 'empirical-research') spawnResearchPackets(6);
      }

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      if (rect.width > 0 && rect.height > 0) {
        const tw = Math.round(rect.width * dpr);
        const th = Math.round(rect.height * dpr);
        if (canvas.width !== tw || canvas.height !== th) {
          canvas.width = tw;
          canvas.height = th;
        }

        ctx.save();
        ctx.scale(dpr, dpr);
        const w = rect.width;
        const h = rect.height;
        const compact = w < 540;
        const m = currentRenderedMode;

        ctx.clearRect(0, 0, w, h);

        if (actionPulseRef.current > 0) {
          if (m === 'ai-research') spawnAiPackets(5);
          else if (m === 'empirical-research') spawnResearchPackets(6);
          else if (m === 'compliance-radar') regAlertWave = 1.0;
          else if (m === 'cross-system-ops') {
            syncPulseRadius = 0.01;
            activeToolTrigger = (activeToolTrigger + 1) % 6;
          }
          actionPulseRef.current = 0;
        }

        gateFlash = Math.max(0, gateFlash - dt * 2.2);
        hubPulse = Math.max(0, hubPulse - dt * 2.4);
        regAlertWave = Math.max(0, regAlertWave - dt * 0.42);

        const stages = VARIATION_STAGES[m];
        const xs = stages.map((s) => w * s.xRatio);
        stageXsRef.current = xs;

        const topHead = compact ? 36 : 46;
        const usableH = h - topHead - 14;
        const cy = topHead + usableH * 0.52;
        const sel = activeStageRef.current;

        // 1. Shared Clean Top Stage Headers
        stages.forEach((st, idx) => {
          const isSel = sel === idx;
          const sx = xs[idx];
          ctx.save();
          ctx.textAlign = 'center';
          ctx.fillStyle = '#0827CE';
          ctx.globalAlpha = isSel ? 1 : 0.48;
          ctx.font = `${isSel ? 600 : 500} ${compact ? 9.5 : 11}px "Inter", sans-serif`;
          ctx.fillText(
            compact ? `0${idx + 1}` : st.shortTitle.toUpperCase(),
            sx,
            16
          );
          if (!compact) {
            ctx.font = '300 10px "Inter", sans-serif';
            ctx.globalAlpha = isSel ? 0.82 : 0.42;
            ctx.fillText(st.sub, sx, 30);
          }
          if (isSel) {
            const bw = compact ? 18 : 42;
            ctx.globalAlpha = 0.9;
            ctx.fillRect(sx - bw / 2, compact ? 21 : 35, bw, 1.5);
          }
          ctx.restore();
        });

        // ===================================================================
        // MODE 1: AI & DATA PIPELINES (Kept as-is!)
        // ===================================================================
        if (m === 'ai-research') {
          spawnClock += dt;
          if (spawnClock > 0.45 && packets.length < 44) {
            spawnClock = 0;
            spawnAiPackets(1);
          }

          const vmSpan = Math.min(usableH * 0.82, 162);
          const vmYs = Array.from({ length: 6 }, (_, i) =>
            cy - vmSpan * 0.5 + (i / 5) * vmSpan
          );
          const repoSpan = Math.min(usableH * 0.88, 178);
          const repoYs = Array.from({ length: 8 }, (_, i) =>
            cy - repoSpan * 0.5 + (i / 7) * repoSpan
          );

          ctx.save();
          for (let i = 0; i < 6; i++) {
            const cpX = lerp(xs[0] + 8, xs[1] - 14, 0.52);
            const yEnd = lerp(cy - 10, cy + 10, i / 5);
            ctx.strokeStyle =
              sel <= 1 ? 'rgba(8, 39, 206, 0.34)' : 'rgba(8, 39, 206, 0.15)';
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(xs[0] + 8, vmYs[i]);
            ctx.bezierCurveTo(cpX, vmYs[i], cpX, yEnd, xs[1] - 14, yEnd);
            ctx.stroke();
          }
          ctx.strokeStyle =
            sel === 1 || sel === 2 ? 'rgba(8, 39, 206, 0.45)' : 'rgba(8, 39, 206, 0.2)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(xs[1] + 14, cy);
          ctx.lineTo(xs[2] - 20, cy);
          ctx.stroke();

          for (let r = 0; r < 8; r++) {
            const cpX = lerp(xs[2] + 18, xs[3] - 8, 0.5);
            ctx.strokeStyle =
              sel === 2 || sel === 3 ? 'rgba(8, 39, 206, 0.34)' : 'rgba(8, 39, 206, 0.15)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(xs[2] + 18, cy);
            ctx.bezierCurveTo(cpX, cy, cpX, repoYs[r], xs[3] - 8, repoYs[r]);
            ctx.stroke();

            ctx.strokeStyle =
              sel >= 3 ? 'rgba(8, 39, 206, 0.36)' : 'rgba(8, 39, 206, 0.16)';
            ctx.beginPath();
            ctx.moveTo(xs[3] + 8, repoYs[r]);
            ctx.lineTo(xs[4] - 8, repoYs[r]);
            ctx.stroke();
          }
          ctx.restore();

          for (let p = packets.length - 1; p >= 0; p--) {
            const pkt = packets[p];
            pkt.t += dt * pkt.speed;
            if (pkt.leg === 0) {
              if (pkt.t >= 1) {
                pkt.leg = 1;
                pkt.t = 0;
                pkt.speed = 0.85;
              } else {
                const yEnd = lerp(cy - 10, cy + 10, pkt.lane / 5);
                const cpX = lerp(xs[0] + 8, xs[1] - 14, 0.52);
                const [px, py] = evalCubic(
                  xs[0] + 8,
                  vmYs[pkt.lane],
                  cpX,
                  vmYs[pkt.lane],
                  cpX,
                  yEnd,
                  xs[1] - 14,
                  yEnd,
                  pkt.t
                );
                ctx.beginPath();
                ctx.arc(px, py, 3, 0, Math.PI * 2);
                ctx.fillStyle = pkt.flagged ? '#FFFFFF' : '#0827CE';
                ctx.fill();
                if (pkt.flagged) {
                  ctx.strokeStyle = '#0827CE';
                  ctx.lineWidth = 1.3;
                  ctx.stroke();
                }
              }
            } else if (pkt.leg === 1) {
              if (pkt.flagged && pkt.t > 0.72) {
                if (pkt.t - dt * pkt.speed <= 0.72) gateFlash = 1;
                const dropT = (pkt.t - 0.72) / 0.55;
                if (dropT >= 1) {
                  packets.splice(p, 1);
                  continue;
                }
                ctx.save();
                ctx.globalAlpha = 1 - dropT;
                ctx.strokeStyle = '#0827CE';
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.arc(xs[2] - 22 - dropT * 5, cy + dropT * dropT * 36, 2.8, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
              } else if (pkt.t >= 1) {
                hubPulse = 1;
                const base = (pkt.lane * 2) % 8;
                packets.splice(p, 1);
                for (let f = 0; f < 2; f++) {
                  packets.push({
                    leg: 2,
                    t: 0,
                    speed: 0.65 + f * 0.08,
                    lane: (base + f * 3) % 8,
                  });
                }
              } else {
                const px = lerp(xs[1] + 14, xs[2] - 20, pkt.t);
                ctx.beginPath();
                ctx.arc(px, cy, 3.2, 0, Math.PI * 2);
                ctx.fillStyle = pkt.flagged ? '#FFFFFF' : '#0827CE';
                ctx.fill();
                if (pkt.flagged) {
                  ctx.strokeStyle = '#0827CE';
                  ctx.lineWidth = 1.3;
                  ctx.stroke();
                }
              }
            } else if (pkt.leg === 2) {
              if (pkt.t >= 1) {
                pkt.leg = 3;
                pkt.t = 0;
                pkt.speed = 0.95;
              } else {
                const cpX = lerp(xs[2] + 18, xs[3] - 8, 0.5);
                const [px, py] = evalCubic(
                  xs[2] + 18,
                  cy,
                  cpX,
                  cy,
                  cpX,
                  repoYs[pkt.lane],
                  xs[3] - 8,
                  repoYs[pkt.lane],
                  pkt.t
                );
                ctx.fillStyle = '#0827CE';
                ctx.fillRect(px - 2.5, py - 2.5, 5, 5);
              }
            } else {
              if (pkt.t >= 1) packets.splice(p, 1);
              else {
                const px = lerp(xs[3] + 8, xs[4] - 8, pkt.t);
                ctx.fillStyle = '#0827CE';
                ctx.beginPath();
                ctx.arc(px, repoYs[pkt.lane], 2.7, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }

          vmYs.forEach((vy, i) => {
            const pulse = 0.5 + 0.5 * Math.sin(now * 0.004 + i);
            ctx.fillStyle = '#FFFFFF';
            ctx.strokeStyle = '#0827CE';
            ctx.lineWidth = sel === 0 ? 1.9 : 1.4;
            ctx.beginPath();
            ctx.roundRect(xs[0] - 7, vy - 5.5, 14, 11, 2.5);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = `rgba(8, 39, 206, ${0.35 + pulse * 0.65})`;
            ctx.beginPath();
            ctx.arc(xs[0], vy, 2.2, 0, Math.PI * 2);
            ctx.fill();
          });

          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#0827CE';
          ctx.lineWidth = sel === 1 ? 2 : 1.6;
          ctx.beginPath();
          ctx.roundRect(xs[1] - 13, cy - 17, 26, 34, 5);
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(xs[1] - 7, cy - 5);
          ctx.lineTo(xs[1] + 7, cy - 5);
          ctx.moveTo(xs[1] - 7, cy + 1);
          ctx.lineTo(xs[1] + 7, cy + 1);
          ctx.moveTo(xs[1] - 7, cy + 7);
          ctx.lineTo(xs[1] + 7, cy + 7);
          ctx.stroke();

          ctx.save();
          ctx.translate(xs[2], cy);
          if (gateFlash > 0.02) {
            ctx.strokeStyle = `rgba(8, 39, 206, ${gateFlash * 0.55})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(-18, 0, 7 + (1 - gateFlash) * 9, -Math.PI * 0.6, Math.PI * 0.6);
            ctx.stroke();
          }
          ctx.save();
          ctx.rotate(now * 0.0005);
          ctx.strokeStyle = 'rgba(8, 39, 206, 0.36)';
          ctx.lineWidth = 1.25;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(0, 0, 21 + hubPulse * 2, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#0827CE';
          ctx.lineWidth = sel === 2 ? 2 : 1.7;
          ctx.beginPath();
          ctx.moveTo(0, -15);
          ctx.lineTo(15, 0);
          ctx.lineTo(0, 15);
          ctx.lineTo(-15, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#0827CE';
          ctx.fillRect(-4.5, -4.5, 9, 9);
          ctx.restore();

          repoYs.forEach((ry) => {
            ctx.fillStyle = '#FFFFFF';
            ctx.strokeStyle = '#0827CE';
            ctx.lineWidth = sel === 3 ? 1.8 : 1.35;
            ctx.beginPath();
            ctx.arc(xs[3], ry, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#0827CE';
            ctx.beginPath();
            ctx.arc(xs[3], ry, 2, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = sel === 4 ? '#0827CE' : '#FFFFFF';
            ctx.strokeStyle = '#0827CE';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.roundRect(xs[4] - 6.5, ry - 5, 13, 10, 2.2);
            ctx.fill();
            ctx.stroke();
            drawTick(xs[4], ry, sel === 4 ? '#FFFFFF' : '#0827CE', 0.9);
          });
        }

        // ===================================================================
        // MODE 2: COMPLIANCE, AUDITS & RISK REGISTERS (Orbital Radar + Live Register!)
        // ===================================================================
        else if (m === 'compliance-radar') {
          const radarCx = compact ? w * 0.21 : w * 0.28;
          const radarCy = cy;
          const maxR = Math.min(usableH * 0.44, w * (compact ? 0.15 : 0.18), 78);
          const sweepAng = (now * 0.00052) % (Math.PI * 2);

          // 1. Left: Concentric Orbital Regulatory Radar
          ctx.save();
          ctx.translate(radarCx, radarCy);

          [0.36, 0.68, 1.0].forEach((mult) => {
            ctx.strokeStyle = 'rgba(8, 39, 206, 0.22)';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.arc(0, 0, maxR * mult, 0, Math.PI * 2);
            ctx.stroke();
          });

          // Crosshair axes
          ctx.strokeStyle = 'rgba(8, 39, 206, 0.12)';
          ctx.beginPath();
          ctx.moveTo(-maxR - 8, 0);
          ctx.lineTo(maxR + 8, 0);
          ctx.moveTo(0, -maxR - 8);
          ctx.lineTo(0, maxR + 8);
          ctx.stroke();

          // Regulatory Update Alert Ripple when triggered!
          if (regAlertWave > 0.01) {
            const expR = (1 - regAlertWave) * (maxR + 22);
            ctx.strokeStyle = `rgba(8, 39, 206, ${regAlertWave * 0.75})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, expR, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Rotating Radar Sweep Wedge
          ctx.fillStyle = 'rgba(8, 39, 206, 0.10)';
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, maxR, sweepAng - 0.55, sweepAng);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = '#0827CE';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(sweepAng) * maxR, Math.sin(sweepAng) * maxR);
          ctx.stroke();

          // 5 Orbiting Obligation Blips (Licensing, Audits, Disclosures, Risk Review, Reg Update)
          const blips = [
            { a: 0.55, r: 0.68, row: 0 },
            { a: 1.85, r: 0.96, row: 1 },
            { a: 3.1, r: 0.68, row: 2 },
            { a: 4.35, r: 0.96, row: 3 },
            { a: 5.5, r: 0.36, row: 4 },
          ];

          const rowActiveGlows = [0, 0, 0, 0, 0];
          blips.forEach((b) => {
            const diff = ((sweepAng - b.a) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
            const ping = clamp(1 - diff / 1.85, 0, 1);
            rowActiveGlows[b.row] = ping;

            const bxP = Math.cos(b.a) * maxR * b.r;
            const byP = Math.sin(b.a) * maxR * b.r;

            if (ping > 0.1) {
              ctx.strokeStyle = `rgba(8, 39, 206, ${ping * 0.45})`;
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.arc(bxP, byP, 4 + (1 - ping) * 9, 0, Math.PI * 2);
              ctx.stroke();
            }

            ctx.fillStyle = ping > 0.5 ? '#0827CE' : '#FFFFFF';
            ctx.strokeStyle = '#0827CE';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(bxP, byP, 4.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          });

          // Center Compliance Core
          ctx.fillStyle = '#0827CE';
          ctx.beginPath();
          ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // 2. Right: Live Architectural Risk Register & Audit Log Grid
          const regX = compact ? w * 0.42 : w * 0.5;
          const regW = compact ? w * 0.55 : Math.min(w * 0.44, 300);
          const regH = Math.min(usableH * 0.82, 160);
          const regY = cy - regH * 0.5;

          const rowLabels = compact
            ? ['LICENSING', 'REG UPDATES', 'RISK & LOGS', 'AUDITS', 'ROLLOUT']
            : [
                'LICENSING OBLIGATIONS',
                'REGULATORY UPDATES',
                'RISK REGISTER & LOGS',
                'INTERNAL AUDITS',
                'POLICY ROLLOUT',
              ];

          // Bridge lines from radar edge into register rows
          ctx.save();
          ctx.strokeStyle = 'rgba(8, 39, 206, 0.18)';
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(radarCx + maxR + 6, radarCy);
          ctx.lineTo(regX - 6, radarCy);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#0827CE';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(regX, regY, regW, regH, 5);
          ctx.fill();
          ctx.stroke();

          const rowH = regH / rowLabels.length;
          rowLabels.forEach((lbl, idx) => {
            const ry = regY + idx * rowH;
            const glow = rowActiveGlows[idx];
            const isAlerted = regAlertWave > 0.15 && (idx === 1 || idx === 2 || idx === 4);

            if (idx > 0) {
              ctx.strokeStyle = 'rgba(8, 39, 206, 0.14)';
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(regX, ry);
              ctx.lineTo(regX + regW, ry);
              ctx.stroke();
            }

            if (glow > 0.25 || isAlerted) {
              ctx.fillStyle = `rgba(8, 39, 206, ${
                isAlerted ? regAlertWave * 0.14 : glow * 0.08
              })`;
              ctx.fillRect(regX + 1, ry + 1, regW - 2, rowH - 2);
            }

            // Row title
            ctx.fillStyle = '#0827CE';
            ctx.globalAlpha = glow > 0.3 || isAlerted ? 1 : 0.72;
            ctx.font = `${compact ? 8.2 : 9.5}px "Inter", sans-serif`;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(lbl, regX + (compact ? 9 : 12), ry + rowH * 0.5);

            // Live status indicator on right of each register row
            const sx = regX + regW - (compact ? 14 : 18);
            const sy = ry + rowH * 0.5;
            ctx.globalAlpha = 1;
            if (isAlerted) {
              // Pulsing review ring while regulatory update propagates
              ctx.strokeStyle = '#0827CE';
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.arc(sx, sy, 5.5, 0, Math.PI * 2);
              ctx.stroke();
              ctx.fillStyle = '#0827CE';
              ctx.beginPath();
              ctx.arc(sx, sy, 2, 0, Math.PI * 2);
              ctx.fill();
            } else {
              drawTick(sx, sy, '#0827CE', 0.95);
            }
          });
          ctx.restore();
        }

        // ===================================================================
        // MODE 4: EMPIRICAL RESEARCH & EVIDENCE SYNTHESIS
        // Raw Sources -> Methodology Lens -> Analysis Refining Chamber -> Citations -> Synthesis
        // ===================================================================
        else if (m === 'empirical-research') {
          spawnClock += dt;
          if (spawnClock > 0.4 && packets.length < 44) {
            spawnClock = 0;
            spawnResearchPackets(1);
          }

          const srcX = xs[0];
          const lensX = xs[1];
          const procX = xs[2];
          const synX = xs[3];
          const outX = xs[4];

          const srcSpan = Math.min(usableH * 0.84, 166);
          const srcYs = Array.from({ length: 7 }, (_, i) =>
            cy - srcSpan * 0.5 + (i / 6) * srcSpan
          );
          const synSpan = Math.min(usableH * 0.62, 118);
          const synYs = [cy - synSpan * 0.5, cy, cy + synSpan * 0.5];

          const chamberW = compact ? 54 : 84;
          const chamberH = compact ? 64 : 78;

          // 1. Connection Lines across all 5 stages
          ctx.save();
          // Leg 0: 7 Raw Sources -> Methodology Lens
          srcYs.forEach((sy, idx) => {
            const cpX = lerp(srcX + 8, lensX - 15, 0.55);
            ctx.strokeStyle =
              sel <= 1 ? 'rgba(8, 39, 206, 0.32)' : 'rgba(8, 39, 206, 0.14)';
            ctx.lineWidth = 1.15;
            if (idx % 3 === 1) ctx.setLineDash([3, 3]);
            ctx.beginPath();
            ctx.moveTo(srcX + 8, sy);
            ctx.bezierCurveTo(cpX, sy, cpX, cy, lensX - 15, cy);
            ctx.stroke();
            ctx.setLineDash([]);
          });

          // Leg 1: Methodology Lens -> Analysis Processing Chamber
          ctx.strokeStyle =
            sel === 1 || sel === 2
              ? 'rgba(8, 39, 206, 0.45)'
              : 'rgba(8, 39, 206, 0.22)';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(lensX + 15, cy);
          ctx.lineTo(procX - chamberW * 0.5, cy);
          ctx.stroke();

          // Leg 2 & 3: Analysis Chamber -> 3 Citations -> Final Synthesis
          synYs.forEach((sy) => {
            const cp1 = lerp(procX + chamberW * 0.5, synX - 10, 0.5);
            ctx.strokeStyle =
              sel === 2 || sel === 3
                ? 'rgba(8, 39, 206, 0.38)'
                : 'rgba(8, 39, 206, 0.18)';
            ctx.lineWidth = 1.35;
            ctx.beginPath();
            ctx.moveTo(procX + chamberW * 0.5, cy);
            ctx.bezierCurveTo(cp1, cy, cp1, sy, synX - 10, sy);
            ctx.stroke();

            const cp2 = lerp(synX + 10, outX - 12, 0.5);
            ctx.strokeStyle =
              sel >= 3 ? 'rgba(8, 39, 206, 0.38)' : 'rgba(8, 39, 206, 0.18)';
            ctx.beginPath();
            ctx.moveTo(synX + 10, sy);
            ctx.bezierCurveTo(cp2, sy, cp2, cy, outX - 12, cy);
            ctx.stroke();
          });
          ctx.restore();

          // 2. Live Packets (Raw -> Filtered at Lens -> Refined through Chamber -> Cited -> Synthesized)
          for (let p = packets.length - 1; p >= 0; p--) {
            const pkt = packets[p];
            pkt.t += dt * pkt.speed;
            if (pkt.leg === 0) {
              if (pkt.t >= 1) {
                if (pkt.flagged) {
                  gateFlash = 1;
                  packets.splice(p, 1);
                  continue;
                }
                pkt.leg = 1;
                pkt.t = 0;
                pkt.speed = 0.85;
              } else {
                const sy = srcYs[pkt.lane % 7];
                const cpX = lerp(srcX + 8, lensX - 15, 0.55);
                const [px, py] = evalCubic(
                  srcX + 8,
                  sy,
                  cpX,
                  sy,
                  cpX,
                  cy,
                  lensX - 15,
                  cy,
                  pkt.t
                );
                ctx.beginPath();
                ctx.arc(px, py, 2.7, 0, Math.PI * 2);
                ctx.fillStyle = pkt.flagged ? '#FFFFFF' : '#0827CE';
                ctx.fill();
                if (pkt.flagged) {
                  ctx.strokeStyle = '#0827CE';
                  ctx.lineWidth = 1.2;
                  ctx.stroke();
                }
              }
            } else if (pkt.leg === 1) {
              if (pkt.t >= 1) {
                pkt.leg = 2;
                pkt.t = 0;
                pkt.lane = pkt.lane % 3;
                pkt.speed = 0.65;
                hubPulse = 1;
              } else {
                const px = lerp(lensX + 15, procX - chamberW * 0.5, pkt.t);
                ctx.fillStyle = '#0827CE';
                ctx.beginPath();
                ctx.arc(px, cy, 3, 0, Math.PI * 2);
                ctx.fill();
              }
            } else if (pkt.leg === 2) {
              if (pkt.t >= 1) {
                pkt.leg = 3;
                pkt.t = 0;
                pkt.speed = 0.72;
              } else {
                const sy = synYs[pkt.lane % 3];
                const cp1 = lerp(procX + chamberW * 0.5, synX - 10, 0.5);
                const [px, py] = evalCubic(
                  procX + chamberW * 0.5,
                  cy,
                  cp1,
                  cy,
                  cp1,
                  sy,
                  synX - 10,
                  sy,
                  pkt.t
                );
                ctx.fillStyle = '#0827CE';
                ctx.fillRect(px - 2.6, py - 2.6, 5.2, 5.2);
              }
            } else {
              if (pkt.t >= 1) packets.splice(p, 1);
              else {
                const sy = synYs[pkt.lane % 3];
                const cp2 = lerp(synX + 10, outX - 12, 0.5);
                const [px, py] = evalCubic(
                  synX + 10,
                  sy,
                  cp2,
                  sy,
                  cp2,
                  cy,
                  outX - 12,
                  cy,
                  pkt.t
                );
                ctx.fillStyle = '#0827CE';
                ctx.beginPath();
                ctx.arc(px, py, 3, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }

          // 3. Stage 0: 7 Raw Source Document Cards
          srcYs.forEach((sy, i) => {
            const drift = Math.sin(now * 0.002 + i * 1.1) * 2.2;
            ctx.fillStyle = '#FFFFFF';
            ctx.strokeStyle = '#0827CE';
            ctx.lineWidth = sel === 0 ? 1.8 : 1.3;
            ctx.beginPath();
            ctx.roundRect(srcX - 7 + drift, sy - 4.8, 14, 9.6, 2);
            ctx.fill();
            ctx.stroke();
          });

          // 4. Stage 1: Methodology Convex Lens
          ctx.save();
          ctx.translate(lensX, cy);
          if (gateFlash > 0.04) {
            ctx.strokeStyle = `rgba(8, 39, 206, ${gateFlash * 0.5})`;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.arc(0, 0, 22 + (1 - gateFlash) * 8, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.fillStyle = 'rgba(8, 39, 206, 0.06)';
          ctx.strokeStyle = '#0827CE';
          ctx.lineWidth = sel === 1 ? 2 : 1.6;
          ctx.beginPath();
          ctx.moveTo(0, -28);
          ctx.quadraticCurveTo(18, 0, 0, 28);
          ctx.quadraticCurveTo(-18, 0, 0, -28);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = 'rgba(8, 39, 206, 0.35)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, -22);
          ctx.lineTo(0, 22);
          ctx.stroke();
          ctx.restore();

          // 5. Stage 2: ANALYSIS REFINING & PROCESSING CHAMBER
          ctx.save();
          ctx.translate(procX, cy);

          // Chamber outer frame
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#0827CE';
          ctx.lineWidth = sel === 2 ? 2 : 1.6;
          ctx.beginPath();
          ctx.roundRect(-chamberW / 2, -chamberH / 2, chamberW, chamberH, 6);
          ctx.fill();
          ctx.stroke();

          // Inner subtle calibration grid
          ctx.strokeStyle = 'rgba(8, 39, 206, 0.1)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(-chamberW / 2 + 6, 0);
          ctx.lineTo(chamberW / 2 - 6, 0);
          ctx.moveTo(0, -chamberH / 2 + 6);
          ctx.lineTo(0, chamberH / 2 - 6);
          ctx.stroke();

          // Sweeping Refining Pass Scanline (left -> right across chamber)
          const scanT = (now * 0.00055) % 1;
          const scanX = lerp(-chamberW / 2 + 8, chamberW / 2 - 8, scanT);
          const scanGrad = ctx.createLinearGradient(scanX - 18, 0, scanX, 0);
          scanGrad.addColorStop(0, 'rgba(8, 39, 206, 0)');
          scanGrad.addColorStop(1, 'rgba(8, 39, 206, 0.14)');
          ctx.fillStyle = scanGrad;
          ctx.fillRect(
            Math.max(-chamberW / 2 + 2, scanX - 18),
            -chamberH / 2 + 2,
            Math.min(18, scanX - (-chamberW / 2 + 2)),
            chamberH - 4
          );
          ctx.strokeStyle = 'rgba(8, 39, 206, 0.65)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(scanX, -chamberH / 2 + 4);
          ctx.lineTo(scanX, chamberH / 2 - 4);
          ctx.stroke();

          // 5 Horizontal Refining Bars that dynamically sort, normalize & align as the scan passes!
          const barCount = 5;
          const barSpanH = chamberH - 22;
          for (let b = 0; b < barCount; b++) {
            const by = -barSpanH / 2 + (b / (barCount - 1)) * barSpanH;
            const rawW = (chamberW - 22) * (0.35 + 0.55 * (0.5 + 0.5 * Math.sin(now * 0.0028 + b * 1.4)));
            const refinedW = (chamberW - 22) * (0.52 + (b % 3) * 0.16);
            const curW = lerp(rawW, refinedW, easeInOutCubic(scanT));
            const startX = -chamberW / 2 + 11;

            // Unrefined faint baseline track
            ctx.strokeStyle = 'rgba(8, 39, 206, 0.16)';
            ctx.lineWidth = 2.5;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(startX, by);
            ctx.lineTo(chamberW / 2 - 11, by);
            ctx.stroke();

            // Active refined measurement bar
            ctx.strokeStyle = '#0827CE';
            ctx.lineWidth = 2.8;
            ctx.beginPath();
            ctx.moveTo(startX, by);
            ctx.lineTo(startX + curW, by);
            ctx.stroke();

            // Tiny calibration node at bar tip
            ctx.fillStyle = '#FFFFFF';
            ctx.strokeStyle = '#0827CE';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.arc(startX + curW, by, 2.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }

          // Subtle rotating precision indicator dot on top-right corner of chamber
          ctx.save();
          ctx.translate(chamberW / 2 - 8, -chamberH / 2 + 8);
          ctx.rotate(now * 0.002);
          ctx.strokeStyle = 'rgba(8, 39, 206, 0.55)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(0, 0, 3.5, 0, Math.PI * 1.4);
          ctx.stroke();
          ctx.restore();

          ctx.restore();

          // 6. Stage 3: 3 Verified Citation Nodes
          synYs.forEach((sy) => {
            ctx.fillStyle = '#FFFFFF';
            ctx.strokeStyle = '#0827CE';
            ctx.lineWidth = sel === 3 ? 2 : 1.6;
            ctx.beginPath();
            ctx.arc(synX, sy, 8.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#0827CE';
            ctx.beginPath();
            ctx.arc(synX, sy, 2.7, 0, Math.PI * 2);
            ctx.fill();
          });

          // 7. Stage 4: Final Synthesized Finding Node
          ctx.fillStyle = sel === 4 ? '#0827CE' : '#FFFFFF';
          ctx.strokeStyle = '#0827CE';
          ctx.lineWidth = 1.9;
          ctx.beginPath();
          ctx.roundRect(outX - 12, cy - 15, 24, 30, 4);
          ctx.fill();
          ctx.stroke();
          drawTick(outX, cy, sel === 4 ? '#FFFFFF' : '#0827CE', 1.15);
        }

        // ===================================================================
        // MODE 5: CROSS-SYSTEM OPERATIONS & INTEGRATION (Hub-and-Spoke Sync Ring!)
        // ===================================================================
        else {
          syncWaveAngle = (now * 0.00028) % (Math.PI * 2);
          if (syncPulseRadius === 0) {
            const autoWave = (now * 0.00022) % 1;
            syncPulseRadius = autoWave;
            activeToolTrigger = Math.floor(now * 0.00022) % 6;
          } else {
            syncPulseRadius += dt * 0.26;
            if (syncPulseRadius >= 1) syncPulseRadius = 0;
          }

          const hubX = w * 0.5;
          const hubY = cy;
          const orbitRx = Math.min(w * 0.34, 210);
          const orbitRy = Math.min(usableH * 0.39, 76);

          const tools = [
            'CRM',
            'AUTOMATION',
            'FINANCE',
            'APIS',
            'WORKSPACE',
            'REPORTING',
          ];

          const toolCoords = tools.map((_, i) => {
            const ang = -Math.PI * 0.5 + (i / tools.length) * Math.PI * 2;
            return {
              x: hubX + Math.cos(ang) * orbitRx,
              y: hubY + Math.sin(ang) * orbitRy,
              ang,
            };
          });

          // Outer subtle orbital ring connecting all 6 systems
          ctx.save();
          ctx.strokeStyle = 'rgba(8, 39, 206, 0.14)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.ellipse(hubX, hubY, orbitRx, orbitRy, 0, 0, Math.PI * 2);
          ctx.stroke();

          // Spokes from Hub to all 6 Tool Modules
          toolCoords.forEach((tc, i) => {
            const isTrigger = i === activeToolTrigger;
            ctx.strokeStyle = isTrigger
              ? 'rgba(8, 39, 206, 0.5)'
              : 'rgba(8, 39, 206, 0.2)';
            ctx.lineWidth = isTrigger ? 1.8 : 1.25;
            ctx.beginPath();
            ctx.moveTo(hubX, hubY);
            ctx.lineTo(tc.x, tc.y);
            ctx.stroke();
          });

          // Phase 1 (0..0.42): One input travels IN from activeToolTrigger -> Center Sync Ring
          // Phase 2 (0.42..1.0): Central Sync Ring fans synchronized updates OUT to all other 5 tools!
          if (syncPulseRadius < 0.42) {
            const inT = syncPulseRadius / 0.42;
            const src = toolCoords[activeToolTrigger];
            const px = lerp(src.x, hubX, easeInOutCubic(inT));
            const py = lerp(src.y, hubY, easeInOutCubic(inT));
            ctx.fillStyle = '#0827CE';
            ctx.beginPath();
            ctx.arc(px, py, 4.2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const outT = (syncPulseRadius - 0.42) / 0.58;
            const easedOut = easeInOutCubic(outT);

            // Expanding sync ripple from center hub
            ctx.strokeStyle = `rgba(8, 39, 206, ${(1 - outT) * 0.45})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(hubX, hubY, 22 + outT * 26, 0, Math.PI * 2);
            ctx.stroke();

            // Simultaneous pulses fanning out to all other 5 connected tools!
            toolCoords.forEach((tc, i) => {
              if (i === activeToolTrigger) return;
              const px = lerp(hubX, tc.x, easedOut);
              const py = lerp(hubY, tc.y, easedOut);
              ctx.fillStyle = '#0827CE';
              ctx.beginPath();
              ctx.arc(px, py, 3.4, 0, Math.PI * 2);
              ctx.fill();
            });
          }

          // Center Rotating Architectural Gear / Sync Ring
          ctx.save();
          ctx.translate(hubX, hubY);
          ctx.save();
          ctx.rotate(syncWaveAngle);
          ctx.strokeStyle = '#0827CE';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([6, 4]);
          ctx.beginPath();
          ctx.arc(0, 0, 23, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();

          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#0827CE';
          ctx.lineWidth = 1.9;
          ctx.beginPath();
          ctx.arc(0, 0, 15, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#0827CE';
          ctx.beginPath();
          ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Draw 6 Orbiting Software / System Pills
          toolCoords.forEach((tc, i) => {
            const isTrigger = i === activeToolTrigger && syncPulseRadius < 0.45;
            const isSynced = i !== activeToolTrigger && syncPulseRadius > 0.84;
            const pillW = compact ? 64 : 78;
            const pillH = 22;

            ctx.fillStyle = isTrigger || isSynced ? '#0827CE' : '#FFFFFF';
            ctx.strokeStyle = '#0827CE';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.roundRect(tc.x - pillW / 2, tc.y - pillH / 2, pillW, pillH, 11);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = isTrigger || isSynced ? '#FFFFFF' : '#0827CE';
            ctx.font = `500 ${compact ? 8.5 : 9.5}px "Inter", sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(tools[i], tc.x, tc.y + 0.5);
          });
          ctx.restore();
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

  const pickStage = (clientX: number, rect: DOMRect) => {
    const lx = clientX - rect.left;
    const xs = stageXsRef.current;
    if (!xs.length) return;
    let best = 0;
    let bestD = Infinity;
    xs.forEach((sx, idx) => {
      const d = Math.abs(lx - sx);
      if (d < bestD) {
        bestD = d;
        best = idx;
      }
    });
    hoveredStageRef.current = best;
    setActiveStage(best);
  };

  const activeCaption =
    VARIATION_STAGES[mode][activeStage] || VARIATION_STAGES[mode][2];

  return (
    <div
      className="border pt-4 pb-5 px-4 sm:px-6 flex flex-col gap-3 select-none"
      style={{
        borderColor: 'var(--majorelle-hairline)',
        backgroundColor: '#FFFFFF',
      }}
    >
      <div className="w-full h-[240px] sm:h-[268px]">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`Interactive workflow visualization for ${mode}`}
          onPointerMove={(e) =>
            pickStage(e.clientX, e.currentTarget.getBoundingClientRect())
          }
          onPointerLeave={() => {
            hoveredStageRef.current = null;
          }}
          onClick={(e) => {
            pickStage(e.clientX, e.currentTarget.getBoundingClientRect());
            actionPulseRef.current = 1;
          }}
          className="w-full h-full block cursor-pointer touch-pan-y"
        />
      </div>

      <div
        className="pt-3.5 border-t text-xs"
        style={{ borderColor: 'var(--majorelle-hairline)' }}
      >
        <p className="font-light leading-relaxed opacity-90">
          {activeCaption.description}
        </p>
      </div>
    </div>
  );
};
