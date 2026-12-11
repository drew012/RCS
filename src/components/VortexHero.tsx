import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Download,
  ExternalLink,
  FilePenLine,
  FileText,
  FolderOpen,
  Headphones,
  Layers,
  Lock,
  Plus,
  Scale,
  Search,
  Shield,
  Users,
  X,
} from 'lucide-react';
import { ASSETS } from '../data/ncrData';
import { exportAarToCsv } from '../services/supabaseService';
import type {
  AarSubmission,
  MemorandumCircular,
  SingleCarpetaSubmission,
  UserSession,
} from '../types/chaplaincy';

interface VortexHeroProps {
  session: UserSession | null;
  circulars: MemorandumCircular[];
  aarRecords: AarSubmission[];
  scRecords: SingleCarpetaSubmission[];
  onOpenAar: () => void;
  onOpenCompliance: () => void;
  onOpenAuth: () => void;
  onInspectCircular: (mc: MemorandumCircular) => void;
  onFocusCirculars: () => void;
}

type PopupKey = 'cmd' | 'rep' | 'mc' | 'rec' | null;

interface OrbitArc {
  angle: number;
  speed: number;
  length: number;
  radiusMult: number;
  width: number;
  color: string;
  headColor: string;
  phase: number;
}

export function VortexHero({
  session,
  circulars,
  aarRecords,
  scRecords,
  onOpenAar,
  onOpenCompliance,
  onOpenAuth,
  onInspectCircular,
  onFocusCirculars,
}: VortexHeroProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const emblemRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Start at Stage 3 (or smoothly allow scrolling/clicking between stages 0, 1, 2)
  // Default scroll starts at Stage 1 -> Stage 2 -> Stage 3, with instant click-to-jump on stage dots
  const [stage, setStage] = useState<0 | 1 | 2>(2);
  const [morphProgress, setMorphProgress] = useState<number>(1);
  const [activePopup, setActivePopup] = useState<PopupKey>(null);
  const [mcSearch, setMcSearch] = useState('');
  const [pstClock, setPstClock] = useState('');

  // Track whether user has scrolled yet; before scrolling, default stage can be jumped interactively
  const manualStageRef = useRef<number | null>(2);
  const targetProgressRef = useRef<number>(0.85);
  const currentProgressRef = useRef<number>(0.85);
  const stageBurstRef = useRef<number>(0.6);

  // Live Philippine Standard Time clock
  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Manila',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(new Date());
      setPstClock(`${formatted} PST`);
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Close pop-up with Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activePopup) {
        setActivePopup(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePopup]);

  // Jump to a specific choreography stage cleanly (updates scroll + state)
  const jumpToStage = (targetStage: 0 | 1 | 2) => {
    setActivePopup(null);
    manualStageRef.current = targetStage;
    const progressMap: Record<0 | 1 | 2, number> = { 0: 0, 1: 0.4, 2: 0.85 };
    const p = progressMap[targetStage];
    targetProgressRef.current = p;
    stageBurstRef.current = 1.0;
    setStage(targetStage);
    setMorphProgress(targetStage === 2 ? 1 : 0);

    const track = trackRef.current;
    if (track) {
      const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
      const targetY = track.offsetTop + maxScroll * p;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  // Scroll listener for 3-stage choreography
  useEffect(() => {
    const onScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const maxScroll = track.offsetHeight - window.innerHeight;
      if (maxScroll <= 0) return;

      // Once user scrolls meaningfully, scroll drives the stages smoothly
      const scrolledInTrack = -rect.top;
      if (scrolledInTrack > 12) {
        manualStageRef.current = null;
      }
      if (manualStageRef.current !== null) return;

      const p = Math.min(1, Math.max(0, scrolledInTrack / maxScroll));
      targetProgressRef.current = p;

      const nextStage: 0 | 1 | 2 = p < 0.2 ? 0 : p < 0.56 ? 1 : 2;
      setStage((prev) => {
        if (prev !== nextStage) {
          stageBurstRef.current = 1.0;
          setActivePopup(null);
        }
        return nextStage;
      });
      setMorphProgress(Math.min(1, Math.max(0, (p - 0.48) / 0.18)));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Vortex Canvas: Concentric perspective floor ripples + luminous comet orbits + header logo vortex return
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId = 0;
    let animTime = 0;

    const arcs: OrbitArc[] = [
      {
        angle: 0.2,
        speed: 0.022,
        length: 1.9,
        radiusMult: 1.12,
        width: 3.0,
        color: '#38bdf8',
        headColor: '#e0f2fe',
        phase: 0,
      },
      {
        angle: Math.PI + 0.2,
        speed: 0.022,
        length: 1.9,
        radiusMult: 1.12,
        width: 3.0,
        color: '#fbbf24',
        headColor: '#fef3c7',
        phase: Math.PI,
      },
      {
        angle: Math.PI * 0.65,
        speed: -0.016,
        length: 1.5,
        radiusMult: 1.32,
        width: 2.0,
        color: '#0ea5e9',
        headColor: '#bae6fd',
        phase: 1.5,
      },
      {
        angle: Math.PI * 1.65,
        speed: -0.016,
        length: 1.5,
        radiusMult: 1.32,
        width: 2.0,
        color: '#d97706',
        headColor: '#fde68a',
        phase: 3.2,
      },
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFloorRipples = (
      cx: number,
      floorY: number,
      baseRx: number,
      expansion: number
    ) => {
      const ringCount = 6;
      ctx.save();
      for (let i = 0; i < ringCount; i++) {
        const wave = prefersReducedMotion
          ? i / ringCount
          : (animTime * 0.18 + i / ringCount) % 1;
        const rx = baseRx * (0.72 + wave * 2.35 + expansion * 0.2);
        const ry = rx * 0.24;
        const alpha = (1 - wave) * 0.34;

        ctx.beginPath();
        ctx.ellipse(cx, floorY, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle =
          i % 2 === 0
            ? `rgba(56, 189, 248, ${alpha.toFixed(3)})`
            : `rgba(251, 191, 36, ${(alpha * 0.72).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.75, 1.55 - wave * 0.75);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawVortexOrbit = (
      cx: number,
      cy: number,
      baseRadius: number,
      intensity: number,
      alphaScale: number,
      wobbleAmp: number
    ) => {
      ctx.save();
      ctx.lineCap = 'round';
      const scaleFactor = Math.max(0.45, baseRadius / 108);

      for (const arc of arcs) {
        if (!prefersReducedMotion) {
          arc.angle += arc.speed * (0.8 + intensity * 0.55);
        }

        const segments = 26;
        const orbitR = baseRadius * arc.radiusMult;

        for (let i = 0; i < segments; i++) {
          const t1 = i / segments;
          const t2 = (i + 1) / segments;
          const a1 = arc.angle - arc.length * (1 - t1);
          const a2 = arc.angle - arc.length * (1 - t2);

          const w1 = Math.sin(a1 * 3 + animTime * 2.2 + arc.phase) * wobbleAmp;
          const w2 = Math.sin(a2 * 3 + animTime * 2.2 + arc.phase) * wobbleAmp;

          const x1 = cx + Math.cos(a1) * (orbitR + w1);
          const y1 = cy + Math.sin(a1) * (orbitR + w1) * 0.94;
          const x2 = cx + Math.cos(a2) * (orbitR + w2);
          const y2 = cy + Math.sin(a2) * (orbitR + w2) * 0.94;

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = arc.color;
          ctx.globalAlpha = Math.pow(t1, 1.7) * 0.85 * intensity * alphaScale;
          ctx.lineWidth = Math.max(0.75, arc.width * scaleFactor * t1);
          ctx.stroke();
        }

        const headWobble =
          Math.sin(arc.angle * 3 + animTime * 2.2 + arc.phase) * wobbleAmp;
        const hx = cx + Math.cos(arc.angle) * (orbitR + headWobble);
        const hy = cy + Math.sin(arc.angle) * (orbitR + headWobble) * 0.94;

        ctx.globalAlpha = 0.95 * intensity * alphaScale;
        ctx.fillStyle = arc.headColor;
        ctx.beginPath();
        ctx.arc(hx, hy, Math.max(1.8, arc.width * scaleFactor * 1.15), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const render = () => {
      rafId = window.requestAnimationFrame(render);
      animTime += 0.02;

      currentProgressRef.current +=
        (targetProgressRef.current - currentProgressRef.current) * 0.08;

      if (stageBurstRef.current > 0) {
        stageBurstRef.current = Math.max(0, stageBurstRef.current - 0.008);
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const track = trackRef.current;
      const emblem = emblemRef.current;
      const isHeroInView = track
        ? track.getBoundingClientRect().bottom > 80
        : true;

      if (isHeroInView && emblem) {
        const rect = emblem.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const baseRadius = rect.width * 0.5;

        // Subtle atmospheric halo behind the centerpiece seal
        const glow = ctx.createRadialGradient(
          cx,
          cy,
          baseRadius * 0.25,
          cx,
          cy,
          baseRadius * 2.2
        );
        glow.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
        glow.addColorStop(0.5, 'rgba(14, 165, 233, 0.06)');
        glow.addColorStop(1, 'rgba(5, 10, 24, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, baseRadius * 2.2, 0, Math.PI * 2);
        ctx.fill();

        const floorY = cy + rect.height * 0.45;
        drawFloorRipples(cx, floorY, baseRadius * 1.25, currentProgressRef.current);

        const intensity = Math.max(0.72, stageBurstRef.current);
        drawVortexOrbit(cx, cy, baseRadius, intensity, 0.95, 4.5);
      } else {
        // Vortex returns to orbit cleanly around the top-left header brand seal!
        const headerSeal = document.getElementById('header-brand-seal');
        if (headerSeal) {
          const hRect = headerSeal.getBoundingClientRect();
          if (hRect.width > 0) {
            const hcx = hRect.left + hRect.width / 2;
            const hcy = hRect.top + hRect.height / 2;
            const hRadius = hRect.width * 0.58;
            drawVortexOrbit(hcx, hcy, hRadius, 0.9, 0.92, 1.4);
          }
        }
      }
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const togglePopup = (key: PopupKey) => {
    setActivePopup((prev) => (prev === key ? null : key));
  };

  const filteredPopupCirculars = useMemo(() => {
    const q = mcSearch.trim().toLowerCase();
    return circulars
      .filter(
        (mc) =>
          !q ||
          (mc.doc_no || '').toLowerCase().includes(q) ||
          (mc.subject || '').toLowerCase().includes(q) ||
          String(mc.year || '').includes(q)
      )
      .slice(0, 8);
  }, [circulars, mcSearch]);

  const combinedPersonnelPreview = useMemo(() => {
    return [
      ...aarRecords.map((r) => ({
        id: r.id,
        date: r.activity_date,
        unit: r.jail_unit,
        detail: `${r.fullname_rank} · ${r.activity_type}`,
        fileUrl: r.file_url || '',
        kind: 'AAR' as const,
      })),
      ...scRecords.map((s) => ({
        id: s.id,
        date: s.date_submitted,
        unit: s.jail_unit,
        detail: `Single Carpeta · ${s.encoded_this_week}/${s.jail_population} Encoded`,
        fileUrl: '',
        kind: 'Carpeta' as const,
      })),
    ].slice(0, 8);
  }, [aarRecords, scRecords]);

  const stageCaption =
    stage === 2
      ? 'Regional Chaplaincy Section Seal Active — Click Submitted Reports, Memorandum Circular, or Personnel Records to view tables.'
      : stage === 1
        ? 'BJMP Command Seal Active — Launch weekly directives or click Chaplaincy Command Modules to inspect portals.'
        : 'Bureau of Jail Management and Penology • NCR — Scroll down or select a stage marker on the right to reveal portals.';

  return (
    <>
      {/* Fixed Full-Viewport Vortex Canvas (Centerpiece Hero + Top-Left Header Return) */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-50"
      />

      <section
        id="home"
        ref={trackRef}
        className="relative h-[260vh] bg-[radial-gradient(circle_at_50%_42%,#0D1F42_0%,#060E1F_56%,#030712_100%)] text-white"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-20 pb-0">
          {/* Top Centered Banner */}
          <div className="relative z-10 text-center px-5 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A162D]/85 border border-[#FBBF24]/35 text-[#FBBF24] text-[11px] font-semibold tracking-[0.12em] uppercase">
              <Shield className="w-3.5 h-3.5 shrink-0" />
              <span>Bureau of Jail Management and Penology · NCR</span>
            </div>

            <h1 className="mt-3 font-sans text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-[0.03em] text-white leading-tight">
              REGIONAL CHAPLAINCY SECTION
            </h1>

            <p className="mt-2 text-xs sm:text-sm text-[#CBD5E1] max-w-xl mx-auto leading-relaxed">
              {stageCaption}
            </p>
          </div>

          {/* Centerpiece Vortex Stage & Floating Clickable Cards */}
          <div className="relative flex-1 w-full max-w-[1320px] mx-auto px-4 sm:px-8 flex items-center justify-center">
            {/* Morphing Centerpiece Emblem */}
            <div
              ref={emblemRef}
              className="relative z-10 w-44 h-44 sm:w-56 sm:h-56 lg:w-64 lg:h-64 flex items-center justify-center pointer-events-none select-none"
            >
              <div className="relative w-[84%] h-[84%] rounded-full overflow-hidden border border-[#FBBF24]/45 bg-[#07142B] shadow-[0_0_48px_rgba(56,189,248,0.28),0_20px_36px_rgba(0,0,0,0.65)]">
                <img
                  src={ASSETS.sealBjmp}
                  alt="BJMP Official Command Seal"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out"
                  style={{
                    opacity: 1 - morphProgress,
                    transform: `scale(${1 - morphProgress * 0.14})`,
                  }}
                />
                <img
                  src={ASSETS.sealRcs}
                  alt="BJMP Regional Chaplaincy Section Seal"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out"
                  style={{
                    opacity: morphProgress,
                    transform: `scale(${0.86 + morphProgress * 0.14})`,
                  }}
                />
              </div>
            </div>

            {/* STAGE 1 QUICK LAUNCH ACTION */}
            {stage === 0 && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => jumpToStage(1)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0C1933]/90 border border-[#38BDF8]/45 text-xs font-semibold text-[#E0F2FE] hover:border-[#FBBF24] hover:text-white transition-colors cursor-pointer"
                >
                  <span>Reveal Command Options</span>
                  <ArrowDown className="w-3.5 h-3.5 text-[#38BDF8]" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToStage(2)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0C1933]/90 border border-[#FBBF24]/45 text-xs font-semibold text-[#FEF3C7] hover:border-[#FBBF24] hover:text-white transition-colors cursor-pointer"
                >
                  <span>RCS Seal &amp; Live Tables</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FBBF24]" />
                </button>
              </div>
            )}

            {/* STAGE 2 FLOATING CLICKABLE CARDS (Around BJMP Seal) */}
            <div
              className={`absolute inset-0 z-20 pointer-events-none transition-opacity duration-400 ${
                stage === 1 ? 'opacity-100' : 'opacity-0'
              }`}
              aria-hidden={stage !== 1}
            >
              {/* Top-Left: Submit Weekly AAR */}
              <button
                type="button"
                disabled={stage !== 1}
                onClick={onOpenAar}
                className={`absolute left-[4%] sm:left-[7%] lg:left-[10%] top-[14%] sm:top-[22%] w-[44%] sm:w-64 p-4 sm:p-5 rounded-2xl bg-[#0B172F]/82 border border-[#38BDF8]/30 backdrop-blur-md text-left shadow-[0_18px_40px_rgba(0,0,0,0.5)] hover:border-[#FBBF24] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer ${
                  stage === 1 ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
                  <FilePenLine className="w-3.5 h-3.5" />
                  <span>Weekly Directive</span>
                </span>
                <h2 className="mt-1.5 text-sm sm:text-base font-bold text-white">
                  Submit Weekly AAR
                </h2>
                <p className="mt-1 hidden sm:block text-xs text-[#CBD5E1] leading-relaxed">
                  Encode Values Focus conducted during Flag Ceremony or
                  Opportunity Time across 34 NCR units.
                </p>
              </button>

              {/* Top-Right: Open Compliance Kit */}
              <button
                type="button"
                disabled={stage !== 1}
                onClick={onOpenCompliance}
                className={`absolute right-[4%] sm:right-[7%] lg:right-[10%] top-[14%] sm:top-[22%] w-[44%] sm:w-64 p-4 sm:p-5 rounded-2xl bg-[#0B172F]/82 border border-[#38BDF8]/30 backdrop-blur-md text-left shadow-[0_18px_40px_rgba(0,0,0,0.5)] hover:border-[#FBBF24] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer ${
                  stage === 1 ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FBBF24]">
                  <FolderOpen className="w-3.5 h-3.5" />
                  <span>Compliance Hub</span>
                </span>
                <h2 className="mt-1.5 text-sm sm:text-base font-bold text-white">
                  Open Compliance Kit
                </h2>
                <p className="mt-1 hidden sm:block text-xs text-[#CBD5E1] leading-relaxed">
                  Submit Weekly Single Carpeta PDL compliance counts and
                  warden-signed certifications.
                </p>
              </button>

              {/* Bottom-Center: Chaplaincy Command Modules (Opens Clickable Pop-Up Box) */}
              <button
                type="button"
                disabled={stage !== 1}
                onClick={() => togglePopup('cmd')}
                className={`absolute left-1/2 -translate-x-1/2 bottom-[8%] sm:bottom-[10%] w-[86%] sm:w-72 p-4 sm:p-5 rounded-2xl bg-[#0B172F]/82 border backdrop-blur-md text-left shadow-[0_18px_40px_rgba(0,0,0,0.5)] hover:border-[#FBBF24] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer ${
                  activePopup === 'cmd'
                    ? 'border-[#FBBF24] ring-1 ring-[#FBBF24]/40'
                    : 'border-[#38BDF8]/30'
                } ${stage === 1 ? 'pointer-events-auto' : 'pointer-events-none'}`}
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Regional Operations</span>
                </span>
                <h2 className="mt-1.5 text-sm sm:text-base font-bold text-white">
                  Chaplaincy Command Modules
                </h2>
                <p className="mt-1 text-xs text-[#CBD5E1] leading-relaxed">
                  Click to open the command modules pop-up table right here.
                </p>
              </button>
            </div>

            {/* STAGE 3 FLOATING CLICKABLE CARDS (Around RCS Seal — Matches User Screenshot) */}
            <div
              className={`absolute inset-0 z-20 pointer-events-none transition-opacity duration-400 ${
                stage === 2 ? 'opacity-100' : 'opacity-0'
              }`}
              aria-hidden={stage !== 2}
            >
              {/* Top-Left: Submitted Reports */}
              <button
                type="button"
                disabled={stage !== 2}
                onClick={() => togglePopup('rep')}
                className={`absolute left-[4%] sm:left-[7%] lg:left-[10%] top-[10%] sm:top-[16%] w-[44%] sm:w-64 p-4 sm:p-5 rounded-2xl bg-[#0B172F]/82 border backdrop-blur-md text-left shadow-[0_18px_40px_rgba(0,0,0,0.5)] hover:border-[#FBBF24] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer ${
                  activePopup === 'rep'
                    ? 'border-[#FBBF24] ring-1 ring-[#FBBF24]/40'
                    : 'border-[#38BDF8]/30'
                } ${stage === 2 ? 'pointer-events-auto' : 'pointer-events-none'}`}
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Unit Submissions</span>
                </span>
                <h2 className="mt-1.5 text-sm sm:text-base font-bold text-white">
                  Submitted Reports
                </h2>
                <p className="mt-1 hidden sm:block text-xs text-[#CBD5E1] leading-relaxed">
                  Click to display live AAR report records right beside this
                  seal.
                </p>
              </button>

              {/* Top-Right: Memorandum Circular */}
              <button
                type="button"
                disabled={stage !== 2}
                onClick={() => togglePopup('mc')}
                className={`absolute right-[4%] sm:right-[7%] lg:right-[10%] top-[10%] sm:top-[16%] w-[44%] sm:w-64 p-4 sm:p-5 rounded-2xl bg-[#0B172F]/82 border backdrop-blur-md text-left shadow-[0_18px_40px_rgba(0,0,0,0.5)] hover:border-[#FBBF24] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer ${
                  activePopup === 'mc'
                    ? 'border-[#FBBF24] ring-1 ring-[#FBBF24]/40'
                    : 'border-[#38BDF8]/30'
                } ${stage === 2 ? 'pointer-events-auto' : 'pointer-events-none'}`}
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FBBF24]">
                  <Scale className="w-3.5 h-3.5" />
                  <span>2005 – 2026 Policy</span>
                </span>
                <h2 className="mt-1.5 text-sm sm:text-base font-bold text-white">
                  Memorandum Circular
                </h2>
                <p className="mt-1 hidden sm:block text-xs text-[#CBD5E1] leading-relaxed">
                  Click to display Memorandum Circular records right beside this
                  seal.
                </p>
              </button>

              {/* Bottom-Left: Personnel Records */}
              <button
                type="button"
                disabled={stage !== 2}
                onClick={() => togglePopup('rec')}
                className={`absolute left-[4%] sm:left-[7%] lg:left-[12%] bottom-[8%] sm:bottom-[10%] w-[44%] sm:w-64 p-4 sm:p-5 rounded-2xl bg-[#0B172F]/82 border backdrop-blur-md text-left shadow-[0_18px_40px_rgba(0,0,0,0.5)] hover:border-[#FBBF24] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer ${
                  activePopup === 'rec'
                    ? 'border-[#34D399] ring-1 ring-[#34D399]/40'
                    : 'border-[#38BDF8]/30'
                } ${stage === 2 ? 'pointer-events-auto' : 'pointer-events-none'}`}
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
                  <Users className="w-3.5 h-3.5" />
                  <span>Regional Registry</span>
                </span>
                <h2 className="mt-1.5 text-sm sm:text-base font-bold text-white">
                  Personnel Records
                </h2>
                <p className="mt-1 hidden sm:block text-xs text-[#CBD5E1] leading-relaxed">
                  Click to view personnel AAR &amp; Single Carpeta records right
                  here.
                </p>
              </button>

              {/* Bottom-Right: Contact */}
              <a
                href="#contact"
                className={`absolute right-[4%] sm:right-[7%] lg:right-[12%] bottom-[8%] sm:bottom-[10%] w-[44%] sm:w-64 p-4 sm:p-5 rounded-2xl bg-[#0B172F]/82 border border-[#38BDF8]/30 backdrop-blur-md text-left shadow-[0_18px_40px_rgba(0,0,0,0.5)] hover:border-[#FBBF24] hover:-translate-y-0.5 transition-all duration-200 ${
                  stage === 2 ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FBBF24]">
                  <Headphones className="w-3.5 h-3.5" />
                  <span>Regional Helpdesk</span>
                </span>
                <h2 className="mt-1.5 text-sm sm:text-base font-bold text-white">
                  Contact
                </h2>
                <p className="mt-1 hidden sm:block text-xs text-[#CBD5E1] leading-relaxed">
                  Coordinate directly with the BJMP NCR Regional Chaplaincy
                  Office.
                </p>
              </a>
            </div>

            {/* =====================================================
                CLICKABLE IN-PLACE FLOATING POP-UP TABLE OVERLAY
                ===================================================== */}
            {activePopup && (
              <div
                className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-[#030712]/55 backdrop-blur-xs"
                onClick={() => setActivePopup(null)}
              >
                <div
                  role="dialog"
                  aria-modal="true"
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-2xl rounded-2xl bg-[#081326]/95 border border-[#38BDF8]/45 shadow-[0_28px_64px_rgba(0,0,0,0.8),0_0_32px_rgba(56,189,248,0.18)] backdrop-blur-xl text-white overflow-hidden"
                >
                  {/* Pop-up Header */}
                  <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                      {activePopup === 'cmd' && (
                        <span className="text-[#FBBF24] inline-flex items-center gap-2">
                          <Layers className="w-4 h-4" />
                          Command Modules Registry
                        </span>
                      )}
                      {activePopup === 'rep' && (
                        <span className="text-[#38BDF8] inline-flex items-center gap-2">
                          <FileText className="w-4 h-4" />
                          Recent Submitted Reports
                        </span>
                      )}
                      {activePopup === 'mc' && (
                        <span className="text-[#FBBF24] inline-flex items-center gap-2">
                          <Scale className="w-4 h-4" />
                          Memorandum Circulars Registry
                        </span>
                      )}
                      {activePopup === 'rec' && (
                        <span className="text-[#34D399] inline-flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          Personnel Records (
                          {session
                            ? session.role === 'admin'
                              ? `${session.username} · All Units`
                              : session.username
                            : 'Guest'}
                          )
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActivePopup(null)}
                      aria-label="Close pop-up table"
                      className="w-8 h-8 rounded-full bg-white/10 border border-white/15 inline-flex items-center justify-center text-[#E2E8F0] hover:bg-red-500 hover:border-red-500 hover:text-white transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Pop-up Body: Command Modules */}
                  {activePopup === 'cmd' && (
                    <div className="p-5">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs sm:text-sm">
                          <thead>
                            <tr className="border-b border-white/15 text-[11px] uppercase tracking-wider text-[#94A3B8]">
                              <th className="py-2.5 pr-3">Module</th>
                              <th className="py-2.5 px-3">Directive</th>
                              <th className="py-2.5 pl-3 text-right">Portal</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/10">
                            <tr className="hover:bg-[#38BDF8]/10 transition-colors">
                              <td className="py-3 pr-3 font-semibold text-white">
                                After Activity Report
                              </td>
                              <td className="py-3 px-3 text-[#CBD5E1]">
                                Weekly Values Focus (34 NCR Units)
                              </td>
                              <td className="py-3 pl-3 text-right">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setActivePopup(null);
                                    onOpenAar();
                                  }}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                                >
                                  <span>Open</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                            <tr className="hover:bg-[#38BDF8]/10 transition-colors">
                              <td className="py-3 pr-3 font-semibold text-white">
                                RCS Compliance Kit
                              </td>
                              <td className="py-3 px-3 text-[#CBD5E1]">
                                Single Carpeta &amp; Signed Uploads
                              </td>
                              <td className="py-3 pl-3 text-right">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setActivePopup(null);
                                    onOpenCompliance();
                                  }}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                                >
                                  <span>Open</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                            <tr className="hover:bg-[#38BDF8]/10 transition-colors">
                              <td className="py-3 pr-3 font-semibold text-white">
                                Memorandum Circulars
                              </td>
                              <td className="py-3 px-3 text-[#CBD5E1]">
                                2005 – 2026 Policy Repository
                              </td>
                              <td className="py-3 pl-3 text-right">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setActivePopup(null);
                                    onFocusCirculars();
                                  }}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                                >
                                  <span>Browse</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Pop-up Body: Submitted Reports */}
                  {activePopup === 'rep' && (
                    <div className="p-5">
                      <div className="max-h-64 overflow-y-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="border-b border-white/15 text-[11px] uppercase tracking-wider text-[#94A3B8]">
                              <th className="py-2 pr-3">Date</th>
                              <th className="py-2 px-3">Jail Unit</th>
                              <th className="py-2 px-3">Values Focus</th>
                              <th className="py-2 pl-3 text-right">File</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/10">
                            {aarRecords.slice(0, 6).map((r) => (
                              <tr
                                key={r.id}
                                className="hover:bg-[#38BDF8]/10 transition-colors"
                              >
                                <td className="py-2.5 pr-3 font-mono text-[#CBD5E1] whitespace-nowrap tabular-nums">
                                  {r.activity_date}
                                </td>
                                <td className="py-2.5 px-3 font-semibold text-white">
                                  {r.jail_unit}
                                </td>
                                <td className="py-2.5 px-3 text-[#CBD5E1]">
                                  {r.activity_type}
                                </td>
                                <td className="py-2.5 pl-3 text-right whitespace-nowrap">
                                  {r.file_url ? (
                                    <a
                                      href={r.file_url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold"
                                    >
                                      View
                                    </a>
                                  ) : (
                                    <span className="text-[#94A3B8]">Filed</span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setActivePopup(null);
                            onOpenAar();
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Submit AAR</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setActivePopup(null);
                            onOpenCompliance();
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Open Compliance Kit</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Pop-up Body: Memorandum Circular */}
                  {activePopup === 'mc' && (
                    <div className="p-5">
                      <div className="relative mb-3.5">
                        <Search className="w-3.5 h-3.5 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={mcSearch}
                          onChange={(e) => setMcSearch(e.target.value)}
                          placeholder="Filter circular no., subject, or year..."
                          aria-label="Filter Memorandum Circulars"
                          className="w-full pl-9 pr-4 py-2 rounded-full bg-[#0F1B33] border border-[#FBBF24]/40 text-xs text-white placeholder:text-[#94A3B8] focus:border-[#FBBF24] focus:outline-none"
                        />
                      </div>

                      <div className="max-h-60 overflow-y-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="border-b border-white/15 text-[11px] uppercase tracking-wider text-[#94A3B8]">
                              <th className="py-2 pr-3">Doc No.</th>
                              <th className="py-2 px-2">Year</th>
                              <th className="py-2 px-3">Subject</th>
                              <th className="py-2 pl-3 text-right">Policy</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/10">
                            {filteredPopupCirculars.length === 0 ? (
                              <tr>
                                <td
                                  colSpan={4}
                                  className="py-6 text-center text-[#94A3B8]"
                                >
                                  No matching Memorandum Circulars found.
                                </td>
                              </tr>
                            ) : (
                              filteredPopupCirculars.map((mc) => (
                                <tr
                                  key={mc.id}
                                  className="hover:bg-[#38BDF8]/10 transition-colors"
                                >
                                  <td className="py-2.5 pr-3 font-mono font-semibold text-[#FBBF24] whitespace-nowrap tabular-nums">
                                    {mc.doc_no}
                                  </td>
                                  <td className="py-2.5 px-2 font-mono text-[#CBD5E1] tabular-nums">
                                    {mc.year}
                                  </td>
                                  <td className="py-2.5 px-3 text-[#E2E8F0]">
                                    {mc.subject}
                                  </td>
                                  <td className="py-2.5 pl-3 text-right whitespace-nowrap">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setActivePopup(null);
                                        onInspectCircular(mc);
                                      }}
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold cursor-pointer"
                                    >
                                      Inspect
                                    </button>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>

                      <div className="mt-4 pt-3.5 border-t border-white/10 flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            setActivePopup(null);
                            onFocusCirculars();
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold cursor-pointer"
                        >
                          <span>Full Circular Archive</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Pop-up Body: Personnel Records */}
                  {activePopup === 'rec' && (
                    <div className="p-5">
                      {!session ? (
                        <div className="py-6 text-center space-y-4">
                          <p className="text-sm text-[#CBD5E1]">
                            Sign in with your officer or regional admin account
                            to inspect Personnel AAR &amp; Single Carpeta
                            records.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setActivePopup(null);
                              onOpenAuth();
                            }}
                            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold cursor-pointer"
                          >
                            <Lock className="w-3.5 h-3.5" />
                            <span>Sign In to View Records</span>
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="max-h-60 overflow-y-auto">
                            <table className="w-full text-left border-collapse text-xs">
                              <thead>
                                <tr className="border-b border-white/15 text-[11px] uppercase tracking-wider text-[#94A3B8]">
                                  <th className="py-2 pr-3">Date</th>
                                  <th className="py-2 px-3">Jail Unit</th>
                                  <th className="py-2 px-3">
                                    Personnel / Category
                                  </th>
                                  <th className="py-2 pl-3 text-right">Status</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-white/10">
                                {combinedPersonnelPreview.map((item) => (
                                  <tr
                                    key={item.id}
                                    className="hover:bg-[#38BDF8]/10 transition-colors"
                                  >
                                    <td className="py-2.5 pr-3 font-mono text-[#CBD5E1] whitespace-nowrap tabular-nums">
                                      {item.date}
                                    </td>
                                    <td className="py-2.5 px-3 font-semibold text-white">
                                      {item.unit}
                                    </td>
                                    <td className="py-2.5 px-3 text-[#CBD5E1]">
                                      {item.detail}
                                    </td>
                                    <td className="py-2.5 pl-3 text-right whitespace-nowrap">
                                      {item.fileUrl ? (
                                        <a
                                          href={item.fileUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0284C7] text-white font-semibold"
                                        >
                                          View
                                        </a>
                                      ) : (
                                        <span className="text-[#34D399] font-semibold">
                                          Recorded
                                        </span>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => exportAarToCsv(aarRecords)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold cursor-pointer"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Export CSV</span>
                            </button>
                            <a
                              href="#personnel-records"
                              onClick={() => setActivePopup(null)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold"
                            >
                              <span>Full Table ↓</span>
                            </a>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Right-Side Clickable Stage Progress Rail (Matches Screenshot) */}
            <div
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-3"
              role="tablist"
              aria-label="Hero Choreography Stages"
            >
              {(
                [
                  { idx: 0 as const, label: 'Stage 1: BJMP Official Seal' },
                  { idx: 1 as const, label: 'Stage 2: Command Modules' },
                  { idx: 2 as const, label: 'Stage 3: RCS Seal & Live Tables' },
                ] as const
              ).map((item) => {
                const isActive = stage === item.idx;
                return (
                  <button
                    key={item.idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={item.label}
                    title={item.label}
                    onClick={() => jumpToStage(item.idx)}
                    className={`w-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'h-7 bg-[#38BDF8] shadow-[0_0_14px_#38BDF8]'
                        : 'h-2.5 bg-white/30 border border-[#38BDF8]/40 hover:bg-white/60'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Bottom Bar Inside Sticky Vortex Viewport (Matches Screenshot) */}
          <div className="relative z-20 w-full px-5 sm:px-8 py-3 bg-[#050B18]/85 border-t border-[#38BDF8]/20 backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-[#E2E8F0] tabular-nums">
              {pstClock || 'Loading PST...'}
            </span>

            <button
              type="button"
              onClick={() =>
                jumpToStage(stage === 2 ? 0 : ((stage + 1) as 1 | 2))
              }
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#0284C7] hover:bg-[#E0F2FE] text-xs font-bold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              {stage === 2 ? (
                <>
                  <ArrowUp className="w-3.5 h-3.5" />
                  <span>RCS Seal Active · Return to BJMP Seal</span>
                </>
              ) : stage === 1 ? (
                <>
                  <ArrowDown className="w-3.5 h-3.5" />
                  <span>Morph to RCS Seal &amp; Live Tables</span>
                </>
              ) : (
                <>
                  <ArrowDown className="w-3.5 h-3.5" />
                  <span>Reveal Command Options</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
