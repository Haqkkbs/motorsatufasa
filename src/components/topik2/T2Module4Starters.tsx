import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  HelpCircle,
  Image as ImageIcon,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Zap,
  Box,
  Layers,
} from 'lucide-react';
import {
  T2_PRACTICAL_CHECKLIST,
  T2_STARTER_WALKTHROUGHS,
} from '../../data/topik2Data';
import { PdfFigure } from '../PdfFigure';
import { StudentFaqSection, StudentFaqItem } from '../StudentFaqSection';
import { SlideModal } from '../SlideModal';
import { ControlPanel3D } from '../CircuitLab3D';

const T2_STARTER_FAQS: StudentFaqItem[] = [
  {
    question: 'Kenapa motor besar (10 HP ke atas) tak boleh pakai DOL saja, mesti pakai Star-Delta?',
    shortAnswer: 'Sebab masa baru start, motor besar tarik arus elektrik 6 hingga 8 kali ganda — boleh buat lampu kilang malap dan MCB trip!',
    explanation:
      'Pemula Bintang-Delta (Star-Delta) mulakan motor dalam sambungan Bintang (Star) dahulu supaya arus permulaan turun kepada kira-kira 1/3 sahaja (lebih lembut dan selamat). Selepas beberapa saat bila motor sudah laju (~75%–80%), pemasa (Timer) tukar automatik ke sambungan Delta supaya motor bekerja pada kuasa penuh.',
    analogy:
      'Macam kereta manual — kita mula gerak guna Gear 1 (Star) yang lembut, bila dah laju baru tukar ke Gear 4/5 (Delta). Kalau terus masuk Gear 5 dari berhenti, enjin mesti tersentap dan mati!',
  },
  {
    question: 'Kenapa dalam litar Maju-Songsang (Forward-Reverse) mesti ada saling kunci (interlock)?',
    shortAnswer: 'Untuk elak penyentuh Maju (F) dan Songsang (R) hidup serentak — kalau hidup serentak, berlaku litar pintas (meletup/trip)!',
    explanation:
      'Dalam litar Maju-Songsang, 2 fasa diterbalikkan untuk tukar arah pusingan motor. Jika penyentuh Maju dan Songsang masuk sekali gus, dua fasa berbeza akan bersentuh terus dan hasilkan litar pintas besar. Sebab itu sesentuh NC (21-22) dipasang bersilang supaya bila Maju hidup, laluan ke Songsang terkunci mati.',
    analogy:
      'Macam pintu keselamatan lif atau gear kereta — anda tak boleh masuk gear "Drive" dan "Reverse" pada masa yang sama!',
  },
];

interface T2Module4StartersProps {
  page?: 1 | 2;
}

