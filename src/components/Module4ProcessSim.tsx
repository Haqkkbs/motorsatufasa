import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  RotateCcw,
  CheckCircle2,
  Image as ImageIcon,
  Box,
  Layers,
} from 'lucide-react';
import { PROCESS_SCENARIOS } from '../data/motorData';
import { PdfFigure } from './PdfFigure';
import { SlideModal } from './SlideModal';
import { ProcessCircuit3D } from './CircuitLab3D';

interface AnimFrame {
  rotorAngle: number;
  flowOffset: number;
  beadT: number; // 0..1 continuous loop for bright traveling current beads
  wavePhase: number;
  switchOpen: number; // 0 = closed, 1 = open
  sparkAlpha: number;
  liveSpeed: number;
  acHalfFlip: boolean;
}

const ROTOR_BAR_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

/** Interpolates an exact (x, y) point along a multi-segment polyline for t in [0, 1]. */
function pointAlongPolyline(
  pts: [number, number][],
  rawT: number
): [number, number] {
  const t = ((rawT % 1) + 1) % 1;
  let totalLen = 0;
  const segLens: number[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const dx = pts[i + 1][0] - pts[i][0];
    const dy = pts[i + 1][1] - pts[i][1];
    const len = Math.hypot(dx, dy);
    segLens.push(len);
    totalLen += len;
  }
  if (totalLen === 0) return pts[0];

  let target = t * totalLen;
  for (let i = 0; i < segLens.length; i++) {
    if (target <= segLens[i] || i === segLens.length - 1) {
      const ratio = segLens[i] === 0 ? 0 : target / segLens[i];
      return [
        pts[i][0] + (pts[i + 1][0] - pts[i][0]) * ratio,
        pts[i][1] + (pts[i + 1][1] - pts[i][1]) * ratio,
      ];
    }
    target -= segLens[i];
  }
  return pts[pts.length - 1];
}

const MAIN_LOOP_PATH: [number, number][] = [
  [40, 112],
  [40, 42],
  [496, 42],
  [496, 222],
  [40, 222],
  [40, 152],
];

const C1_BRANCH_PATH: [number, number][] = [
  [158, 42],
  [158, 128],
  [112, 128],
  [112, 222],
];

const C2_BRANCH_PATH: [number, number][] = [
  [158, 42],
  [158, 128],
  [212, 128],
  [212, 222],
];

const SHADED_CORE_TOP_PATH: [number, number][] = [
  [132, 130],
  [132, 65],
  [355, 65],
];

const SHADED_CORE_BOT_PATH: [number, number][] = [
  [355, 195],
  [132, 195],
  [132, 130],
];

