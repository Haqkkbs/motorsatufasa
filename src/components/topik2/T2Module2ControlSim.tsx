import React, { useEffect, useRef, useState } from 'react';
import {
  Power,
  AlertTriangle,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Droplets,
  Zap,
  Box,
  Layers,
} from 'lucide-react';
import { T2_CONTROL_TYPES } from '../../data/topik2Data';
import { PdfFigure } from '../PdfFigure';
import { ControlPanel3D } from '../CircuitLab3D';

interface T2Module2Props {
  page?: 1 | 2;
}

type SimTab = 'dol' | 'float';

export const T2Module2ControlSim: React.FC<T2Module2Props> = ({ page = 1 }) => {
  const [selectedTypeId, setSelectedTypeId] = useState<string>(T2_CONTROL_TYPES[1].id);
  const [simTab, setSimTab] = useState<SimTab>('dol');
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');

  // DOL Semi-Auto Simulator State
  const [isolatorOn, setIsolatorOn] = useState<boolean>(true);
  const [supplyOk, setSupplyOk] = useState<boolean>(true);
  const [torTripped, setTorTripped] = useState<boolean>(false);
  const [latched, setLatched] = useState<boolean>(false);

  // Automatic Float Switch Simulator State
  const [autoPowerOn, setAutoPowerOn] = useState<boolean>(true);
  const [upperTankPct, setUpperTankPct] = useState<number>(30);
  const [lowerTankHasWater, setLowerTankHasWater] = useState<boolean>(true);
  const [autoFilling, setAutoFilling] = useState<boolean>(true);

  // Shared rotor animation angle
  const [rotorAngle, setRotorAngle] = useState<number>(0);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number | null>(null);

  // No-volt protection: if isolator opens, supply fails, or TOR trips, contactor drops out!
  useEffect(() => {
    if (!isolatorOn || !supplyOk || torTripped) {
      setLatched(false);
    }
  }, [isolatorOn, supplyOk, torTripped]);

  // Float switch hysteresis: turn on when <= 35%, turn off when >= 90%
  useEffect(() => {
    if (upperTankPct <= 35) setAutoFilling(true);
    else if (upperTankPct >= 90) setAutoFilling(false);
  }, [upperTankPct]);

  const dolMotorRunning = isolatorOn && supplyOk && !torTripped && latched;
  const floatSwitchClosed = autoFilling && lowerTankHasWater;
  const floatPumpRunning = autoPowerOn && floatSwitchClosed;
  const activeRunning = simTab === 'dol' ? dolMotorRunning : floatPumpRunning;

  useEffect(() => {
    const animate = (t: number) => {
      if (lastRef.current !== null && activeRunning) {
        const dt = Math.min((t - lastRef.current) / 1000, 0.05);
        setRotorAngle((prev) => (prev + 260 * dt) % 360);
      }
      lastRef.current = t;
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      lastRef.current = null;
    };
  }, [activeRunning]);

  const activeType =
    T2_CONTROL_TYPES.find((t) => t.id === selectedTypeId) || T2_CONTROL_TYPES[0];

  const handlePressStart = () => {
    if (isolatorOn && supplyOk && !torTripped) {
      setLatched(true);
    }
  };

  const handlePressStop = () => {
    setLatched(false);
  };

  const handleResetDol = () => {
    setIsolatorOn(true);
    setSupplyOk(true);
    setTorTripped(false);
    setLatched(false);
  };

  // PAGE 1: 3 Control Types Comparison (Manual, Separa Auto, Auto)
  if (page === 1) {
    return (
      <div className="h-full flex flex-col gap-3.5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              <span className="font-mono font-semibold text-teal-600 dark:text-teal-400">
                Topik 2 · Modul 02
              </span>
              <span aria-hidden="true">·</span>
              <span>Objektif 2.2 · Rujukan Halaman 15 – 18</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              3 Jenis Kawalan Motor (Manual, Separa Automatik &amp; Automatik)
            </h1>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            {T2_CONTROL_TYPES.map((ct) => (
              <button
                key={ct.id}
                type="button"
                onClick={() => setSelectedTypeId(ct.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                  ct.id === activeType.id
                    ? 'bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {ct.number}. {ct.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch flex-1 min-h-0">
          <div className="xl:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-3">
            <div className="space-y-3">
              <div className="pb-2.5 border-b border-slate-200 dark:border-slate-800">
                <div className="text-xs font-mono font-bold text-teal-700 dark:text-teal-400">
                  {activeType.pageRef} · {activeType.humanRole}
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 mt-0.5">
                  {activeType.title}
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                {activeType.summary}
              </p>

              <div className="space-y-1.5">
                {activeType.points.map((pt, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-snug"
                  >
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2.5 border-t border-slate-200 dark:border-slate-800">
                <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 space-y-1">
                  <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Kelebihan
                  </div>
                  <ul className="space-y-0.5 text-xs text-emerald-950 dark:text-emerald-100">
                    {activeType.advantages.map((adv, i) => (
                      <li key={i}>• {adv}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 space-y-1">
                  <div className="text-xs font-bold text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                    <XCircle className="w-3.5 h-3.5" />
                    Kelemahan / Had
                  </div>
                  <ul className="space-y-0.5 text-xs text-rose-950 dark:text-rose-100">
                    {activeType.limitations.map((lim, i) => (
                      <li key={i}>• {lim}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <strong className="text-slate-900 dark:text-slate-100">
                  Contoh Penggunaan:{' '}
                </strong>
                {activeType.examples.join(' · ')}
              </div>
            </div>
          </div>

          <div className="xl:col-span-5 flex flex-col justify-center">
            <PdfFigure
              src={activeType.diagramUrl}
              alt={activeType.diagramCaption}
              caption={activeType.diagramCaption}
              pageRef={activeType.pageRef}
              aspectClass="max-h-[420px]"
            />
          </div>
        </div>
      </div>
    );
  }

  // PAGE 2: Interactive Control Circuit Simulator (DOL & Float Switch)
  return (
    <div className="h-full flex flex-col gap-3.5">
      <div className="flex flex-wrap items-end justify-between gap-2 shrink-0">
        <div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <span className="font-mono font-semibold text-teal-600 dark:text-teal-400">
              Topik 2 · Modul 02
            </span>
            <span aria-hidden="true">·</span>
            <span>Simulator Masa Nyata (Hal. 17, 18 &amp; 30)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            Simulator Litar Kawalan Motor Masa Nyata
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

          <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setSimTab('dol')}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                simTab === 'dol'
                  ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Separa Automatik (DOL)
            </button>
            <button
              type="button"
              onClick={() => setSimTab('float')}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                simTab === 'float'
                  ? 'bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Automatik (Suis Apung)
            </button>
          </div>
        </div>
      </div>

      <section className="flex-1 min-h-0 flex flex-col">
        {simTab === 'dol' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch flex-1 min-h-0">
            {/* Left DOL Stage */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800 text-sm">
                <span className="font-bold text-indigo-700 dark:text-indigo-400">
                  Litar Kawalan DOL (Penyentuh C + Pemegang 13-14 + TOR)
                </span>
                <span
                  className={`font-mono font-bold ${
                    dolMotorRunning
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : torTripped
                        ? 'text-rose-700 dark:text-rose-400'
                        : 'text-slate-500'
                  }`}
                >
                  {dolMotorRunning ? 'MOTOR BERJALAN' : torTripped ? 'TOR TERPELANTIK' : 'MOTOR BERHENTI'}
                </span>
              </div>

              {viewMode === '3d' ? (
                <ControlPanel3D
                  mode="dol"
                  powerOn={isolatorOn && supplyOk}
                  coilActive={dolMotorRunning}
                  motorRunning={dolMotorRunning}
                  torTripped={torTripped}
                  onFallback2D={() => setViewMode('2d')}
                />
              ) : (
              <svg
                viewBox="0 0 540 285"
                className="w-full h-auto"
                role="img"
                aria-label="Simulator litar kawalan separa automatik DOL"
              >
                {/* Live Rail L and Neutral Rail N */}
                <line x1="32" y1="36" x2="345" y2="36" className={isolatorOn && supplyOk ? 'stroke-rose-600' : 'stroke-slate-400'} strokeWidth="3" />
                <text x="18" y="40" className="fill-rose-600 font-mono text-xs font-bold">L</text>
                <line x1="32" y1="252" x2="345" y2="252" className="stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="3" />
                <text x="18" y="256" className="fill-indigo-600 dark:fill-indigo-400 font-mono text-xs font-bold">N</text>

                {/* Isolator / MCB */}
                <rect x="52" y="24" width="60" height="24" rx="6" className={isolatorOn ? 'fill-emerald-600' : 'fill-slate-400'} />
                <text x="82" y="40" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">
                  {isolatorOn ? 'MCB ON' : 'MCB OFF'}
                </text>

                {/* TOR NC 95-96 */}
                <line x1="150" y1="36" x2="150" y2="70" className={isolatorOn && supplyOk ? 'stroke-rose-600' : 'stroke-slate-400'} strokeWidth="2.5" />
                <circle cx="150" cy="74" r="4" className="fill-white dark:fill-slate-900 stroke-slate-700 dark:stroke-slate-300" strokeWidth="2" />
                <line
                  x1="150"
                  y1="78"
                  x2={torTripped ? '166' : '150'}
                  y2={torTripped ? '98' : '102'}
                  className={torTripped ? 'stroke-rose-600' : 'stroke-emerald-600'}
                  strokeWidth="3"
                />
                <circle cx="150" cy="106" r="4" className="fill-white dark:fill-slate-900 stroke-slate-700 dark:stroke-slate-300" strokeWidth="2" />
                <text x="104" y="92" textAnchor="end" className="fill-slate-700 dark:fill-slate-300 font-mono text-[10px] font-bold">
                  TOR 95-96
                </text>
                <text x="104" y="105" textAnchor="end" className={`font-mono text-[10px] font-bold ${torTripped ? 'fill-rose-600' : 'fill-emerald-600'}`}>
                  {torTripped ? 'TERBUKA' : 'NC TUTUP'}
                </text>

                {/* Stop Push Button (NC) */}
                <line x1="150" y1="110" x2="150" y2="128" stroke="currentColor" strokeWidth="2.2" />
                <rect x="134" y="128" width="32" height="22" rx="5" className="fill-rose-100 dark:fill-rose-950 stroke-rose-600" strokeWidth="2" />
                <text x="150" y="143" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 font-mono text-[10px] font-bold">HENTI</text>

                {/* Parallel Branch: Start Button (NO) & Contactor Holding 13-14 */}
                <line x1="150" y1="150" x2="150" y2="170" stroke="currentColor" strokeWidth="2.2" />
                <line x1="150" y1="164" x2="245" y2="164" stroke="currentColor" strokeWidth="2" />
                {/* Start PB */}
                <rect x="130" y="170" width="40" height="22" rx="5" className="fill-emerald-100 dark:fill-emerald-950 stroke-emerald-600" strokeWidth="2" />
                <text x="150" y="185" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[10px] font-bold">HIDUP</text>
                <line x1="150" y1="192" x2="150" y2="210" stroke="currentColor" strokeWidth="2.2" />

                {/* Holding Contact 13-14 */}
                <line x1="245" y1="164" x2="245" y2="172" stroke="currentColor" strokeWidth="2" />
                <line x1="234" y1="176" x2="256" y2="176" className={latched ? 'stroke-emerald-600' : 'stroke-slate-400'} strokeWidth="2.5" />
                <line x1="234" y1="188" x2="256" y2="188" className={latched ? 'stroke-emerald-600' : 'stroke-slate-400'} strokeWidth="2.5" />
                {latched && <line x1="245" y1="176" x2="245" y2="188" className="stroke-emerald-600" strokeWidth="3.5" />}
                <text x="295" y="180" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 font-mono text-[10px] font-bold">13-14 (C)</text>
                <text x="295" y="193" textAnchor="middle" className={`font-mono text-[10px] font-bold ${latched ? 'fill-emerald-600' : 'fill-slate-400'}`}>
                  {latched ? 'PEGANG' : 'TERBUKA'}
                </text>
                <line x1="245" y1="192" x2="245" y2="205" stroke="currentColor" strokeWidth="2" />
                <line x1="150" y1="205" x2="245" y2="205" stroke="currentColor" strokeWidth="2" />

                {/* Contactor Coil A1-A2 */}
                <circle
                  cx="150"
                  cy="228"
                  r="17"
                  className={
                    dolMotorRunning
                      ? 'fill-indigo-600 stroke-indigo-800'
                      : 'fill-slate-100 dark:fill-slate-800 stroke-slate-500'
                  }
                  strokeWidth="2.5"
                />
                <text
                  x="150"
                  y="233"
                  textAnchor="middle"
                  className={`font-mono text-xs font-bold ${dolMotorRunning ? 'fill-white' : 'fill-slate-700 dark:fill-slate-200'}`}
                >
                  C
                </text>
                <text x="184" y="232" className="fill-slate-500 dark:fill-slate-400 font-mono text-[10px]">
                  A1–A2 ({dolMotorRunning ? 'BERTENAGA' : 'MATI'})
                </text>
                <line x1="150" y1="245" x2="150" y2="252" stroke="currentColor" strokeWidth="2.2" />

                {/* Right Side: Live Motor Visualization */}
                <g transform="translate(442, 142)">
                  <circle cx="0" cy="0" r="68" className="fill-slate-100 dark:fill-slate-950 stroke-slate-400 dark:stroke-slate-600" strokeWidth="3" />
                  <g transform={`rotate(${rotorAngle})`}>
                    <circle cx="0" cy="0" r="46" className={dolMotorRunning ? 'fill-teal-50 dark:fill-teal-950/60 stroke-teal-600' : 'fill-slate-200 dark:fill-slate-800 stroke-slate-500'} strokeWidth="2.5" />
                    <line x1="0" y1="-44" x2="0" y2="44" className={dolMotorRunning ? 'stroke-indigo-600 dark:stroke-indigo-400' : 'stroke-slate-500'} strokeWidth="4" strokeLinecap="round" />
                    <line x1="-44" y1="0" x2="44" y2="0" className={dolMotorRunning ? 'stroke-teal-600 dark:stroke-teal-400' : 'stroke-slate-400'} strokeWidth="3" strokeLinecap="round" />
                    <circle cx="0" cy="0" r="10" className="fill-slate-700 dark:fill-slate-200" />
                  </g>
                  <text x="0" y="92" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 font-mono text-xs font-bold">
                    MOTOR 1 FASA
                  </text>
                </g>
              </svg>
              )}

              <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
                {torTripped ? (
                  <span>
                    <strong>Perlindungan Beban Lampau Aktif:</strong> TOR terpelantik membuka sesentuh <span className="font-mono font-bold">95-96</span>. Tekan <strong>Reset TOR</strong> sebelum menekan Punat Hidup semula.
                  </span>
                ) : !supplyOk ? (
                  <span>
                    <strong>Ujian Tanpa Voltan:</strong> Bekalan elektrik terputus menyebabkan gegelung <strong>C</strong> nyah-tenaga & sesentuh <strong>13-14</strong> terbuka. Cuba pulihkan bekalan — perhatikan motor <strong>tidak hidup sendiri</strong>!
                  </span>
                ) : !isolatorOn ? (
                  <span>
                    <strong>Pemencilan Terbuka:</strong> Suis Pemencil / MCB dimatikan bagi kerja penyelenggaraan yang selamat.
                  </span>
                ) : dolMotorRunning ? (
                  <span>
                    <strong>Kendalian Mantap:</strong> Gegelung penyentuh <strong>C</strong> bertenaga dan terkunci melalui sesentuh pemegang <strong>13-14</strong> walaupun Punat Hidup telah dilepaskan.
                  </span>
                ) : (
                  <span>
                    <strong>Sedia Dihidupkan:</strong> Bekalan tersedia. Tekan <strong>Punat Tekan HIDUP (NO)</strong> di sebelah kanan untuk menghidupkan motor.
                  </span>
                )}
              </div>
            </div>

            {/* Right DOL Control Panel */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  Panel Kawalan Operator & Ujian Keselamatan
                </div>

                {/* Push Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handlePressStart}
                    disabled={!isolatorOn || !supplyOk || torTripped}
                    className="py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-sm sm:text-base font-bold interactive-transition cursor-pointer"
                  >
                    HIDUP (NO)
                  </button>
                  <button
                    type="button"
                    onClick={handlePressStop}
                    className="py-3.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm sm:text-base font-bold interactive-transition cursor-pointer"
                  >
                    HENTI (NC)
                  </button>
                </div>

                {/* Isolator Switch */}
                <button
                  type="button"
                  onClick={() => setIsolatorOn((v) => !v)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-sm font-bold interactive-transition cursor-pointer ${
                    isolatorOn
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
                      : 'bg-slate-100 dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Power className="w-4 h-4" />
                    Suis Pemencilan / MCB
                  </span>
                  <span className="font-mono">{isolatorOn ? 'ON' : 'OFF'}</span>
                </button>

                {/* Simulate Power Cut (No-Volt Test) */}
                <button
                  type="button"
                  onClick={() => setSupplyOk((v) => !v)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-sm font-bold interactive-transition cursor-pointer ${
                    supplyOk
                      ? 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-amber-400'
                      : 'bg-amber-50 dark:bg-amber-950/50 border-amber-400 text-amber-900 dark:text-amber-200'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    {supplyOk ? 'Simulasi Gangguan Bekalan' : 'Pulihkan Bekalan (Uji Tanpa Voltan)'}
                  </span>
                  <span className="font-mono text-xs">{supplyOk ? '240V' : '0V'}</span>
                </button>

                {/* TOR Overload Trip Test */}
                <button
                  type="button"
                  onClick={() => setTorTripped((v) => !v)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-sm font-bold interactive-transition cursor-pointer ${
                    torTripped
                      ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-400 text-rose-900 dark:text-rose-200'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-rose-400'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    {torTripped ? 'Reset TOR (95-96 Tutup Semula)' : 'Uji Beban Lampau (TOR Trip)'}
                  </span>
                  <span className="font-mono text-xs">{torTripped ? 'TRIP' : 'NORMAL'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleResetDol}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:border-indigo-400 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Set Semula Simulator
              </button>
            </div>
          </div>
        ) : (
          /* AUTOMATIC FLOAT SWITCH SIMULATOR */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800 text-sm">
                <span className="font-bold text-teal-700 dark:text-teal-400">
                  Kawalan Automatik Tangki Air (Suis Apung + Penyentuh)
                </span>
                <span className={`font-mono font-bold ${floatPumpRunning ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500'}`}>
                  {floatPumpRunning ? 'PAM HIDUP AUTO' : 'PAM BERHENTI AUTO'}
                </span>
              </div>

              {viewMode === '3d' ? (
                <ControlPanel3D
                  mode="float"
                  powerOn={autoPowerOn}
                  coilActive={floatPumpRunning}
                  motorRunning={floatPumpRunning}
                  waterPct={upperTankPct}
                  lowerTankHasWater={lowerTankHasWater}
                  onFallback2D={() => setViewMode('2d')}
                />
              ) : (
              <svg viewBox="0 0 540 260" className="w-full h-auto" role="img" aria-label="Simulator kawalan automatik suis apung tangki air">
                {/* Upper Tank */}
                <rect x="46" y="34" width="146" height="172" rx="12" className="fill-slate-100 dark:fill-slate-950 stroke-slate-500" strokeWidth="3" />
                {/* Water Level Fill */}
                <rect
                  x="49"
                  y={203 - (upperTankPct / 100) * 164}
                  width="140"
                  height={(upperTankPct / 100) * 164}
                  rx="8"
                  className="fill-sky-400/80 dark:fill-sky-500/60"
                />
                {/* Float Bobber */}
                <rect
                  x="100"
                  y={Math.max(44, 190 - (upperTankPct / 100) * 150)}
                  width="38"
                  height="18"
                  rx="6"
                  className={autoFilling ? 'fill-amber-500 stroke-amber-900' : 'fill-emerald-500 stroke-emerald-900'}
                  strokeWidth="2"
                />
                <text x="119" y="24" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 font-mono text-xs font-bold">
                  TANGKI ATAS ({upperTankPct}%)
                </text>
                <text x="119" y="226" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 font-mono text-[11px] font-bold">
                  Suis Apung: {autoFilling ? 'TERTUTUP (ISI)' : 'TERBUKA (PENUH)'}
                </text>

                {/* Pipe from Pump to Tank */}
                <polyline
                  points="360,152 250,152 250,58 192,58"
                  fill="none"
                  className={floatPumpRunning ? 'stroke-sky-500' : 'stroke-slate-300 dark:stroke-slate-700'}
                  strokeWidth="8"
                  strokeLinejoin="round"
                />

                {/* Contactor Box */}
                <rect x="278" y="36" width="110" height="58" rx="10" className={floatPumpRunning ? 'fill-indigo-600' : 'fill-slate-200 dark:fill-slate-800'} />
                <text x="333" y="61" textAnchor="middle" className={`font-mono text-xs font-bold ${floatPumpRunning ? 'fill-white' : 'fill-slate-700 dark:fill-slate-300'}`}>
                  PENYENTUH C
                </text>
                <text x="333" y="79" textAnchor="middle" className={`font-mono text-[10px] ${floatPumpRunning ? 'fill-indigo-100' : 'fill-slate-500'}`}>
                  {floatPumpRunning ? 'BERTENAGA' : 'NYAH-TENAGA'}
                </text>

                {/* Water Pump Rotor */}
                <g transform="translate(428, 152)">
                  <circle cx="0" cy="0" r="52" className="fill-slate-100 dark:fill-slate-950 stroke-slate-500" strokeWidth="3" />
                  <g transform={`rotate(${rotorAngle})`}>
                    <circle cx="0" cy="0" r="34" className={floatPumpRunning ? 'fill-sky-100 dark:fill-sky-950 stroke-sky-600' : 'fill-slate-200 dark:fill-slate-800 stroke-slate-500'} strokeWidth="2.5" />
                    <line x1="0" y1="-30" x2="0" y2="30" className={floatPumpRunning ? 'stroke-sky-600' : 'stroke-slate-500'} strokeWidth="4" strokeLinecap="round" />
                    <line x1="-30" y1="0" x2="30" y2="0" className={floatPumpRunning ? 'stroke-teal-600' : 'stroke-slate-400'} strokeWidth="4" strokeLinecap="round" />
                  </g>
                  <text x="0" y="74" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 font-mono text-xs font-bold">
                    PAM AIR
                  </text>
                </g>
              </svg>
              )}

              <div className="p-4 rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900 text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
                {!autoPowerOn ? (
                  <span><strong>Bekalan Utama Mati:</strong> Hidupkan MCB utama untuk membenarkan sistem automatik beroperasi.</span>
                ) : !lowerTankHasWater ? (
                  <span><strong>Tangki Bawah Kering:</strong> Suis apung bawah membuka litar untuk melindungi pam air daripada kerosakan.</span>
                ) : floatPumpRunning ? (
                  <span><strong>Pam Sedang Mengisi Automatik:</strong> Paras air ≤ 35% menyebabkan suis apung menutup gegelung penyentuh C. Pam akan berhenti sendiri apabila mencecah ≥ 90%.</span>
                ) : (
                  <span><strong>Tangki Penuh (≥ 90%):</strong> Suis apung terbuka secara automatik dan mematikan pam air tanpa perlu sentuhan manusia.</span>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="tank-slider" className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <Droplets className="w-4 h-4 text-sky-600" />
                      Laras Paras Air Tangki Atas
                    </label>
                    <span className="font-mono text-base font-bold tabular-nums text-teal-700 dark:text-teal-400">
                      {upperTankPct}%
                    </span>
                  </div>
                  <input
                    id="tank-slider"
                    type="range"
                    min={10}
                    max={100}
                    step={5}
                    value={upperTankPct}
                    onChange={(e) => setUpperTankPct(Number(e.target.value))}
                    className="w-full accent-teal-600 cursor-pointer h-2.5"
                  />
                  <div className="flex justify-between text-xs font-mono text-slate-500 mt-1.5">
                    <span>10% (Pam Hidup ≤ 35%)</span>
                    <span>100% (Henti ≥ 90%)</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setLowerTankHasWater((v) => !v)}
                  className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl border text-sm font-bold interactive-transition cursor-pointer ${
                    lowerTankHasWater
                      ? 'bg-sky-50 dark:bg-sky-950/40 border-sky-300 dark:border-sky-800 text-sky-900 dark:text-sky-200'
                      : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                  }`}
                >
                  <span>Status Air Tangki Bawah</span>
                  <span className="font-mono">{lowerTankHasWater ? 'ADA AIR' : 'KOSONG'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAutoPowerOn((v) => !v)}
                  className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl border text-sm font-bold interactive-transition cursor-pointer ${
                    autoPowerOn
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
                      : 'bg-slate-100 dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span>Bekalan Utama (MCB)</span>
                  <span className="font-mono">{autoPowerOn ? 'ON' : 'OFF'}</span>
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Rujuk Halaman 18 & 30: Kawalan automatik menggunakan alat pengesan seperti <strong>suis apung</strong> bagi tugas jangka masa panjang dan berterusan.
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