export const T2Module4Starters: React.FC<T2Module4StartersProps> = ({
  page = 1,
}) => {
  const [selectedWalkthroughId, setSelectedWalkthroughId] = useState<string>(
    T2_STARTER_WALKTHROUGHS[0].id
  );
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [faqModalOpen, setFaqModalOpen] = useState<boolean>(false);
  const [pdfModalOpen, setPdfModalOpen] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');

  const activeWalkthrough =
    T2_STARTER_WALKTHROUGHS.find((w) => w.id === selectedWalkthroughId) ||
    T2_STARTER_WALKTHROUGHS[0];

  const currentStep = activeWalkthrough.steps[stepIdx] || activeWalkthrough.steps[0];
  const totalSteps = activeWalkthrough.steps.length;

  // Live 60fps animation state for the starter circuit & motor
  const [anim, setAnim] = useState({ rotorAngle: 0, flowOffset: 0, wavePhase: 0 });
  const runningRef = useRef<boolean>(currentStep.motorRunning);

  useEffect(() => {
    runningRef.current = currentStep.motorRunning;
  }, [currentStep.motorRunning]);

  useEffect(() => {
    if (page !== 1) return;
    let rafId = 0;
    let last = performance.now();
    let rotorAngle = 0;
    let flowOffset = 0;
    let wavePhase = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (runningRef.current) {
        rotorAngle = (rotorAngle + 320 * dt) % 360;
      }
      flowOffset = (flowOffset + 48 * dt) % 36;
      wavePhase = (wavePhase + 4 * dt) % (Math.PI * 2);
      setAnim({ rotorAngle, flowOffset, wavePhase });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [page]);

  useEffect(() => {
    if (!isPlaying || page !== 1) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev >= totalSteps - 1 ? 0 : prev + 1));
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isPlaying, totalSteps, page]);

  const handleSelectWalkthrough = (id: string) => {
    setSelectedWalkthroughId(id);
    setStepIdx(0);
    setIsPlaying(true);
  };

  const toggleChecklist = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const checklistPct = Math.round(
    (checkedIds.length / T2_PRACTICAL_CHECKLIST.length) * 100
  );

  const pulse01 = (Math.sin(anim.wavePhase * 1.5) + 1) / 2;
  const isFloatScenario = activeWalkthrough.id.includes('apung') || activeWalkthrough.id.includes('float') || activeWalkthrough.id.includes('auto');

  // PAGE 1: Interactive Animated Starter Walkthroughs (DOL & Float Switch)
  if (page === 1) {
    // Water level for float switch visual (rises as steps progress)
    const waterPct = isFloatScenario
      ? stepIdx === 0
        ? 22
        : stepIdx === 1
          ? 38
          : stepIdx === 2
            ? 68
            : 88
      : 0;

    return (
      <div className="flex flex-col gap-3">
        {/* Compact Header + Scenario Switcher + Popups */}
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
                Topik 2 · Modul 04 (1/2)
              </span>
              <span aria-hidden="true">·</span>
              <span>Objektif 2.4 · Turutan Kendalian Beranimasi</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Turutan Litar Pemula (DOL &amp; Suis Apung)
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {T2_STARTER_WALKTHROUGHS.map((wt, idx) => {
              const active = wt.id === activeWalkthrough.id;
              return (
                <button
                  key={wt.id}
                  type="button"
                  onClick={() => handleSelectWalkthrough(wt.id)}
                  className={`px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                  }`}
                >
                  0{idx + 1}. {wt.title}
                </button>
              );
            })}

            <div
              className="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-0.5"
              role="group"
              aria-label="Pilih paparan 2D atau 3D"
            >
              <button
                type="button"
                onClick={() => setViewMode('2d')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                  viewMode === '2d'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>2D</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('3d')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                  viewMode === '3d'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                <span>3D</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setPdfModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 text-xs sm:text-sm font-semibold hover:border-indigo-400 interactive-transition cursor-pointer whitespace-nowrap"
            >
              <ImageIcon className="w-4 h-4" />
              Rajah PDF
            </button>

            <button
              type="button"
              onClick={() => setFaqModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-teal-300 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-200 text-xs sm:text-sm font-semibold hover:bg-teal-100 dark:hover:bg-teal-950/70 interactive-transition cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="w-4 h-4" />
              Soalan Pelajar
            </button>
          </div>
        </div>

        {/* Interactive Stepper Stage */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-col gap-3.5">
          {/* Controls & Live State Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-white text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap ${
                  isPlaying ? 'bg-amber-600 hover:bg-amber-700' : 'bg-indigo-600 hover:bg-indigo-700'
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
                  setStepIdx((s) => Math.max(0, s - 1));
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Sebelum
              </button>

              <button
                type="button"
                disabled={stepIdx === totalSteps - 1}
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((s) => Math.min(totalSteps - 1, s + 1));
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Seterusnya
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setStepIdx(0);
                  setIsPlaying(true);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 hover:border-indigo-400 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Ulang
              </button>
            </div>

            {/* Live Indicators */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono font-bold">
              <span
                className={`px-2.5 py-1 rounded-lg border ${
                  currentStep.coilActive
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 text-emerald-800 dark:text-emerald-300'
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                Gegelung C: {currentStep.coilActive ? 'BERTENAGA' : 'MATI'}
              </span>
              <span
                className={`px-2.5 py-1 rounded-lg border ${
                  currentStep.motorRunning
                    ? 'bg-teal-50 dark:bg-teal-950/50 border-teal-400 text-teal-800 dark:text-teal-300'
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                Motor: {currentStep.motorRunning ? 'BERPUTAR' : 'PEGUN'}
              </span>
              {currentStep.faultActive && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border bg-rose-50 dark:bg-rose-950/60 border-rose-400 text-rose-800 dark:text-rose-200">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  TOR TRIP
                </span>
              )}
            </div>
          </div>

          {/* Step Selector Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2">
            {activeWalkthrough.steps.map((st, idx) => {
              const isCurrent = idx === stepIdx;
              const isDone = idx < stepIdx;
              return (
                <button
                  key={st.stepNumber}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIdx(idx);
                  }}
                  className={`text-left px-3 py-2 rounded-xl border interactive-transition cursor-pointer ${
                    isCurrent
                      ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-950 dark:text-indigo-100'
                      : isDone
                        ? 'bg-emerald-50/60 dark:bg-emerald-950/25 border-emerald-300 dark:border-emerald-800 text-slate-800 dark:text-slate-200'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-indigo-300'
                  }`}
                >
                  <div className="font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                    Langkah {st.stepNumber}
                  </div>
                  <div className="text-xs font-semibold mt-0.5 line-clamp-1 leading-snug">
                    {st.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Step Detail + LIVE ANIMATED CIRCUIT DIAGRAM */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6 space-y-3">
              <div className="text-xs sm:text-sm font-mono font-semibold text-teal-700 dark:text-teal-400">
                Langkah {currentStep.stepNumber} daripada {totalSteps} · {activeWalkthrough.pdfRef}
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
                {currentStep.title}
              </h2>

              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                {currentStep.description}
              </p>

              <div
                className={`p-3.5 rounded-xl border flex items-start gap-2.5 ${
                  currentStep.faultActive
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-100'
                    : 'bg-amber-50 dark:bg-amber-950/35 border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-100'
                }`}
              >
                <Zap className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm font-medium leading-relaxed">
                  <span className="font-bold">Intipati Penting: </span>
                  {currentStep.keyTakeaway}
                </div>
              </div>
            </div>

            {/* Live Animated Control + Motor Diagram (2D or 3D) */}
            {viewMode === '3d' ? (
              <div className="lg:col-span-6">
                <ControlPanel3D
                  mode={isFloatScenario ? 'float' : 'dol'}
                  powerOn={!currentStep.faultActive}
                  coilActive={currentStep.coilActive}
                  motorRunning={currentStep.motorRunning}
                  torTripped={Boolean(currentStep.faultActive)}
                  waterPct={waterPct}
                  lowerTankHasWater={true}
                  onFallback2D={() => setViewMode('2d')}
                />
              </div>
            ) : (
            <div className="lg:col-span-6 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
              <svg
                viewBox="0 0 460 225"
                className="w-full h-auto max-h-64 text-slate-900 dark:text-slate-100 select-none"
                role="img"
                aria-label={`Animasi litar ${activeWalkthrough.title}`}
              >
                {/* Live Rail L (Top) & Neutral N (Bottom) */}
                <line x1="24" y1="28" x2="430" y2="28" stroke="#4F46E5" strokeWidth="3" />
                <line x1="24" y1="196" x2="430" y2="196" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2.5" />
                <text x="16" y="32" className="fill-indigo-600 dark:fill-indigo-400 font-mono text-xs font-bold">L</text>
                <text x="16" y="200" className="fill-slate-500 font-mono text-xs font-bold">N</text>

                {/* Control Branch (Left) */}
                <line
                  x1="96"
                  y1="28"
                  x2="96"
                  y2="196"
                  className={currentStep.coilActive ? 'stroke-emerald-500/40' : 'stroke-slate-300 dark:stroke-slate-700'}
                  strokeWidth="3"
                />
                {currentStep.coilActive && (
                  <line
                    x1="96"
                    y1="28"
                    x2="96"
                    y2="196"
                    stroke="#059669"
                    strokeWidth="3.2"
                    strokeDasharray="8 6"
                    strokeDashoffset={-anim.flowOffset}
                  />
                )}

                {/* TOR Contact 95-96 */}
                <rect
                  x="76"
                  y="44"
                  width="40"
                  height="22"
                  rx="6"
                  className={
                    currentStep.faultActive
                      ? 'fill-rose-600 stroke-rose-900'
                      : 'fill-white dark:fill-slate-900 stroke-indigo-500'
                  }
                  strokeWidth="2"
                />
                <text
                  x="96"
                  y="58"
                  textAnchor="middle"
                  className={`font-mono text-[9.5px] font-bold ${
                    currentStep.faultActive ? 'fill-white' : 'fill-indigo-700 dark:fill-indigo-300'
                  }`}
                >
                  {currentStep.faultActive ? 'TRIP!' : 'TOR'}
                </text>

                {/* Trigger Block: START/Holding (DOL) OR Float Switch (Auto) */}
                {!isFloatScenario ? (
                  <g>
                    {/* Holding Loop 13-14 */}
                    <polyline
                      points="96,82 152,82 152,126 96,126"
                      fill="none"
                      className={currentStep.coilActive ? 'stroke-emerald-500' : 'stroke-slate-300 dark:stroke-slate-700'}
                      strokeWidth="2.5"
                      strokeDasharray={currentStep.coilActive ? '7 5' : undefined}
                      strokeDashoffset={currentStep.coilActive ? -anim.flowOffset : undefined}
                    />
                    <rect
                      x="74"
                      y="92"
                      width="44"
                      height="22"
                      rx="6"
                      className={currentStep.coilActive ? 'fill-emerald-600' : 'fill-slate-200 dark:fill-slate-800'}
                    />
                    <text x="96" y="106" textAnchor="middle" className={`font-mono text-[9px] font-bold ${currentStep.coilActive ? 'fill-white' : 'fill-slate-600 dark:fill-slate-300'}`}>
                      START
                    </text>
                    <rect
                      x="130"
                      y="92"
                      width="44"
                      height="22"
                      rx="6"
                      className={currentStep.coilActive ? 'fill-teal-600' : 'fill-slate-200 dark:fill-slate-800'}
                    />
                    <text x="152" y="106" textAnchor="middle" className={`font-mono text-[9px] font-bold ${currentStep.coilActive ? 'fill-white' : 'fill-slate-600 dark:fill-slate-300'}`}>
                      13–14
                    </text>
                  </g>
                ) : (
                  <g>
                    {/* Animated Water Tank + Float Ball */}
                    <rect x="148" y="46" width="84" height="82" rx="8" className="fill-white dark:fill-slate-900 stroke-slate-400" strokeWidth="2" />
                    <rect
                      x="151"
                      y={125 - (waterPct / 100) * 72}
                      width="78"
                      height={(waterPct / 100) * 72}
                      rx="5"
                      className="fill-sky-400/70 dark:fill-sky-500/60"
                    />
                    <circle
                      cx="190"
                      cy={122 - (waterPct / 100) * 68 + Math.sin(anim.wavePhase * 1.4) * 2.5}
                      r="8"
                      className="fill-amber-500 stroke-amber-900"
                      strokeWidth="1.5"
                    />
                    <text x="190" y="142" textAnchor="middle" className="fill-sky-700 dark:fill-sky-400 font-mono text-[9.5px] font-bold">
                      Tangki {waterPct}%
                    </text>
                  </g>
                )}

                {/* Contactor Coil C (A1-A2) */}
                <circle
                  cx="96"
                  cy="160"
                  r={20 + (currentStep.coilActive ? pulse01 * 4 : 0)}
                  fill="#10B981"
                  fillOpacity={currentStep.coilActive ? 0.25 : 0}
                />
                <circle
                  cx="96"
                  cy="160"
                  r="18"
                  className={
                    currentStep.coilActive
                      ? 'fill-emerald-600 stroke-emerald-800'
                      : 'fill-white dark:fill-slate-900 stroke-slate-400'
                  }
                  strokeWidth="2.4"
                />
                <text
                  x="96"
                  y="165"
                  textAnchor="middle"
                  className={`font-mono text-sm font-bold ${
                    currentStep.coilActive ? 'fill-white' : 'fill-slate-600 dark:fill-slate-300'
                  }`}
                >
                  C
                </text>

                {/* Power Branch + Spinning Motor (Right) */}
                <line
                  x1="340"
                  y1="28"
                  x2="340"
                  y2="196"
                  className={currentStep.motorRunning ? 'stroke-indigo-500/45' : 'stroke-slate-300 dark:stroke-slate-700'}
                  strokeWidth="4"
                />
                {currentStep.motorRunning && (
                  <line
                    x1="340"
                    y1="28"
                    x2="340"
                    y2="196"
                    stroke="#4F46E5"
                    strokeWidth="4"
                    strokeDasharray="9 7"
                    strokeDashoffset={-anim.flowOffset}
                  />
                )}

                {/* Main Contactor Power Switch */}
                <circle cx="340" cy="54" r="3.5" className="fill-current" />
                <circle cx="340" cy="78" r="3.5" className="fill-current" />
                <line
                  x1="340"
                  y1="54"
                  x2={currentStep.motorRunning ? '340' : '356'}
                  y2={currentStep.motorRunning ? '78' : '72'}
                  className={currentStep.motorRunning ? 'stroke-emerald-600' : 'stroke-slate-500'}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <text x="382" y="70" className="fill-slate-500 dark:fill-slate-400 font-mono text-[9.5px] font-bold">
                  {currentStep.motorRunning ? 'TUTUP' : 'BUKA'}
                </text>

                {/* Spinning Motor M */}
                <g transform={`rotate(${anim.rotorAngle.toFixed(1)} 340 132)`}>
                  <circle
                    cx="340"
                    cy="132"
                    r="38"
                    className={`fill-white dark:fill-slate-800 ${
                      currentStep.faultActive
                        ? 'stroke-rose-500'
                        : currentStep.motorRunning
                          ? 'stroke-teal-600 dark:stroke-teal-400'
                          : 'stroke-slate-400'
                    }`}
                    strokeWidth="3.5"
                  />
                  <line x1="306" y1="132" x2="374" y2="132" className="stroke-teal-500/45" strokeWidth="4" />
                  <line x1="340" y1="98" x2="340" y2="166" className="stroke-indigo-500/45" strokeWidth="4" />
                </g>
                <circle cx="340" cy="132" r="17" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />
                <text x="340" y="137" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-display text-sm font-bold">
                  M
                </text>

                {/* Status Lamp */}
                <circle
                  cx="415"
                  cy="132"
                  r={11 + (currentStep.faultActive || currentStep.motorRunning ? pulse01 * 3 : 0)}
                  className={
                    currentStep.faultActive
                      ? 'fill-rose-500/35'
                      : currentStep.motorRunning
                        ? 'fill-emerald-500/35'
                        : 'fill-slate-400/20'
                  }
                />
                <circle
                  cx="415"
                  cy="132"
                  r="8"
                  className={
                    currentStep.faultActive
                      ? 'fill-rose-600'
                      : currentStep.motorRunning
                        ? 'fill-emerald-500'
                        : 'fill-slate-400'
                  }
                />
                <text x="415" y="154" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-[9px] font-bold">
                  {currentStep.faultActive ? 'TRIP' : currentStep.motorRunning ? 'RUN' : 'OFF'}
                </text>
              </svg>
            </div>
            )}
          </div>
        </div>

        {/* Original PDF Reference Modal */}
        <SlideModal
          open={pdfModalOpen}
          onClose={() => setPdfModalOpen(false)}
          title={`Rajah Asal PDF: ${activeWalkthrough.title}`}
          subtitle={activeWalkthrough.pdfRef}
          maxWidthClass="max-w-4xl"
        >
          <PdfFigure
            src={activeWalkthrough.refImageUrl}
            alt={activeWalkthrough.refImageCaption}
            caption={activeWalkthrough.refImageCaption}
            pageRef={activeWalkthrough.pdfRef}
            aspectClass="max-h-[65vh]"
          />
        </SlideModal>

        {/* FAQ Popup Modal */}
        <SlideModal
          open={faqModalOpen}
          onClose={() => setFaqModalOpen(false)}
          title="Soalan Lazim Pelajar — Pemula Motor (Star-Delta & Interlock)"
          subtitle="Penerangan mudah faham untuk kelas sijil"
          maxWidthClass="max-w-3xl"
        >
          <StudentFaqSection items={T2_STARTER_FAQS} accent="teal" />
        </SlideModal>
      </div>
    );
  }

  // PAGE 2: Practical Safety & Testing Checklist (Objective 2.5)
  return (
    <div className="flex flex-col gap-3">
      {/* Compact Header + Progress Meter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono font-bold text-teal-700 dark:text-teal-400">
            <ClipboardList className="w-4 h-4" />
            Topik 2 · Modul 04 (2/2) · OBJEKTIF 2.5 (AMALI PEMASANGAN &amp; PENGUJIAN)
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Senarai Semak Keselamatan &amp; Ujian Litar Pemula
          </h1>
        </div>

        <div className="min-w-[190px] px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs font-mono font-bold">
            <span className="text-slate-600 dark:text-slate-400">Status Semakan</span>
            <span className="text-teal-700 dark:text-teal-400 tabular-nums">
              {checkedIds.length}/{T2_PRACTICAL_CHECKLIST.length} ({checklistPct}%)
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mt-1.5">
            <div
              className="h-full bg-gradient-to-r from-indigo-600 to-teal-500 interactive-transition"
              style={{ width: `${checklistPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Checklist Grid */}
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {T2_PRACTICAL_CHECKLIST.map((item, idx) => {
            const done = checkedIds.includes(item.id);
            const isLastOdd =
              T2_PRACTICAL_CHECKLIST.length % 2 === 1 &&
              idx === T2_PRACTICAL_CHECKLIST.length - 1;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleChecklist(item.id)}
                className={`text-left p-4 rounded-2xl border interactive-transition cursor-pointer flex items-start gap-3.5 ${
                  isLastOdd ? 'md:col-span-2' : ''
                } ${
                  done
                    ? 'bg-emerald-50/80 dark:bg-emerald-950/35 border-emerald-400 dark:border-emerald-700'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center shrink-0 mt-0.5 interactive-transition ${
                    done
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-300 dark:border-slate-600 text-transparent'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                    LANGKAH {item.step}
                  </div>
                  <div
                    className={`text-sm sm:text-base font-bold mt-0.5 ${
                      done
                        ? 'text-emerald-950 dark:text-emerald-100'
                        : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {item.title}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {checkedIds.length === T2_PRACTICAL_CHECKLIST.length ? (
          <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700 flex items-center gap-3 text-emerald-900 dark:text-emerald-100 font-semibold text-xs sm:text-sm">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            Semua 5 langkah keselamatan dan pengujian amali telah disemak! Anda bersedia untuk menguji litar pemula di bengkel.
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Klik setiap kad di atas untuk menandakan langkah pengujian yang telah anda fahami atau laksanakan di bengkel.
          </div>
        )}
      </div>
    </div>
  );
};