export const Module4ProcessSim: React.FC = () => {
  const [scenarioId, setScenarioId] = useState<string>(PROCESS_SCENARIOS[0].id);
  const [stepIdx, setStepIdx] = useState<number>(0);
  // Auto-play active immediately so the user sees live step-by-step animation right away
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [refImageOpen, setRefImageOpen] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');

  const scenario =
    PROCESS_SCENARIOS.find((s) => s.id === scenarioId) || PROCESS_SCENARIOS[0];
  const currentStep = scenario.steps[stepIdx] || scenario.steps[0];
  const totalSteps = scenario.steps.length;

  const [anim, setAnim] = useState<AnimFrame>({
    rotorAngle: 0,
    flowOffset: 0,
    beadT: 0,
    wavePhase: 0,
    switchOpen: 0,
    sparkAlpha: 0,
    liveSpeed: currentStep.speedPct,
    acHalfFlip: false,
  });

  const targetSpeedRef = useRef<number>(currentStep.speedPct);
  const targetSwitchOpenRef = useRef<number>(currentStep.switchClosed === false ? 1 : 0);
  const prevSwitchClosedRef = useRef<boolean | null>(currentStep.switchClosed);
  const sparkTimerRef = useRef<number>(0);
  const stepIdxRef = useRef<number>(stepIdx);
  const scenarioIdRef = useRef<string>(scenarioId);

  useEffect(() => {
    targetSpeedRef.current = currentStep.speedPct;
    const nextOpen = currentStep.switchClosed === false ? 1 : 0;
    if (prevSwitchClosedRef.current === true && currentStep.switchClosed === false) {
      sparkTimerRef.current = 0.75;
    }
    prevSwitchClosedRef.current = currentStep.switchClosed;
    targetSwitchOpenRef.current = nextOpen;
    stepIdxRef.current = stepIdx;
    scenarioIdRef.current = scenarioId;
  }, [currentStep.speedPct, currentStep.switchClosed, stepIdx, scenarioId]);

  // Always-on 60fps interactive motor physics animation loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let rotorAngle = 0;
    let flowOffset = 0;
    let beadT = 0;
    let wavePhase = 0;
    let liveSpeed = targetSpeedRef.current;
    let switchOpen = targetSwitchOpenRef.current;
    let step3Elapsed = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Smooth rotor inertia toward target speed
      liveSpeed += (targetSpeedRef.current - liveSpeed) * Math.min(1, dt * 4.2);
      if (Math.abs(targetSpeedRef.current - liveSpeed) < 0.2) {
        liveSpeed = targetSpeedRef.current;
      }

      // Spin rotor (max ~390 deg/sec at 100%)
      rotorAngle = (rotorAngle + liveSpeed * 3.9 * dt) % 360;

      // Advance electrical current flow & traveling beads
      flowOffset = (flowOffset + 54 * dt) % 36;
      beadT = (beadT + 0.42 * dt) % 1;
      wavePhase = (wavePhase + 3.8 * dt) % (Math.PI * 2);

      // Smooth centrifugal switch arm rotation
      switchOpen += (targetSwitchOpenRef.current - switchOpen) * Math.min(1, dt * 8.5);

      if (sparkTimerRef.current > 0) {
        sparkTimerRef.current = Math.max(0, sparkTimerRef.current - dt);
      }

      if (scenarioIdRef.current === 'repulsion-cycle' && stepIdxRef.current === 2) {
        step3Elapsed += dt;
      } else {
        step3Elapsed = 0;
      }
      const acHalfFlip =
        scenarioIdRef.current === 'repulsion-cycle' && stepIdxRef.current === 2
          ? Math.floor(step3Elapsed / 2.0) % 2 === 0
          : false;

      setAnim({
        rotorAngle,
        flowOffset,
        beadT,
        wavePhase,
        switchOpen,
        sparkAlpha: Math.min(1, sparkTimerRef.current / 0.55),
        liveSpeed,
        acHalfFlip,
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [scenarioId]);

  // Continuous looping auto-play through steps (loops cleanly back to step 1)
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev >= totalSteps - 1 ? 0 : prev + 1));
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isPlaying, totalSteps]);

  const handleSelectScenario = (id: string) => {
    setScenarioId(id);
    setStepIdx(0);
    setIsPlaying(true);
  };

  const handleReset = () => {
    setStepIdx(0);
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const pulse01 = (Math.sin(anim.wavePhase * 1.7) + 1) / 2;
  const acSineVal = Math.sin(anim.wavePhase * 1.5);
  const sweepProgress = (anim.wavePhase / (Math.PI * 2)) % 1;

  const buildAcWavePath = (cx: number, cy: number, energized: boolean) => {
    const amp = energized ? 7.5 : 5;
    const shift = anim.wavePhase * (energized ? 2.2 : 1.3);
    const pts: string[] = [];
    for (let i = -10; i <= 10; i += 2) {
      const x = cx + i;
      const y = cy - Math.sin((i / 10) * Math.PI + shift) * amp;
      pts.push(`${i === -10 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const flyweightOffset = Math.max(0, Math.min(1, (anim.liveSpeed - 20) / 60)) * 9.5;
  const switchTremble =
    scenario.id === 'cap-start-run' && stepIdx === 2
      ? Math.sin(anim.wavePhase * 10) * 4
      : 0;
  const switchBladeDeg = -(anim.switchOpen * 40) + switchTremble;

  return (
    <div className="flex flex-col gap-3">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
              Modul 04
            </span>
            <span aria-hidden="true">·</span>
            <span>Objektif 1.2 &amp; 1.3 · Simulasi Beranimasi</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Simulasi Proses Permulaan &amp; Kendalian Motor
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-0.5"
            role="group"
            aria-label="Pilih paparan 2D atau 3D"
          >
            <button
              type="button"
              onClick={() => setViewMode('2d')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                viewMode === '2d'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Rajah 2D</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                viewMode === '3d'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>Model 3D</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setRefImageOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/40 text-xs sm:text-sm font-semibold text-indigo-700 dark:text-indigo-300 hover:border-indigo-400 interactive-transition cursor-pointer whitespace-nowrap"
          >
            <ImageIcon className="w-4 h-4" />
            <span>Rajah Asal PDF (Popup)</span>
          </button>
        </div>
      </div>

      {/* Scenario Selector Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        {PROCESS_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => handleSelectScenario(sc.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
              sc.id === scenarioId
                ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {sc.title}
          </button>
        ))}
      </div>

      {/* Main Split Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Live Animated SVG Stage + Top Playback Controls */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-col gap-3">
          {/* Top Bar: Motor Title + Playback Controls Immediately Visible */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                {scenario.motorType}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {scenario.pdfRef} · Langkah {currentStep.stepNumber} / {totalSteps}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleTogglePlay}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-white text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                  isPlaying
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : 'bg-indigo-600 hover:bg-indigo-700'
                }`}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isPlaying ? 'Jeda' : 'Main Auto'}
              </button>
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((p) => Math.max(0, p - 1));
                }}
                aria-label="Langkah sebelum"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:border-indigo-400 cursor-pointer whitespace-nowrap"
              >
                <SkipBack className="w-3.5 h-3.5" />
                Sebelum
              </button>
              <button
                type="button"
                disabled={stepIdx === totalSteps - 1}
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((p) => Math.min(totalSteps - 1, p + 1));
                }}
                aria-label="Langkah seterusnya"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:border-indigo-400 cursor-pointer whitespace-nowrap"
              >
                Seterusnya
                <SkipForward className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Ulang simulasi"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-indigo-400 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Animated 2D SVG or Interactive 3D Stage */}
          {viewMode === '3d' ? (
            <ProcessCircuit3D
              scenarioId={scenario.id}
              stepIdx={stepIdx}
              speedPct={currentStep.speedPct}
              switchClosed={currentStep.switchClosed}
              onFallback2D={() => setViewMode('2d')}
            />
          ) : (
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2 sm:p-3 flex-1 flex items-center justify-center">
            {/* ============================================================== */}
            {/* SCENARIO 1: CAPACITOR START - CAPACITOR RUN (SUIS EMPAR)      */}
            {/* ============================================================== */}
            {scenario.id === 'cap-start-run' && (
              <svg
                viewBox="0 0 540 265"
                className="w-full h-auto max-h-[340px] text-slate-900 dark:text-slate-100 select-none"
                role="img"
                aria-label="Animasi kitaran motor mula pemuat larian pemuat dan suis empar"
              >
                <defs>
                  <marker
                    id="arrow-teal"
                    viewBox="0 0 10 10"
                    refX="6"
                    refY="5"
                    markerWidth="5.5"
                    markerHeight="5.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#0D9488" />
                  </marker>
                </defs>

                {/* AC Power Supply (Left) - Always Animated */}
                <g>
                  <circle
                    cx="40"
                    cy="132"
                    r={22 + pulse01 * 5}
                    className={
                      stepIdx >= 1
                        ? 'fill-indigo-500/20 dark:fill-indigo-400/25'
                        : 'fill-indigo-500/12 dark:fill-indigo-400/15'
                    }
                  />
                  <circle
                    cx="40"
                    cy="132"
                    r="20"
                    className={`fill-white dark:fill-slate-900 ${
                      stepIdx >= 1
                        ? 'stroke-indigo-600 dark:stroke-indigo-400'
                        : 'stroke-indigo-400 dark:stroke-indigo-500'
                    }`}
                    strokeWidth="2.5"
                  />
                  <path
                    d={buildAcWavePath(40, 132, stepIdx >= 1)}
                    fill="none"
                    className="stroke-indigo-600 dark:stroke-indigo-400"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <text
                    x="40"
                    y="167"
                    textAnchor="middle"
                    className="fill-slate-700 dark:fill-slate-300 font-mono text-[10.5px] font-bold"
                  >
                    240V AC
                  </text>
                  <text
                    x="40"
                    y="180"
                    textAnchor="middle"
                    className={`font-mono text-[9.5px] font-bold ${
                      stepIdx >= 1
                        ? 'fill-emerald-600 dark:fill-emerald-400'
                        : 'fill-amber-600 dark:fill-amber-400'
                    }`}
                  >
                    {stepIdx >= 1 ? '50Hz · HIDUP' : 'SEDIA (OFF)'}
                  </text>
                </g>

                {/* Main Rail Base Lines */}
                <polyline
                  points="40,112 40,42 222,42"
                  fill="none"
                  className={
                    stepIdx >= 1
                      ? 'stroke-indigo-500/45 dark:stroke-indigo-400/40'
                      : 'stroke-slate-300 dark:stroke-slate-700'
                  }
                  strokeWidth="3.5"
                />
                <polyline
                  points="318,42 496,42 496,222 40,222 40,152"
                  fill="none"
                  className={
                    stepIdx >= 1
                      ? 'stroke-indigo-500/45 dark:stroke-indigo-400/40'
                      : 'stroke-slate-300 dark:stroke-slate-700'
                  }
                  strokeWidth="3.5"
                />

                {/* Step 1 Standby Animated Pulse up to Switch */}
                {stepIdx === 0 && (
                  <g>
                    <line
                      x1="40"
                      y1="112"
                      x2="40"
                      y2="54"
                      stroke="#6366F1"
                      strokeWidth="3"
                      strokeDasharray="6 6"
                      strokeDashoffset={-anim.flowOffset}
                    />
                    <text
                      x="85"
                      y="33"
                      className="fill-indigo-600 dark:fill-indigo-400 font-mono text-[9.5px] font-bold"
                      opacity={0.55 + pulse01 * 0.45}
                    >
                      Sedia masuk →
                    </text>
                  </g>
                )}

                {/* Animated Flowing Current Overlay + Bright Moving Beads (Main Loop) */}
                {stepIdx >= 1 && (
                  <g>
                    <polyline
                      points="40,112 40,42 222,42"
                      fill="none"
                      stroke="#4F46E5"
                      strokeWidth="3.2"
                      strokeDasharray="9 9"
                      strokeDashoffset={-anim.flowOffset}
                      strokeLinecap="round"
                    />
                    <polyline
                      points="318,42 496,42 496,222 40,222 40,152"
                      fill="none"
                      stroke="#4F46E5"
                      strokeWidth="3"
                      strokeDasharray="9 9"
                      strokeDashoffset={-anim.flowOffset}
                      strokeLinecap="round"
                    />
                    {[0, 0.25, 0.5, 0.75].map((offset) => {
                      const [bx, by] = pointAlongPolyline(MAIN_LOOP_PATH, anim.beadT + offset);
                      return (
                        <circle
                          key={offset}
                          cx={bx.toFixed(1)}
                          cy={by.toFixed(1)}
                          r="4.8"
                          fill="#4F46E5"
                          stroke="#FFFFFF"
                          strokeWidth="1.6"
                        />
                      );
                    })}
                  </g>
                )}

                {/* Main Winding Coils + Magnetic Field Aura */}
                {stepIdx >= 1 && (
                  <ellipse
                    cx="270"
                    cy="40"
                    rx={52 + pulse01 * 6}
                    ry={15 + pulse01 * 5}
                    className="fill-indigo-500/15 dark:fill-indigo-400/20 stroke-indigo-500/50"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                )}
                <path
                  d="M 222 42 C 228 24, 240 24, 246 42 C 252 24, 264 24, 270 42 C 276 24, 288 24, 294 42 C 300 24, 312 24, 318 42"
                  fill="none"
                  className={
                    stepIdx >= 1
                      ? 'stroke-indigo-600 dark:stroke-indigo-400'
                      : 'stroke-slate-400 dark:stroke-slate-600'
                  }
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <text
                  x="270"
                  y="18"
                  textAnchor="middle"
                  className="fill-indigo-700 dark:fill-indigo-300 text-[11.5px] font-bold"
                >
                  Belitan Utama ({stepIdx >= 1 ? 'ARUS AKTIF' : 'BELUM HIDUP'})
                </text>

                {/* Start Winding Stem & Coils (Amber) */}
                <line
                  x1="158"
                  y1="42"
                  x2="158"
                  y2="62"
                  className={
                    stepIdx >= 1
                      ? 'stroke-amber-500/50'
                      : 'stroke-slate-300 dark:stroke-slate-700'
                  }
                  strokeWidth="3"
                />
                {stepIdx >= 1 && (
                  <ellipse
                    cx="164"
                    cy="88"
                    rx={16 + pulse01 * 4}
                    ry={28 + pulse01 * 4}
                    className="fill-amber-500/18 dark:fill-amber-400/20"
                  />
                )}
                <path
                  d="M 158 62 C 175 66, 175 76, 158 80 C 175 84, 175 94, 158 98 C 175 102, 175 112, 158 116"
                  fill="none"
                  className={
                    stepIdx >= 1
                      ? 'stroke-amber-600 dark:stroke-amber-400'
                      : 'stroke-slate-400 dark:stroke-slate-600'
                  }
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <text x="108" y="85" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10.5px] font-bold">
                  Belitan
                </text>
                <text x="108" y="98" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10.5px] font-bold">
                  Pemula
                </text>

                {/* Split Junction */}
                <line x1="158" y1="116" x2="158" y2="128" stroke="currentColor" strokeWidth="2.2" />
                <line x1="112" y1="128" x2="212" y2="128" stroke="currentColor" strokeWidth="2.2" />

                {/* ---- LEFT LEG: C1 START CAPACITOR + CENTRIFUGAL SWITCH ---- */}
                {(() => {
                  const c1Flowing = stepIdx >= 1 && currentStep.switchClosed === true;
                  return (
                    <g>
                      <line
                        x1="112"
                        y1="128"
                        x2="112"
                        y2="145"
                        className={c1Flowing ? 'stroke-emerald-500' : 'stroke-slate-400 dark:stroke-slate-600'}
                        strokeWidth="2.6"
                      />
                      <line
                        x1="112"
                        y1="153"
                        x2="112"
                        y2="173"
                        className={c1Flowing ? 'stroke-emerald-600 dark:stroke-emerald-400' : 'stroke-slate-400 dark:stroke-slate-600'}
                        strokeWidth="2.6"
                      />

                      {/* Capacitor C1 Plates + Electric Charge Glow */}
                      {c1Flowing && (
                        <rect
                          x="95"
                          y="142"
                          width="34"
                          height="15"
                          rx="3"
                          fill="#10B981"
                          fillOpacity={0.28 + pulse01 * 0.35}
                        />
                      )}
                      <line
                        x1="97"
                        y1="145"
                        x2="127"
                        y2="145"
                        className={c1Flowing ? 'stroke-emerald-600 dark:stroke-emerald-400' : 'stroke-slate-400 dark:stroke-slate-600'}
                        strokeWidth="3.2"
                      />
                      <line
                        x1="97"
                        y1="153"
                        x2="127"
                        y2="153"
                        className={c1Flowing ? 'stroke-emerald-600 dark:stroke-emerald-400' : 'stroke-slate-400 dark:stroke-slate-600'}
                        strokeWidth="3.2"
                      />
                      <text
                        x="76"
                        y="148"
                        textAnchor="middle"
                        className={`font-mono text-[10px] font-bold ${
                          c1Flowing ? 'fill-emerald-700 dark:fill-emerald-400' : 'fill-slate-500 dark:fill-slate-400'
                        }`}
                      >
                        C1
                      </text>
                      <text x="76" y="159" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px]">
                        Mula
                      </text>

                      {/* Bright Emerald Current Beads Zooming Through C1 & Switch */}
                      {c1Flowing &&
                        [0, 0.5].map((offset) => {
                          const [bx, by] = pointAlongPolyline(
                            C1_BRANCH_PATH,
                            anim.beadT * 1.4 + offset
                          );
                          return (
                            <circle
                              key={offset}
                              cx={bx.toFixed(1)}
                              cy={by.toFixed(1)}
                              r="4.5"
                              fill="#059669"
                              stroke="#FFFFFF"
                              strokeWidth="1.5"
                            />
                          );
                        })}

                      {/* Animated Highlight Ring around Centrifugal Switch */}
                      {(stepIdx === 0 || stepIdx === 2 || stepIdx === 3) && (
                        <circle
                          cx="114"
                          cy="189"
                          r={16 + pulse01 * 6}
                          fill="none"
                          className={
                            stepIdx === 3
                              ? 'stroke-rose-500'
                              : stepIdx === 2
                                ? 'stroke-amber-500'
                                : 'stroke-emerald-500'
                          }
                          strokeWidth="2.4"
                          strokeDasharray="5 3"
                          strokeOpacity={0.5 + pulse01 * 0.5}
                        />
                      )}

                      {/* Switch Terminals */}
                      <circle cx="112" cy="175" r="3.5" className="fill-white dark:fill-slate-900 stroke-current" strokeWidth="2" />
                      <circle cx="112" cy="204" r="3.5" className="fill-white dark:fill-slate-900 stroke-current" strokeWidth="2" />
                      <line x1="112" y1="208" x2="112" y2="222" stroke="currentColor" strokeWidth="2.2" />

                      {/* Animated Pivoting Centrifugal Switch Blade */}
                      <g transform={`rotate(${switchBladeDeg.toFixed(1)} 112 175)`}>
                        <line
                          x1="112"
                          y1="175"
                          x2="112"
                          y2="203"
                          className={
                            currentStep.switchClosed
                              ? 'stroke-emerald-600 dark:stroke-emerald-400'
                              : 'stroke-rose-600 dark:stroke-rose-400'
                          }
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                      </g>

                      {/* Contact-Break Spark Burst */}
                      {anim.sparkAlpha > 0.05 && (
                        <g opacity={anim.sparkAlpha}>
                          <line x1="112" y1="202" x2="132" y2="192" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" />
                          <line x1="112" y1="202" x2="130" y2="212" stroke="#F43F5E" strokeWidth="2.5" strokeLinecap="round" />
                          <line x1="112" y1="202" x2="94" y2="197" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
                          <circle cx="114" cy="202" r="6" fill="#FDE047" />
                        </g>
                      )}

                      <text
                        x="112"
                        y="241"
                        textAnchor="middle"
                        className={`font-mono text-[10.5px] font-bold ${
                          currentStep.switchClosed
                            ? 'fill-emerald-700 dark:fill-emerald-400'
                            : 'fill-rose-700 dark:fill-rose-400'
                        }`}
                      >
                        Suis Empar: {currentStep.switchClosed ? 'TERTUTUP' : 'TERBUKA!'}
                      </text>
                      <text x="112" y="254" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">
                        {stepIdx === 0
                          ? '(Sedia sambung C1)'
                          : currentStep.switchClosed
                            ? '(C1 Bantu Mula)'
                            : '(C1 Diputuskan)'}
                      </text>
                    </g>
                  );
                })()}

                {/* ---- RIGHT LEG: C2 RUN CAPACITOR (3-6 uF) ---- */}
                <g>
                  <line
                    x1="212"
                    y1="128"
                    x2="212"
                    y2="162"
                    className={stepIdx >= 1 ? 'stroke-amber-500/60' : 'stroke-slate-300 dark:stroke-slate-700'}
                    strokeWidth="2.8"
                  />
                  <line
                    x1="212"
                    y1="170"
                    x2="212"
                    y2="222"
                    className={stepIdx >= 1 ? 'stroke-amber-500/60' : 'stroke-slate-300 dark:stroke-slate-700'}
                    strokeWidth="2.8"
                  />
                  {stepIdx >= 1 && (
                    <>
                      <rect
                        x="195"
                        y="159"
                        width="34"
                        height="15"
                        rx="3"
                        fill="#F59E0B"
                        fillOpacity={0.28 + pulse01 * 0.32}
                      />
                      {[0.25, 0.75].map((offset) => {
                        const [bx, by] = pointAlongPolyline(C2_BRANCH_PATH, anim.beadT * 1.2 + offset);
                        return (
                          <circle
                            key={offset}
                            cx={bx.toFixed(1)}
                            cy={by.toFixed(1)}
                            r="4.5"
                            fill="#D97706"
                            stroke="#FFFFFF"
                            strokeWidth="1.5"
                          />
                        );
                      })}
                    </>
                  )}
                  <line
                    x1="197"
                    y1="162"
                    x2="227"
                    y2="162"
                    className={stepIdx >= 1 ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-slate-400 dark:stroke-slate-600'}
                    strokeWidth="3.2"
                  />
                  <line
                    x1="197"
                    y1="170"
                    x2="227"
                    y2="170"
                    className={stepIdx >= 1 ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-slate-400 dark:stroke-slate-600'}
                    strokeWidth="3.2"
                  />
                  <text x="224" y="241" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono text-[10.5px] font-bold">
                    C2 Larian (3–6 µF)
                  </text>
                  <text x="224" y="254" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">
                    {stepIdx >= 1 ? '(Kekal Aktif)' : '(Sedia)'}
                  </text>
                </g>

                {/* ---- ANIMATED SQUIRREL-CAGE ROTOR + CENTRIFUGAL WEIGHTS ---- */}
                <g>
                  {/* Rotating Magnetic Field Halo */}
                  {stepIdx >= 1 && (
                    <g transform={`rotate(${(anim.rotorAngle * 1.3).toFixed(1)} 380 132)`}>
                      <circle
                        cx="380"
                        cy="132"
                        r="67"
                        fill="none"
                        className="stroke-teal-500/70 dark:stroke-teal-400/70"
                        strokeWidth="2.4"
                        strokeDasharray="18 14"
                      />
                      <path
                        d="M 380 65 A 67 67 0 0 1 434 92"
                        fill="none"
                        stroke="#0D9488"
                        strokeWidth="3"
                        markerEnd="url(#arrow-teal)"
                      />
                      <path
                        d="M 380 199 A 67 67 0 0 1 326 172"
                        fill="none"
                        stroke="#0D9488"
                        strokeWidth="3"
                        markerEnd="url(#arrow-teal)"
                      />
                    </g>
                  )}

                  {/* Stator Air-Gap Ring */}
                  <circle
                    cx="380"
                    cy="132"
                    r="56"
                    className="fill-slate-100/90 dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
                    strokeWidth="2"
                  />

                  {/* Spinning Rotor Body */}
                  <g transform={`rotate(${anim.rotorAngle.toFixed(1)} 380 132)`}>
                    <circle
                      cx="380"
                      cy="132"
                      r="47"
                      className={`fill-white dark:fill-slate-800 ${
                        stepIdx >= 1 ? 'stroke-teal-600 dark:stroke-teal-400' : 'stroke-slate-400 dark:stroke-slate-600'
                      }`}
                      strokeWidth="3.2"
                    />
                    {/* Bold Colored Rotor Reference Blades so Spin is 100% Unmistakable */}
                    <line x1="336" y1="132" x2="424" y2="132" className="stroke-teal-500/45 dark:stroke-teal-400/40" strokeWidth="4" />
                    <line x1="380" y1="88" x2="380" y2="176" className="stroke-indigo-500/45 dark:stroke-indigo-400/40" strokeWidth="4" />

                    {/* 8 Copper Squirrel-Cage Bars */}
                    {ROTOR_BAR_ANGLES.map((deg) => {
                      const rad = (deg * Math.PI) / 180;
                      const bx = 380 + Math.cos(rad) * 39;
                      const by = 132 + Math.sin(rad) * 39;
                      return (
                        <circle
                          key={deg}
                          cx={bx.toFixed(1)}
                          cy={by.toFixed(1)}
                          r="4.5"
                          className={
                            stepIdx >= 1
                              ? 'fill-amber-500 stroke-amber-800 dark:stroke-amber-200'
                              : 'fill-slate-400 stroke-slate-500'
                          }
                          strokeWidth="1.2"
                        />
                      );
                    })}

                    {/* Centrifugal Flyweights sliding outward */}
                    <rect
                      x={380 + 19 + flyweightOffset}
                      y={126}
                      width="10"
                      height="12"
                      rx="3"
                      className={anim.liveSpeed >= 70 ? 'fill-rose-500 stroke-rose-900' : 'fill-indigo-500 stroke-indigo-900'}
                      strokeWidth="1.2"
                    />
                    <rect
                      x={380 - 29 - flyweightOffset}
                      y={126}
                      width="10"
                      height="12"
                      rx="3"
                      className={anim.liveSpeed >= 70 ? 'fill-rose-500 stroke-rose-900' : 'fill-indigo-500 stroke-indigo-900'}
                      strokeWidth="1.2"
                    />
                  </g>

                  {/* Upright Center Speed Hub */}
                  <circle
                    cx="380"
                    cy="132"
                    r="21"
                    className="fill-white dark:fill-slate-900 stroke-indigo-300 dark:stroke-indigo-700"
                    strokeWidth="2"
                  />
                  <text x="380" y="129" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px] font-bold">
                    ROTOR
                  </text>
                  <text x="380" y="142" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-400 font-mono text-[12px] font-bold tabular-nums">
                    {Math.round(anim.liveSpeed)}%
                  </text>

                  <text x="380" y="241" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 font-mono text-[10.5px] font-bold">
                    {stepIdx === 0
                      ? 'Rotor Pegun — Suis Empar Tertutup'
                      : stepIdx === 1
                        ? 'Tork Mula Kuat (C1 + C2 Aktif!)'
                        : stepIdx === 2
                          ? 'Daya Empar Tolak Pemberat Keluar!'
                          : stepIdx === 3
                            ? 'Suis Empar Terbuka (>75%)!'
                            : 'Larian Stabil & Lancar (100%)'}
                  </text>
                </g>
              </svg>
            )}

            {/* ============================================================== */}
            {/* SCENARIO 2: SHADED POLE MOTOR (MOTOR KUTUB TERTEDUH)          */}
            {/* ============================================================== */}
            {scenario.id === 'shaded-pole' && (
              <svg
                viewBox="0 0 540 265"
                className="w-full h-auto max-h-[340px] text-slate-900 dark:text-slate-100 select-none"
                role="img"
                aria-label="Animasi prinsip kerja motor kutub terteduh"
              >
                <defs>
                  <marker
                    id="arrow-flux"
                    viewBox="0 0 10 10"
                    refX="6"
                    refY="5"
                    markerWidth="5.5"
                    markerHeight="5.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#4F46E5" />
                  </marker>
                  <marker
                    id="arrow-sweep"
                    viewBox="0 0 10 10"
                    refX="6"
                    refY="5"
                    markerWidth="5.5"
                    markerHeight="5.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#D97706" />
                  </marker>
                </defs>

                {/* AC Power Supply */}
                <g>
                  <circle cx="40" cy="130" r={22 + pulse01 * 4} className="fill-indigo-500/18 dark:fill-indigo-400/25" />
                  <circle cx="40" cy="130" r="19" className="fill-white dark:fill-slate-900 stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2.4" />
                  <path d={buildAcWavePath(40, 130, true)} fill="none" className="stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2.5" strokeLinecap="round" />
                  <text x="40" y="165" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 font-mono text-[10px] font-bold">
                    240V AC
                  </text>
                </g>

                {/* Animated Feed Wires */}
                <polyline
                  points="40,111 40,94 106,94"
                  fill="none"
                  stroke="#4F46E5"
                  strokeWidth="3"
                  strokeDasharray="7 6"
                  strokeDashoffset={-anim.flowOffset}
                />
                <polyline
                  points="106,166 40,166 40,149"
                  fill="none"
                  stroke="#4F46E5"
                  strokeWidth="3"
                  strokeDasharray="7 6"
                  strokeDashoffset={-anim.flowOffset}
                />

                {/* Laminated Stator C-Core Frame */}
                <path
                  d="M 118 54 L 395 54 L 395 76 L 146 76 L 146 184 L 395 184 L 395 206 L 118 206 Z"
                  className="fill-slate-300 dark:fill-slate-700 stroke-slate-500 dark:stroke-slate-500"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />

                {/* Animated Magnetic Flux Beads Flowing Inside Iron Core (ALL steps!) */}
                {[0, 0.33, 0.66].map((offset) => {
                  const dirT = acSineVal >= 0 ? anim.beadT + offset : 1 - ((anim.beadT + offset) % 1);
                  const [tx, ty] = pointAlongPolyline(SHADED_CORE_TOP_PATH, dirT);
                  const [bx, by] = pointAlongPolyline(SHADED_CORE_BOT_PATH, dirT);
                  return (
                    <g key={offset}>
                      <circle cx={tx.toFixed(1)} cy={ty.toFixed(1)} r="4.2" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="1.4" />
                      <circle cx={bx.toFixed(1)} cy={by.toFixed(1)} r="4.2" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="1.4" />
                    </g>
                  );
                })}

                {/* Primary Stator Winding */}
                <g>
                  <rect x="104" y="88" width="56" height="84" rx="10" fill="#4F46E5" fillOpacity={0.16 + pulse01 * 0.22} />
                  {[96, 110, 124, 138, 152, 166].map((yPos) => (
                    <path
                      key={yPos}
                      d={`M 106 ${yPos} C 118 ${yPos - 6}, 146 ${yPos - 6}, 158 ${yPos}`}
                      fill="none"
                      className="stroke-amber-600 dark:stroke-amber-400"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                    />
                  ))}
                  <text x="132" y="224" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[10.5px] font-bold">
                    Gelung Utama
                  </text>
                </g>

                {/* Salient Pole Shoes */}
                <path d="M 248 76 L 386 76 L 386 92 C 350 78, 284 78, 248 92 Z" className="fill-slate-400 dark:fill-slate-600 stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.5" />
                <path d="M 248 184 L 386 184 L 386 168 C 350 182, 284 182, 248 168 Z" className="fill-slate-400 dark:fill-slate-600 stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.5" />

                {/* Copper Shading Rings + Orbiting Eddy-Current Beads */}
                <g>
                  <rect
                    x="354"
                    y="48"
                    width="24"
                    height="36"
                    rx="6"
                    className={stepIdx >= 1 ? 'fill-amber-500 stroke-amber-900 dark:stroke-amber-200' : 'fill-amber-300 dark:fill-amber-700 stroke-amber-700 dark:stroke-amber-300'}
                    strokeWidth="2.4"
                  />
                  <rect
                    x="256"
                    y="176"
                    width="24"
                    height="36"
                    rx="6"
                    className={stepIdx >= 1 ? 'fill-amber-500 stroke-amber-900 dark:stroke-amber-200' : 'fill-amber-300 dark:fill-amber-700 stroke-amber-700 dark:stroke-amber-300'}
                    strokeWidth="2.4"
                  />
                  {stepIdx >= 1 && (
                    <>
                      <rect
                        x={349 - pulse01 * 2.5}
                        y={43 - pulse01 * 2.5}
                        width={34 + pulse01 * 5}
                        height={46 + pulse01 * 5}
                        rx="10"
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="2.8"
                        strokeDasharray="7 5"
                        strokeDashoffset={-anim.flowOffset * 1.5}
                      />
                      <rect
                        x={251 - pulse01 * 2.5}
                        y={171 - pulse01 * 2.5}
                        width={34 + pulse01 * 5}
                        height={46 + pulse01 * 5}
                        rx="10"
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="2.8"
                        strokeDasharray="7 5"
                        strokeDashoffset={anim.flowOffset * 1.5}
                      />
                    </>
                  )}
                  <text x="444" y="58" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold">
                    Gelang Tembaga
                  </text>
                  <text x="444" y="72" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">
                    {stepIdx >= 1 ? '(Arus Aruhan Aktif!)' : '(Shading Pole)'}
                  </text>
                  <line x1="382" y1="62" x2="398" y2="62" className="stroke-amber-500" strokeWidth="1.5" strokeDasharray="3 2" />
                </g>

                {/* Step 1: Breathing Vertical Primary Flux */}
                {stepIdx === 0 && (
                  <g opacity={0.45 + Math.abs(acSineVal) * 0.55}>
                    {[285, 317, 349].map((fx) => (
                      <line
                        key={fx}
                        x1={fx}
                        y1="88"
                        x2={fx}
                        y2="172"
                        stroke="#4F46E5"
                        strokeWidth="2.5"
                        strokeDasharray="6 5"
                        strokeDashoffset={-anim.flowOffset * (acSineVal >= 0 ? 1 : -1)}
                      />
                    ))}
                  </g>
                )}

                {/* Step 3 & 4: Sweeping Wave Crest Left (Unshaded) -> Right (Shaded) */}
                {stepIdx >= 2 && (
                  <g>
                    <circle
                      cx={264 + sweepProgress * 104}
                      cy="82"
                      r={11 + pulse01 * 3}
                      fill="#4F46E5"
                      fillOpacity={0.35 + (1 - Math.abs(sweepProgress - 0.5) * 2) * 0.5}
                    />
                    <path
                      d="M 260 34 Q 318 20 374 34"
                      fill="none"
                      stroke="#D97706"
                      strokeWidth="3"
                      strokeDasharray="8 5"
                      strokeDashoffset={-anim.flowOffset}
                      markerEnd="url(#arrow-sweep)"
                    />
                    <text x="317" y="19" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono text-[10.5px] font-bold">
                      Fluks Menyapu: Tak Berteduh → Berteduh
                    </text>
                    <circle
                      cx={370 - sweepProgress * 104}
                      cy="178"
                      r={11 + pulse01 * 3}
                      fill="#4F46E5"
                      fillOpacity={0.35 + (1 - Math.abs(sweepProgress - 0.5) * 2) * 0.5}
                    />
                  </g>
                )}

                {/* Animated Squirrel-Cage Rotor */}
                <g>
                  {stepIdx >= 1 && (
                    <g transform={`rotate(${(anim.rotorAngle * 1.2).toFixed(1)} 317 130)`}>
                      <path d="M 317 77 A 53 53 0 0 1 364 104" fill="none" stroke="#0D9488" strokeWidth="2.8" strokeDasharray="6 4" markerEnd="url(#arrow-flux)" />
                      <path d="M 317 183 A 53 53 0 0 1 270 156" fill="none" stroke="#0D9488" strokeWidth="2.8" strokeDasharray="6 4" markerEnd="url(#arrow-flux)" />
                    </g>
                  )}

                  <g transform={`rotate(${anim.rotorAngle.toFixed(1)} 317 130)`}>
                    <circle
                      cx="317"
                      cy="130"
                      r="43"
                      className={`fill-white dark:fill-slate-800 ${stepIdx >= 1 ? 'stroke-teal-600 dark:stroke-teal-400' : 'stroke-slate-500'}`}
                      strokeWidth="3.2"
                    />
                    <line x1="277" y1="130" x2="357" y2="130" className="stroke-teal-500/45 dark:stroke-teal-400/40" strokeWidth="4" />
                    <line x1="317" y1="90" x2="317" y2="170" className="stroke-indigo-500/45 dark:stroke-indigo-400/40" strokeWidth="4" />
                    {ROTOR_BAR_ANGLES.map((deg) => {
                      const rad = (deg * Math.PI) / 180;
                      const bx = 317 + Math.cos(rad) * 35;
                      const by = 130 + Math.sin(rad) * 35;
                      return (
                        <circle
                          key={deg}
                          cx={bx.toFixed(1)}
                          cy={by.toFixed(1)}
                          r="4.2"
                          className={stepIdx >= 1 ? 'fill-amber-500 stroke-amber-800' : 'fill-slate-400 stroke-slate-500'}
                          strokeWidth="1.2"
                        />
                      );
                    })}
                  </g>

                  <circle cx="317" cy="130" r="20" className="fill-white dark:fill-slate-900 stroke-teal-300 dark:stroke-teal-700" strokeWidth="2" />
                  <text x="317" y="127" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[8.5px] font-bold">
                    ROTOR
                  </text>
                  <text x="317" y="140" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 font-mono text-[11.5px] font-bold tabular-nums">
                    {Math.round(anim.liveSpeed)}%
                  </text>
                </g>

                <text x="317" y="246" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 font-mono text-[11px] font-bold">
                  {stepIdx === 0
                    ? 'Gelung Utama Hasilkan Medan Magnet AC pada Teras Stator'
                    : stepIdx === 1
                      ? 'Gelang Tembaga Jana Arus Aruhan yang Menentang Perubahan Fluks'
                      : stepIdx === 2
                        ? 'Medan Magnet Menyapu ke Kanan → Tolak Rotor!'
                        : 'Rotor Berpusing Lancar Selagi Bekalan AC Disambung (100%)'}
                </text>
              </svg>
            )}

            {/* ============================================================== */}
            {/* SCENARIO 3: REPULSION MOTOR (PRINSIP TOLAKAN KUTUB SAMA)      */}
            {/* ============================================================== */}
            {scenario.id === 'repulsion-cycle' &&
              (() => {
                const isSecondHalf = anim.acHalfFlip;
                const leftPole = isSecondHalf ? 'S' : 'N';
                const rightPole = isSecondHalf ? 'N' : 'S';
                const leftColor = isSecondHalf ? '#E11D48' : '#4F46E5';
                const rightColor = isSecondHalf ? '#4F46E5' : '#E11D48';
                const repulseWave = sweepProgress;

                const scopeT = isSecondHalf
                  ? 0.5 + sweepProgress * 0.48
                  : 0.02 + sweepProgress * 0.46;
                const dotX = 24 + scopeT * 104;
                const dotY = 58 - Math.sin(scopeT * Math.PI * 2) * 20;

                return (
                  <svg
                    viewBox="0 0 540 265"
                    className="w-full h-auto max-h-[340px] text-slate-900 dark:text-slate-100 select-none"
                    role="img"
                    aria-label="Animasi prinsip tolakan kutub sama motor tolakan"
                  >
                    <defs>
                      <marker
                        id="arrow-push"
                        viewBox="0 0 10 10"
                        refX="6"
                        refY="5"
                        markerWidth="5.5"
                        markerHeight="5.5"
                        orient="auto-start-reverse"
                      >
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0D9488" />
                      </marker>
                    </defs>

                    {/* Mini AC Oscilloscope */}
                    <g>
                      <rect x="14" y="18" width="124" height="86" rx="12" className="fill-white dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.5" />
                      <text x="76" y="33" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 font-mono text-[9.5px] font-bold">
                        GELOMBANG AC
                      </text>
                      <line x1="22" y1="58" x2="130" y2="58" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" strokeDasharray="3 2" />
                      <path d="M 24 58 Q 50 18 76 58" fill="none" stroke="#4F46E5" strokeWidth={isSecondHalf ? '1.8' : '3.2'} strokeOpacity={isSecondHalf ? 0.35 : 1} />
                      <path d="M 76 58 Q 102 98 128 58" fill="none" stroke="#E11D48" strokeWidth={isSecondHalf ? '3.2' : '1.8'} strokeOpacity={isSecondHalf ? 1 : 0.35} />
                      <circle cx={dotX.toFixed(1)} cy={dotY.toFixed(1)} r="5" fill={isSecondHalf ? '#E11D48' : '#4F46E5'} stroke="#FFFFFF" strokeWidth="1.6" />
                      <text x="76" y="96" textAnchor="middle" className={`font-mono text-[9.5px] font-bold ${isSecondHalf ? 'fill-rose-600 dark:fill-rose-400' : 'fill-indigo-600 dark:fill-indigo-400'}`}>
                        {isSecondHalf ? 'Tempoh 2 (−)' : 'Tempoh 1 (+)'}
                      </text>
                    </g>

                    {/* Rotation Direction Legend */}
                    <g>
                      <rect x="14" y="120" width="124" height="76" rx="12" className="fill-teal-50/70 dark:fill-teal-950/40 stroke-teal-200 dark:stroke-teal-800" strokeWidth="1.5" />
                      <text x="76" y="140" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 font-mono text-[10px] font-bold">
                        ARAH PUTARAN
                      </text>
                      <text x="76" y="159" textAnchor="middle" className="fill-teal-700 dark:fill-teal-200 text-[12px] font-bold">
                        ↻ IKUT JAM
                      </text>
                      <text x="76" y="177" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[9.5px]">
                        {stepIdx === 2 ? 'Kutub flip, arah KEKAL!' : `${leftPole} tolak ${leftPole} · ${rightPole} tolak ${rightPole}`}
                      </text>
                    </g>

                    {/* Stator Outer Ring & Poles */}
                    <g>
                      <circle cx="340" cy="124" r="92" fill="none" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="12" />
                      <circle cx="340" cy="124" r="98" fill="none" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />

                      <rect x="224" y="94" width="38" height="60" rx="9" fill={leftColor} />
                      <text x="243" y="131" textAnchor="middle" className="fill-white font-mono text-[20px] font-bold">
                        {leftPole}
                      </text>
                      <text x="243" y="85" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-bold">
                        Stator
                      </text>

                      <rect x="418" y="94" width="38" height="60" rx="9" fill={rightColor} />
                      <text x="437" y="131" textAnchor="middle" className="fill-white font-mono text-[20px] font-bold">
                        {rightPole}
                      </text>
                      <text x="437" y="85" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-bold">
                        Stator
                      </text>

                      {/* Expanding Repulsion Shockwaves */}
                      <g>
                        <path
                          d={`M ${267 + repulseWave * 11} ${116 - repulseWave * 7} Q ${274 + repulseWave * 11} ${105 - repulseWave * 7} ${280 + repulseWave * 11} ${112 - repulseWave * 7}`}
                          fill="none"
                          stroke={leftColor}
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          opacity={1 - repulseWave * 0.85}
                        />
                        <path
                          d={`M ${413 - repulseWave * 11} ${132 + repulseWave * 7} Q ${406 - repulseWave * 11} ${143 + repulseWave * 7} ${400 - repulseWave * 11} ${136 + repulseWave * 7}`}
                          fill="none"
                          stroke={rightColor}
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          opacity={1 - repulseWave * 0.85}
                        />
                        <path d="M 294 64 A 66 66 0 0 1 386 64" fill="none" stroke="#0D9488" strokeWidth="3.4" strokeDasharray="10 6" strokeDashoffset={-anim.flowOffset} markerEnd="url(#arrow-push)" />
                        <path d="M 386 184 A 66 66 0 0 1 294 184" fill="none" stroke="#0D9488" strokeWidth="3.4" strokeDasharray="10 6" strokeDashoffset={-anim.flowOffset} markerEnd="url(#arrow-push)" />
                        <text x="340" y="49" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 font-mono text-[10.5px] font-bold">
                          TOLAK! ({leftPole} ↔ {leftPole})
                        </text>
                      </g>

                      {/* Spinning Wound Rotor Armature */}
                      <g transform={`rotate(${anim.rotorAngle.toFixed(1)} 340 124)`}>
                        <circle cx="340" cy="124" r="52" className="fill-white dark:fill-slate-800 stroke-amber-500 dark:stroke-amber-400" strokeWidth="3.2" />
                        <line x1="292" y1="124" x2="388" y2="124" className="stroke-amber-500/35" strokeWidth="4" />
                        <line x1="340" y1="76" x2="340" y2="172" className="stroke-indigo-500/35" strokeWidth="4" />
                        {ROTOR_BAR_ANGLES.map((deg) => {
                          const rad = (deg * Math.PI) / 180;
                          const rx = 340 + Math.cos(rad) * 44;
                          const ry = 124 + Math.sin(rad) * 44;
                          return (
                            <circle key={deg} cx={rx.toFixed(1)} cy={ry.toFixed(1)} r="4.2" className="fill-amber-500 stroke-amber-800 dark:stroke-amber-200" strokeWidth="1.2" />
                          );
                        })}
                        <circle cx="340" cy="124" r="17" className="fill-amber-100 dark:fill-amber-950 stroke-amber-600" strokeWidth="2" />
                        <line x1="323" y1="124" x2="357" y2="124" stroke="#B45309" strokeWidth="1.4" />
                        <line x1="340" y1="107" x2="340" y2="141" stroke="#B45309" strokeWidth="1.4" />
                      </g>

                      {/* Stationary Induced Rotor Poles & Carbon Brushes */}
                      <g>
                        <circle cx="305" cy="107" r="13" fill={leftColor} fillOpacity="0.18" stroke={leftColor} strokeWidth="2.2" />
                        <text x="305" y="112" textAnchor="middle" fill={leftColor} className="font-mono text-[13px] font-bold">
                          {leftPole}
                        </text>

                        <circle cx="375" cy="141" r="13" fill={rightColor} fillOpacity="0.18" stroke={rightColor} strokeWidth="2.2" />
                        <text x="375" y="146" textAnchor="middle" fill={rightColor} className="font-mono text-[13px] font-bold">
                          {rightPole}
                        </text>

                        <rect x="317" y="111" width="8" height="10" rx="2" transform="rotate(24 321 116)" className="fill-slate-800 dark:fill-slate-200" />
                        <rect x="355" y="127" width="8" height="10" rx="2" transform="rotate(24 359 132)" className="fill-slate-800 dark:fill-slate-200" />
                        <path d="M 320 113 Q 340 94 361 129" fill="none" stroke="#F59E0B" strokeWidth="2.6" strokeDasharray="5 4" strokeDashoffset={-anim.flowOffset} />
                        {stepIdx >= 1 && pulse01 > 0.55 && (
                          <g>
                            <circle cx="324" cy="117" r="2.6" fill="#FDE047" />
                            <circle cx="356" cy="131" r="2.6" fill="#FDE047" />
                          </g>
                        )}
                      </g>

                      <circle cx="340" cy="124" r="11" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
                      <text x="340" y="127.5" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-400 font-mono text-[8.5px] font-bold tabular-nums">
                        {Math.round(anim.liveSpeed)}%
                      </text>
                    </g>

                    <text x="275" y="246" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 font-mono text-[11px] font-bold">
                      {stepIdx === 0
                        ? 'Kitaran 1 (+): Stator N/S mengaruh kutub sama pada rotor berbelit'
                        : stepIdx === 1
                          ? 'N tolak N & S tolak S → Daya kilas tolakan kuat memusing rotor!'
                          : isSecondHalf
                            ? 'Kitaran 2 (−): Kutub flip (S tolak S & N tolak N) → Arah pusingan KEKAL!'
                            : 'Kitaran 1 (+): Kutub flip serentak (N tolak N & S tolak S) → Terus ikut jam!'}
                    </text>
                  </svg>
                );
              })()}
          </div>
          )}
        </div>

        {/* Right: Step Concept Deck & Step List */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div className="space-y-2.5">
            <div className="text-xs sm:text-sm font-mono font-semibold text-teal-700 dark:text-teal-400">
              Fasa Semasa · Kelajuan {currentStep.speedPct}%
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
              {currentStep.stepNumber}. {currentStep.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {currentStep.description}
            </p>

            <div className="p-3 rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-900 text-xs sm:text-sm text-teal-950 dark:text-teal-100 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
              <span>
                <strong>Intipati Utama:</strong> {currentStep.keyTakeaway}
              </span>
            </div>
          </div>

          <div className="space-y-1.5 pt-3 border-t border-slate-200 dark:border-slate-800">
            <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
              Turutan Langkah (Klik untuk lompat &amp; jeda)
            </div>
            {scenario.steps.map((st, idx) => {
              const active = idx === stepIdx;
              const passed = idx < stepIdx;
              return (
                <button
                  key={st.stepNumber}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIdx(idx);
                  }}
                  className={`w-full text-left px-3.5 py-2 rounded-xl border text-xs sm:text-sm interactive-transition cursor-pointer flex items-center justify-between gap-2 ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600 font-bold'
                      : passed
                        ? 'bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                  }`}
                >
                  <span className="truncate">
                    <span className="font-mono mr-1.5">0{st.stepNumber}.</span>
                    {st.title}
                  </span>
                  <span className={`font-mono tabular-nums shrink-0 ${active ? 'text-indigo-100' : 'text-slate-400'}`}>
                    {st.speedPct}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reference Original PDF Diagram Popup */}
      <SlideModal
        open={refImageOpen}
        onClose={() => setRefImageOpen(false)}
        title={`Rajah Asal PDF: ${scenario.motorType}`}
        subtitle={scenario.pdfRef}
        maxWidthClass="max-w-4xl"
      >
        <PdfFigure
          src={scenario.refImageUrl}
          alt={scenario.refImageCaption}
          caption={scenario.refImageCaption}
          pageRef={scenario.pdfRef.replace('Rujukan Nota: ', '')}
          aspectClass="max-h-[65vh]"
        />
      </SlideModal>
    </div>
  );
};
