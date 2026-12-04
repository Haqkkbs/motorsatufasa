import React, { useEffect, useRef, useState } from 'react';
import {
  Power,
  RotateCw,
  RotateCcw,
  RefreshCw,
  HelpCircle,
  PlayCircle,
  Box,
  Layers,
} from 'lucide-react';
import { YouTubeVideoCard } from './YouTubeVideoCard';
import { StudentFaqSection, StudentFaqItem } from './StudentFaqSection';
import { SlideModal } from './SlideModal';
import { InductionSim3D } from './CircuitLab3D';

const MODULE2_FAQS: StudentFaqItem[] = [
  {
    question:
      'Suis empar tu maksudnya bila motor dah laju lebih 75% dia tak bersambung? Fungsi dia apa sebenarnya?',
    shortAnswer:
      'Ya, betul! Bila motor dah laju lebih 75%, suis empar akan TERBUKA (tak bersambung) untuk matikan belitan pemula.',
    explanation:
      'Fungsi sebenar suis empar ialah sebagai suis automatik yang hidupkan belitan pemula masa motor baru nak start sahaja, dan terus putuskan (matikan) belitan pemula bila motor sudah laju. Kenapa kena putuskan? Sebab wayar belitan pemula nipis — kalau elektrik terus mengalir lepas motor laju, ia cepat panas dan boleh hangus terbakar! Lepas 75% kelajuan, motor sudah boleh berpusing sendiri guna belitan larian (utama) sahaja.',
    analogy:
      'Sama macam butang starter motosikal atau kereta. Kita tekan starter sekejap saja masa nak hidupkan enjin. Bila enjin dah hidup dan laju, kita kena lepaskan (putuskan) starter — kalau terus tekan, starter akan rosak terbakar!',
  },
  {
    question:
      'Kenapa dalam nota kata suis "TERTUTUP" tu bersambung, padahal dekat rumah "tutup suis" maksudnya padam?',
    shortAnswer:
      'Dalam ilmu elektrik, "Tertutup (Closed)" = jambatan bersambung (arus jalan), "Terbuka (Open)" = jambatan terputus (arus berhenti).',
    explanation:
      'Ini perkara paling ramai pelajar keliru! Bahasa harian di rumah lain dengan bahasa kejuruteraan elektrik. Bayangkan sesentuh suis macam jambatan angkat: bila jambatan TERTUTUP (rapat), kereta (elektrik) boleh lalu. Bila jambatan TERBUKA (terangkat), ada jurang udara jadi elektrik tak boleh lalu.',
    analogy:
      'Ingat formula senang ni: TERTUTUP = RAPAT (Bersambung / ON), TERBUKA = RENGGANG (Tak Bersambung / OFF).',
  },
  {
    question: 'Apa jadi kalau suis empar rosak dan melekat (tak nak buka lepas 75% laju)?',
    shortAnswer:
      'Belitan pemula akan panas melampau, keluar bau hangit dan motor boleh terbakar.',
    explanation:
      'Kalau suis empar sangkut dalam keadaan bersambung, arus elektrik akan terus mengalir masuk ke belitan pemula walaupun motor sudah laju. Lama-kelamaan penebat wayar cair, arus naik tinggi, dan pemutus litar (MCB/TOR) akan terpelantik (trip) atau motor terus rosak.',
    analogy:
      'Macam kita kayuh basikal laju di jalan rata tapi masih guna gear paling ringan tanpa tukar — kaki (belitan pemula) akan cepat penat dan rosak.',
  },
  {
    question:
      'Macam mana nak tukar arah pusingan motor 1 fasa (dari ikut jam jadi lawan jam)?',
    shortAnswer:
      'Tukar punca wayar pada SALAH SATU belitan sahaja (belitan pemula ATAU belitan larian) — jangan tukar kedua-duanya sekali!',
    explanation:
      'Arah pusingan motor 1 fasa ditentukan oleh hubungan antara belitan pemula dengan belitan larian. Jika kita terbalikkan punca wayar belitan pemula sahaja, medan magnet mula berpusing arah bertentangan. Tetapi jika kita terbalikkan kedua-dua belitan serentak (atau terbalikkan plug 240V di soket), arah pusingan motor tetap SAMA sahaja.',
    analogy:
      'Cuba tekan butang "Songsang (CCW)" pada simulator — perhatikan hanya tanda P+ dan P− pada belitan pemula yang bertukar tempat.',
  },
];

interface Module2SimulatorProps {
  page?: 1 | 2;
}

type SimMode = 'aruhan' | 'segerak';

export const Module2Simulator: React.FC<Module2SimulatorProps> = ({ page = 1 }) => {
  const [simMode, setSimMode] = useState<SimMode>('aruhan');
  const [powerOn, setPowerOn] = useState<boolean>(true);
  const [speedPct, setSpeedPct] = useState<number>(45);
  const [startWindingReversed, setStartWindingReversed] = useState<boolean>(false);
  const [angle, setAngle] = useState<number>(0);
  const [fieldAngle, setFieldAngle] = useState<number>(0);

  const [faqOpen, setFaqOpen] = useState<boolean>(false);
  const [activeVideo, setActiveVideo] = useState<'segerak' | 'aruhan' | null>(null);
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');

  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const centrifugalSwitchClosed = speedPct < 75;
  const startWindingActive = powerOn && simMode === 'aruhan' && centrifugalSwitchClosed;
  const runWindingActive = powerOn;

  const nsRpm = 1500;
  const actualRpm = !powerOn
    ? 0
    : simMode === 'segerak'
      ? speedPct >= 85
        ? nsRpm
        : Math.round((speedPct / 100) * nsRpm)
      : Math.round((speedPct / 100) * 1440);

  const directionSign = startWindingReversed ? -1 : 1;

  useEffect(() => {
    if (page !== 2) return;
    const animate = (time: number) => {
      if (lastTimeRef.current !== null) {
        const dt = Math.min((time - lastTimeRef.current) / 1000, 0.05);
        if (powerOn) {
          const fieldStep = 140 * dt * directionSign;
          setFieldAngle((prev) => (prev + fieldStep + 360) % 360);

          const effectiveRatio =
            simMode === 'segerak'
              ? speedPct >= 85
                ? 1
                : speedPct / 100
              : (speedPct / 100) * 0.96;
          const rotorStep = 140 * effectiveRatio * dt * directionSign;
          setAngle((prev) => (prev + rotorStep + 360) % 360);
        }
      }
      lastTimeRef.current = time;
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      lastTimeRef.current = null;
    };
  }, [page, powerOn, speedPct, directionSign, simMode]);

  const handleReset = () => {
    setSimMode('aruhan');
    setPowerOn(true);
    setSpeedPct(45);
    setStartWindingReversed(false);
  };

  const modals = (
    <>
      <SlideModal
        open={faqOpen}
        onClose={() => setFaqOpen(false)}
        title="Soalan Yang Selalu Pelajar Tanya (Suis Empar & Prinsip)"
        subtitle="Jawapan ringkas dengan contoh seharian."
        maxWidthClass="max-w-4xl"
      >
        <StudentFaqSection items={MODULE2_FAQS} accent="indigo" />
      </SlideModal>

      <SlideModal
        open={activeVideo !== null}
        onClose={() => setActiveVideo(null)}
        title={
          activeVideo === 'segerak'
            ? 'Video Rujukan: Prinsip Motor Segerak (Synchronous)'
            : 'Video Rujukan: Cara Kerja Motor Aruhan Satu Fasa'
        }
        subtitle="Tonton animasi visual untuk faham dengan lebih cepat."
        maxWidthClass="max-w-4xl"
      >
        {activeVideo === 'segerak' && (
          <YouTubeVideoCard
            videoId="Vk2jDXxZIhs"
            title="Prinsip Motor Segerak (Synchronous Motor)"
            subtitle="Animasi asas bagaimana pemutar terkunci segerak bersama medan magnet pemegun"
          />
        )}
        {activeVideo === 'aruhan' && (
          <YouTubeVideoCard
            videoId="awrUxv7B-a8"
            title="Cara Kerja Motor Aruhan Satu Fasa"
            subtitle="Penerangan visual medan magnet satu fasa, belitan pemula & peranan kapasitor"
          />
        )}
      </SlideModal>
    </>
  );

  // PAGE 1: Two Core Concepts (Segerak vs Aruhan) + Video Popups
  if (page === 1) {
    return (
      <div className="h-full flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
                Modul 02
              </span>
              <span aria-hidden="true">·</span>
              <span>Objektif 1.2 · Rujukan Halaman 13 & 14</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Prinsip Kendalian: Konsep Segerak vs Konsep Aruhan
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setFaqOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/40 text-xs sm:text-sm font-semibold text-indigo-700 dark:text-indigo-300 hover:border-indigo-400 interactive-transition cursor-pointer whitespace-nowrap"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Soalan Pelajar (Suis Empar)</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 flex-1">
          <div className="rounded-2xl border border-indigo-200/80 dark:border-indigo-900/70 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="text-sm font-mono font-semibold text-indigo-700 dark:text-indigo-400">
                Konsep 1 · Halaman 13
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                Konsep Segerak (Synchronous)
              </h2>
              <ul className="space-y-3 text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                <li>
                  • Kelajuannya <strong>sentiasa tetap (malar)</strong> walaupun
                  beban berubah (<span className="font-mono font-semibold">Ns = Nr</span>).
                </li>
                <li>
                  • <strong>Tidak boleh mula sendiri</strong> — perlukan bantuan
                  pemutar awal supaya hampir sama laju sebelum ia terkunci pusing.
                </li>
                <li>
                  • Ada <strong>Pemegun</strong> (medan magnet berputar) dan{' '}
                  <strong>Pemutar</strong> (magnet tetap yang ikut rapat pusingan
                  medan).
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => setActiveVideo('segerak')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm sm:text-base font-semibold interactive-transition cursor-pointer whitespace-nowrap"
            >
              <PlayCircle className="w-5 h-5" />
              <span>Tonton Video YouTube: Motor Segerak (Popup)</span>
            </button>
          </div>

          <div className="rounded-2xl border border-teal-200/80 dark:border-teal-900/70 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="text-sm font-mono font-semibold text-teal-700 dark:text-teal-400">
                Konsep 2 · Halaman 14
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                Konsep Aruhan (Induction)
              </h2>
              <ul className="space-y-3 text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                <li>
                  • Motor paling biasa digunakan — rotor berpusing hasil{' '}
                  <strong>tarikan magnet (aruhan)</strong> tanpa perlu sambungan
                  wayar terus ke rotor.
                </li>
                <li>
                  • Pemegun (stator) hasilkan medan magnet yang menarik pemutar
                  (rotor) supaya ikut berpusing.
                </li>
                <li>
                  • Guna <strong>belitan pemula</strong> untuk tolak mula, dan{' '}
                  <strong>suis empar</strong> akan putuskannya bila motor dah laju
                  75% supaya tak panas.
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => setActiveVideo('aruhan')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm sm:text-base font-semibold interactive-transition cursor-pointer whitespace-nowrap"
            >
              <PlayCircle className="w-5 h-5" />
              <span>Tonton Video YouTube: Motor Aruhan (Popup)</span>
            </button>
          </div>
        </div>

        {modals}
      </div>
    );
  }

  // PAGE 2: Interactive Suis Empar & Direction Simulator
  return (
    <div className="h-full flex flex-col gap-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
              Modul 02
            </span>
            <span aria-hidden="true">·</span>
            <span>Simulator Masa Nyata (Hal. 9 & 23)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            Simulator Interaktif Suis Empar & Arah Putaran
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
            onClick={() => setFaqOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/40 text-xs sm:text-sm font-semibold text-indigo-700 dark:text-indigo-300 hover:border-indigo-400 interactive-transition cursor-pointer whitespace-nowrap"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Soalan Pelajar</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400 interactive-transition cursor-pointer whitespace-nowrap shrink-0"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Set Semula</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch flex-1 min-h-0">
        {/* Left Stage */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800 text-xs sm:text-sm">
            <span className="font-bold text-indigo-700 dark:text-indigo-400">
              {simMode === 'aruhan'
                ? 'Mod Aruhan Fasa Belah (240V / 50Hz)'
                : 'Mod Segerak (Ns = Nr)'}
            </span>
            <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
              Arah:{' '}
              {powerOn
                ? startWindingReversed
                  ? 'Lawan Jam (CCW)'
                  : 'Ikut Jam (CW)'
                : 'Pegun'}
            </span>
          </div>

          <div className="flex-1 flex items-center justify-center min-h-0">
            {viewMode === '3d' ? (
              <InductionSim3D
                simMode={simMode}
                powerOn={powerOn}
                speedPct={speedPct}
                startWindingReversed={startWindingReversed}
                centrifugalSwitchClosed={centrifugalSwitchClosed}
                onFallback2D={() => setViewMode('2d')}
              />
            ) : (
            <svg
              viewBox="0 0 540 310"
              className="w-full max-h-[300px] h-auto"
              role="img"
              aria-label="Visualisasi animasi medan magnet berputar, rotor dan suis empar"
            >
              <g transform="translate(155, 155)">
                <circle
                  cx="0"
                  cy="0"
                  r="116"
                  className="fill-slate-100 dark:fill-slate-950 stroke-slate-400 dark:stroke-slate-600"
                  strokeWidth="3"
                />

                <rect
                  x="-30"
                  y="-108"
                  width="60"
                  height="26"
                  rx="6"
                  className={
                    runWindingActive
                      ? 'fill-indigo-600 dark:fill-indigo-500'
                      : 'fill-slate-300 dark:fill-slate-700'
                  }
                />
                <rect
                  x="-30"
                  y="82"
                  width="60"
                  height="26"
                  rx="6"
                  className={
                    runWindingActive
                      ? 'fill-indigo-600 dark:fill-indigo-500'
                      : 'fill-slate-300 dark:fill-slate-700'
                  }
                />
                <text
                  x="0"
                  y="-91"
                  textAnchor="middle"
                  className="fill-white text-[11px] font-bold"
                >
                  Larian
                </text>
                <text
                  x="0"
                  y="99"
                  textAnchor="middle"
                  className="fill-white text-[11px] font-bold"
                >
                  Larian
                </text>

                <rect
                  x="-108"
                  y="-26"
                  width="24"
                  height="52"
                  rx="6"
                  className={
                    startWindingActive
                      ? 'fill-amber-500'
                      : 'fill-slate-300 dark:fill-slate-700'
                  }
                />
                <rect
                  x="84"
                  y="-26"
                  width="24"
                  height="52"
                  rx="6"
                  className={
                    startWindingActive
                      ? 'fill-amber-500'
                      : 'fill-slate-300 dark:fill-slate-700'
                  }
                />
                <text
                  x="-96"
                  y="4"
                  textAnchor="middle"
                  className="fill-white text-[10px] font-bold"
                >
                  {startWindingReversed ? 'P−' : 'P+'}
                </text>
                <text
                  x="96"
                  y="4"
                  textAnchor="middle"
                  className="fill-white text-[10px] font-bold"
                >
                  {startWindingReversed ? 'P+' : 'P−'}
                </text>

                <g transform={`rotate(${fieldAngle})`}>
                  <circle
                    cx="0"
                    cy="0"
                    r="74"
                    fill="none"
                    className={
                      powerOn
                        ? 'stroke-teal-500 dark:stroke-teal-400'
                        : 'stroke-slate-300 dark:stroke-slate-700'
                    }
                    strokeWidth="2.8"
                    strokeDasharray="10 6"
                  />
                  {powerOn && (
                    <>
                      <circle
                        cx="0"
                        cy="-74"
                        r="10"
                        className="fill-indigo-600 dark:fill-indigo-400"
                      />
                      <text
                        x="0"
                        y="-70"
                        textAnchor="middle"
                        className="fill-white dark:fill-slate-950 font-mono text-[11px] font-bold"
                      >
                        N
                      </text>
                      <circle
                        cx="0"
                        cy="74"
                        r="10"
                        className="fill-rose-600 dark:fill-rose-400"
                      />
                      <text
                        x="0"
                        y="78"
                        textAnchor="middle"
                        className="fill-white dark:fill-slate-950 font-mono text-[11px] font-bold"
                      >
                        S
                      </text>
                    </>
                  )}
                </g>

                <g transform={`rotate(${angle})`}>
                  <circle
                    cx="0"
                    cy="0"
                    r="54"
                    className="fill-slate-200 dark:fill-slate-800 stroke-slate-600 dark:stroke-slate-400"
                    strokeWidth="2.5"
                  />
                  {simMode === 'aruhan' ? (
                    <>
                      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
                        (deg) => {
                          const rad = (deg * Math.PI) / 180;
                          return (
                            <circle
                              key={deg}
                              cx={Math.cos(rad) * 42}
                              cy={Math.sin(rad) * 42}
                              r="4"
                              className="fill-amber-600 dark:fill-amber-400"
                            />
                          );
                        }
                      )}
                      <line
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="-40"
                        className="stroke-indigo-700 dark:stroke-indigo-300"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                    </>
                  ) : (
                    <>
                      <rect
                        x="-26"
                        y="-34"
                        width="52"
                        height="34"
                        rx="5"
                        className="fill-rose-600/90"
                      />
                      <rect
                        x="-26"
                        y="0"
                        width="52"
                        height="34"
                        rx="5"
                        className="fill-indigo-600/90"
                      />
                      <text
                        x="0"
                        y="-12"
                        textAnchor="middle"
                        className="fill-white font-mono text-xs font-bold"
                      >
                        S
                      </text>
                      <text
                        x="0"
                        y="21"
                        textAnchor="middle"
                        className="fill-white font-mono text-xs font-bold"
                      >
                        N
                      </text>
                    </>
                  )}
                  <circle
                    cx="0"
                    cy="0"
                    r="11"
                    className="fill-slate-700 dark:fill-slate-200"
                  />
                </g>
              </g>

              <g transform="translate(306, 26)">
                <rect
                  x="0"
                  y="0"
                  width="218"
                  height="258"
                  rx="14"
                  className="fill-slate-50 dark:fill-slate-950 stroke-slate-200 dark:stroke-slate-800"
                  strokeWidth="1.5"
                />
                <text
                  x="16"
                  y="30"
                  className="fill-slate-900 dark:fill-slate-100 text-[13px] font-bold"
                >
                  Keadaan Suis Empar
                </text>
                <text
                  x="16"
                  y="48"
                  className="fill-slate-500 dark:fill-slate-400 text-[11px]"
                >
                  Ambang buka: 70%–80% kelajuan
                </text>

                <line
                  x1="36"
                  y1="98"
                  x2="78"
                  y2="98"
                  className="stroke-slate-700 dark:stroke-slate-300"
                  strokeWidth="2.8"
                />
                <circle
                  cx="80"
                  cy="98"
                  r="5"
                  className="fill-white dark:fill-slate-900 stroke-slate-700 dark:stroke-slate-300"
                  strokeWidth="2"
                />
                <circle
                  cx="138"
                  cy="98"
                  r="5"
                  className="fill-white dark:fill-slate-900 stroke-slate-700 dark:stroke-slate-300"
                  strokeWidth="2"
                />
                <line
                  x1="140"
                  y1="98"
                  x2="182"
                  y2="98"
                  className="stroke-slate-700 dark:stroke-slate-300"
                  strokeWidth="2.8"
                />

                {simMode === 'aruhan' ? (
                  <line
                    x1="84"
                    y1="98"
                    x2={centrifugalSwitchClosed ? '134' : '126'}
                    y2={centrifugalSwitchClosed ? '98' : '68'}
                    className={
                      centrifugalSwitchClosed
                        ? 'stroke-emerald-600 dark:stroke-emerald-400'
                        : 'stroke-amber-600 dark:stroke-amber-400'
                    }
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />
                ) : (
                  <text
                    x="109"
                    y="84"
                    textAnchor="middle"
                    className="fill-slate-500 dark:fill-slate-400 text-[11px]"
                  >
                    Tiada suis empar
                  </text>
                )}

                <text
                  x="109"
                  y="132"
                  textAnchor="middle"
                  className={`font-mono text-[11px] font-bold ${
                    simMode === 'segerak'
                      ? 'fill-indigo-700 dark:fill-indigo-400'
                      : centrifugalSwitchClosed
                        ? 'fill-emerald-700 dark:fill-emerald-400'
                        : 'fill-amber-700 dark:fill-amber-400'
                  }`}
                >
                  {simMode === 'segerak'
                    ? speedPct >= 85 && powerOn
                      ? 'TERKUNCI SEGERAK (Ns = Nr)'
                      : 'PERLU PENGGERAK MULA'
                    : centrifugalSwitchClosed
                      ? 'BERSAMBUNG (TERTUTUP)'
                      : 'TAK BERSAMBUNG (TERBUKA)'}
                </text>

                <line
                  x1="16"
                  y1="152"
                  x2="202"
                  y2="152"
                  className="stroke-slate-200 dark:stroke-slate-800"
                  strokeWidth="1"
                />

                <text
                  x="16"
                  y="178"
                  className="fill-slate-600 dark:fill-slate-400 text-[12px]"
                >
                  Belitan Larian:
                </text>
                <text
                  x="202"
                  y="178"
                  textAnchor="end"
                  className={`font-mono text-[12px] font-bold ${
                    runWindingActive
                      ? 'fill-indigo-700 dark:fill-indigo-400'
                      : 'fill-slate-400'
                  }`}
                >
                  {runWindingActive ? 'AKTIF' : 'MATI'}
                </text>

                <text
                  x="16"
                  y="205"
                  className="fill-slate-600 dark:fill-slate-400 text-[12px]"
                >
                  Belitan Pemula:
                </text>
                <text
                  x="202"
                  y="205"
                  textAnchor="end"
                  className={`font-mono text-[12px] font-bold ${
                    startWindingActive
                      ? 'fill-amber-700 dark:fill-amber-400'
                      : 'fill-slate-400'
                  }`}
                >
                  {simMode === 'segerak'
                    ? 'PENGGERAK'
                    : startWindingActive
                      ? 'AKTIF'
                      : 'TERPUTUS'}
                </text>

                <text
                  x="16"
                  y="232"
                  className="fill-slate-600 dark:fill-slate-400 text-[12px]"
                >
                  Kelajuan Rotor:
                </text>
                <text
                  x="202"
                  y="232"
                  textAnchor="end"
                  className="fill-slate-900 dark:fill-slate-100 font-mono text-[13px] font-bold tabular-nums"
                >
                  {actualRpm} RPM
                </text>
              </g>
            </svg>
            )}
          </div>

          <div className="p-3.5 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-900 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
            {!powerOn ? (
              <span>
                <strong>Bekalan Dimatikan:</strong> Motor berhenti. Suis empar
                kembali <strong>bersambung (tertutup)</strong> supaya sedia bantu
                motor start semula nanti.
              </span>
            ) : simMode === 'segerak' ? (
              speedPct >= 85 ? (
                <span>
                  <strong>Terkunci Segerak:</strong> Rotor kini terkunci rapat
                  bersama medan pemegun pada kelajuan tetap{' '}
                  <span className="font-mono font-bold">
                    Ns = Nr = {nsRpm} RPM
                  </span>
                  .
                </span>
              ) : (
                <span>
                  <strong>Fasa Permulaan Segerak:</strong> Motor segerak tak boleh
                  start sendiri. Naikkan kelajuan bantuan hingga ≥ 85% supaya ia
                  terkunci.
                </span>
              )
            ) : centrifugalSwitchClosed ? (
              <span>
                <strong>Masa Baru Start (&lt; 75% Laju):</strong> Suis empar{' '}
                <strong>BERSAMBUNG (tertutup)</strong>. Belitan pemula &amp;
                belitan larian sama-sama aktif tolong tolak motor berpusing.
              </span>
            ) : (
              <span>
                <strong>Dah Laju (≥ 75% Laju):</strong> Suis empar{' '}
                <strong>TERBUKA (tak bersambung / terputus)</strong>! Belitan
                pemula dimatikan supaya tak panas terbakar — motor terus pusing
                guna belitan larian sahaja.
              </span>
            )}
          </div>
        </div>

        {/* Right Controls Deck */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div>
              <label className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mb-1.5">
                Pilih Konsep Kendalian
              </label>
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setSimMode('aruhan')}
                  className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                    simMode === 'aruhan'
                      ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Konsep Aruhan
                </button>
                <button
                  type="button"
                  onClick={() => setSimMode('segerak')}
                  className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                    simMode === 'segerak'
                      ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Konsep Segerak
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mb-1.5">
                Bekalan Kuasa AU (240V / 50Hz)
              </label>
              <button
                type="button"
                onClick={() => setPowerOn((v) => !v)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border text-sm sm:text-base font-bold interactive-transition cursor-pointer ${
                  powerOn
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Power className="w-4 h-4" />
                  {powerOn ? 'Bekalan HIDUP (ON)' : 'Bekalan MATI (OFF)'}
                </span>
                <span className="font-mono text-xs sm:text-sm">
                  {powerOn ? '240V AC' : '0V'}
                </span>
              </button>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="speed-slider"
                  className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200"
                >
                  Kelajuan Rotor (% Penuh)
                </label>
                <span className="font-mono text-sm sm:text-base font-bold tabular-nums text-indigo-700 dark:text-indigo-400">
                  {speedPct}%
                </span>
              </div>
              <input
                id="speed-slider"
                type="range"
                min={0}
                max={100}
                step={5}
                value={speedPct}
                onChange={(e) => setSpeedPct(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer h-2 rounded-lg"
              />
              <div className="flex justify-between text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                <span>0% (Pegun)</span>
                <span className="text-amber-600 dark:text-amber-400 font-bold">
                  75% (Suis Buka)
                </span>
                <span>100%</span>
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mb-1.5">
                Sambungan Belitan Pemula (Songsang Arah)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setStartWindingReversed(false)}
                  className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                    !startWindingReversed
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                  }`}
                >
                  <RotateCw className="w-4 h-4" />
                  Normal (CW)
                </button>
                <button
                  type="button"
                  onClick={() => setStartWindingReversed(true)}
                  className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                    startWindingReversed
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                  }`}
                >
                  <RotateCcw className="w-4 h-4" />
                  Songsang (CCW)
                </button>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-snug">
                Nota Hal. 23: Tukar sambungan{' '}
                <strong>belitan pergerakan ATAU belitan permulaan sahaja</strong>.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1 text-xs sm:text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">
                Kelajuan Medan Pemegun (Ns)
              </span>
              <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {powerOn ? `${nsRpm} RPM` : '0 RPM'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">
                Kelajuan Pemutar (Nr)
              </span>
              <span className="font-mono font-bold tabular-nums text-teal-700 dark:text-teal-400">
                {actualRpm} RPM
              </span>
            </div>
          </div>
        </div>
      </div>

      {modals}
    </div>
  );
};
