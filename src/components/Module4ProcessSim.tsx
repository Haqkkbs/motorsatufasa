import React, { useEffect, useState } from 'react';
import { Play, Pause, SkipForward, SkipBack, RotateCcw, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROCESS_SCENARIOS } from '../data/motorData';
import { PdfFigure } from './PdfFigure';

interface Module4Props {
  onNextModule: () => void;
}

export const Module4ProcessSim: React.FC<Module4Props> = ({ onNextModule }) => {
  const [scenarioId, setScenarioId] = useState<string>(PROCESS_SCENARIOS[0].id);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const scenario =
    PROCESS_SCENARIOS.find((s) => s.id === scenarioId) || PROCESS_SCENARIOS[0];
  const currentStep = scenario.steps[stepIdx] || scenario.steps[0];
  const totalSteps = scenario.steps.length;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= totalSteps - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying, totalSteps]);

  const handleSelectScenario = (id: string) => {
    setScenarioId(id);
    setStepIdx(0);
    setIsPlaying(false);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIdx(0);
  };

  const handleTogglePlay = () => {
    if (!isPlaying && stepIdx === totalSteps - 1) {
      setStepIdx(0);
    }
    setIsPlaying((prev) => !prev);
  };

  return (
    <div className="space-y-8">
      <section className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">Modul 04</span>
          <span aria-hidden="true">·</span>
          <span>Objektif 1.2 & 1.3</span>
          <span aria-hidden="true">·</span>
          <span>Simulasi Berlangkah</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Simulasi Proses Permulaan & Kendalian Motor
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Ikuti setiap fasa kerja secara berperingkat menggunakan kawalan main semula untuk memahami bagaimana motor satu fasa memulakan dan mengekalkan putaran.
        </p>
      </section>

      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        {PROCESS_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => handleSelectScenario(sc.id)}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
              sc.id === scenarioId
                ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {sc.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="text-base font-bold text-slate-900 dark:text-slate-100">{scenario.motorType}</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">{scenario.pdfRef}</div>
            </div>
            <span className="font-mono text-sm font-bold tabular-nums text-indigo-700 dark:text-indigo-400">
              Langkah {currentStep.stepNumber} / {totalSteps}
            </span>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
            {scenario.id === 'cap-start-run' && (
              <svg viewBox="0 0 460 220" className="w-full h-56 text-slate-900 dark:text-slate-100" role="img" aria-label="Rajah kitaran motor mula pemuat larian pemuat">
                <circle cx="38" cy="50" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="38" cy="186" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
                <text x="16" y="116" className="fill-slate-600 dark:fill-slate-400 text-[12px] font-mono">240V</text>
                <text x="16" y="132" className="fill-slate-600 dark:fill-slate-400 text-[12px] font-mono">50Hz</text>

                <line
                  x1="44"
                  y1="50"
                  x2="230"
                  y2="50"
                  className={stepIdx >= 1 ? 'stroke-indigo-600 dark:stroke-indigo-400' : 'stroke-slate-400'}
                  strokeWidth={stepIdx >= 1 ? '3' : '2'}
                />
                <path
                  d="M 230 50 C 235 34, 247 34, 252 50 C 257 34, 269 34, 274 50 C 279 34, 291 34, 296 50 C 301 34, 313 34, 318 50"
                  fill="none"
                  className={stepIdx >= 1 ? 'stroke-indigo-600 dark:stroke-indigo-400' : 'stroke-slate-400'}
                  strokeWidth="2.8"
                />
                <text x="274" y="25" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[12px] font-bold">
                  Belitan Utama ({stepIdx >= 1 ? 'AKTIF' : 'PEGUN'})
                </text>
                <polyline
                  points="318,50 400,50 400,186 44,186"
                  fill="none"
                  className={stepIdx >= 1 ? 'stroke-indigo-600 dark:stroke-indigo-400' : 'stroke-slate-400'}
                  strokeWidth={stepIdx >= 1 ? '2.5' : '2'}
                />

                <circle
                  cx="314"
                  cy="120"
                  r="42"
                  className={`fill-white dark:fill-slate-900 ${
                    stepIdx >= 2 ? 'stroke-teal-600 dark:stroke-teal-400' : 'stroke-slate-500'
                  }`}
                  strokeWidth="3"
                />
                <text x="314" y="116" textAnchor="middle" className="fill-current text-xs font-bold">Rotor</text>
                <text x="314" y="133" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-400 font-mono text-sm font-bold tabular-nums">
                  {currentStep.speedPct}%
                </text>

                <line x1="150" y1="50" x2="150" y2="68" className={stepIdx >= 1 ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-slate-400'} strokeWidth="2.4" />
                <path
                  d="M 150 68 C 166 72, 166 82, 150 86 C 166 90, 166 100, 150 104 C 166 108, 166 118, 150 122"
                  fill="none"
                  className={stepIdx >= 1 ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-slate-400'}
                  strokeWidth="2.6"
                />
                <text x="90" y="96" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[11px] font-bold">Belitan Pemula</text>

                <line x1="150" y1="122" x2="150" y2="132" stroke="currentColor" strokeWidth="2" />
                <line x1="108" y1="132" x2="196" y2="132" stroke="currentColor" strokeWidth="2" />

                <line x1="108" y1="132" x2="108" y2="142" stroke="currentColor" strokeWidth="2" />
                <line x1="94" y1="142" x2="122" y2="142" className={currentStep.switchClosed ? 'stroke-emerald-600 dark:stroke-emerald-400' : 'stroke-slate-400'} strokeWidth="2.8" />
                <line x1="94" y1="149" x2="122" y2="149" className={currentStep.switchClosed ? 'stroke-emerald-600 dark:stroke-emerald-400' : 'stroke-slate-400'} strokeWidth="2.8" />
                <text x="64" y="149" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px] font-mono">C1 Mula</text>
                <line x1="108" y1="149" x2="108" y2="159" stroke="currentColor" strokeWidth="2" />
                <circle cx="108" cy="161" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <line
                  x1="108"
                  y1="164"
                  x2={currentStep.switchClosed ? '108' : '124'}
                  y2={currentStep.switchClosed ? '178' : '174'}
                  className={currentStep.switchClosed ? 'stroke-emerald-600 dark:stroke-emerald-400' : 'stroke-rose-600 dark:stroke-rose-400'}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="108" cy="180" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <text x="108" y="207" textAnchor="middle" className={`font-mono text-[11px] font-bold ${currentStep.switchClosed ? 'fill-emerald-700 dark:fill-emerald-400' : 'fill-rose-700 dark:fill-rose-400'}`}>
                  Suis: {currentStep.switchClosed ? 'TERTUTUP' : 'TERBUKA'}
                </text>

                <line x1="196" y1="132" x2="196" y2="152" stroke="currentColor" strokeWidth="2" />
                <line x1="182" y1="152" x2="210" y2="152" className={stepIdx >= 1 ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-slate-400'} strokeWidth="2.8" />
                <line x1="182" y1="159" x2="210" y2="159" className={stepIdx >= 1 ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-slate-400'} strokeWidth="2.8" />
                <line x1="196" y1="159" x2="196" y2="186" stroke="currentColor" strokeWidth="2" />
                <text x="196" y="207" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono text-[11px] font-bold">
                  C2 Larian (3–6 µF)
                </text>
              </svg>
            )}

            {scenario.id === 'shaded-pole' && (
              <svg viewBox="0 0 460 220" className="w-full h-56 text-slate-900 dark:text-slate-100" role="img" aria-label="Rajah prinsip kerja motor kutub terteduh">
                <circle cx="48" cy="110" r="20" className="fill-white dark:fill-slate-900 stroke-current" strokeWidth="2" />
                <path d="M 38 110 Q 43 102 48 110 T 58 110" fill="none" stroke="currentColor" strokeWidth="2" />
                <line x1="68" y1="110" x2="108" y2="110" className="stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2.5" />

                <path d="M 170 64 L 112 64 L 112 156 L 170 156" fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="12" strokeLinejoin="round" />
                <path d="M 290 64 L 348 64 L 348 156 L 290 156" fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="12" strokeLinejoin="round" />

                <rect
                  x="154"
                  y="52"
                  width="22"
                  height="26"
                  rx="5"
                  className={stepIdx >= 1 ? 'fill-amber-500 stroke-amber-900 dark:stroke-amber-200' : 'fill-amber-200 stroke-amber-500'}
                  strokeWidth="2.4"
                />
                <rect
                  x="284"
                  y="142"
                  width="22"
                  height="26"
                  rx="5"
                  className={stepIdx >= 1 ? 'fill-amber-500 stroke-amber-900 dark:stroke-amber-200' : 'fill-amber-200 stroke-amber-500'}
                  strokeWidth="2.4"
                />
                <text x="165" y="38" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[12px] font-bold">
                  Gelang Tembaga (Shading Pole)
                </text>

                {stepIdx >= 2 && (
                  <>
                    <path d="M 178 82 Q 230 62 282 82" fill="none" className="stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2.5" strokeDasharray="6 4" />
                    <path d="M 178 138 Q 230 158 282 138" fill="none" className="stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="2.5" strokeDasharray="6 4" />
                    <text x="355" y="42" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[12px] font-bold">
                      Fluks Terlewat Fasa
                    </text>
                  </>
                )}

                <circle
                  cx="230"
                  cy="110"
                  r="40"
                  className={`fill-white dark:fill-slate-900 ${
                    stepIdx >= 3 ? 'stroke-teal-600 dark:stroke-teal-400' : 'stroke-slate-500'
                  }`}
                  strokeWidth="3"
                />
                <text x="230" y="106" textAnchor="middle" className="fill-current text-xs font-bold">Rotor</text>
                <text x="230" y="123" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 font-mono text-xs tabular-nums">
                  {currentStep.speedPct}%
                </text>
                <text x="230" y="200" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[12px]">
                  {stepIdx < 2 ? 'Aruhan dalam gelang tembaga' : 'Arah medan berputar: Kutub Tak Berteduh → Kutub Berteduh'}
                </text>
              </svg>
            )}

            {scenario.id === 'repulsion-cycle' && (
              <svg viewBox="0 0 460 220" className="w-full h-56 text-slate-900 dark:text-slate-100" role="img" aria-label="Rajah prinsip tolakan motor tolakan">
                <circle cx="230" cy="100" r="76" fill="none" stroke="currentColor" strokeWidth="2.8" />
                <rect x="136" y="76" width="32" height="48" rx="6" className={stepIdx === 2 ? 'fill-rose-600' : 'fill-indigo-600'} />
                <text x="152" y="106" textAnchor="middle" className="fill-white font-mono text-base font-bold">
                  {stepIdx === 2 ? 'S' : 'N'}
                </text>

                <rect x="292" y="76" width="32" height="48" rx="6" className={stepIdx === 2 ? 'fill-indigo-600' : 'fill-rose-600'} />
                <text x="308" y="106" textAnchor="middle" className="fill-white font-mono text-base font-bold">
                  {stepIdx === 2 ? 'N' : 'S'}
                </text>

                <circle cx="230" cy="100" r="40" className="fill-white dark:fill-slate-900 stroke-amber-600 dark:stroke-amber-400" strokeWidth="3" />
                <text x="205" y="104" textAnchor="middle" className={`font-mono text-sm font-bold ${stepIdx === 2 ? 'fill-rose-600 dark:fill-rose-400' : 'fill-indigo-600 dark:fill-indigo-400'}`}>
                  {stepIdx === 2 ? 'S' : 'N'}
                </text>
                <text x="255" y="104" textAnchor="middle" className={`font-mono text-sm font-bold ${stepIdx === 2 ? 'fill-indigo-600 dark:fill-indigo-400' : 'fill-rose-600 dark:fill-rose-400'}`}>
                  {stepIdx === 2 ? 'N' : 'S'}
                </text>
                <text x="230" y="200" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 font-mono text-xs font-bold">
                  {stepIdx === 2
                    ? 'Separuh Tempoh Kedua: S tolak S & N tolak N (Arah Putaran Kekal Sama)'
                    : 'Separuh Tempoh Pertama: N tolak N & S tolak S (Tork Tolakan Terhasil)'}
                </text>
              </svg>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isPlaying ? 'Jeda' : 'Mula Auto'}
              </button>
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((p) => Math.max(0, p - 1));
                }}
                className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:border-indigo-400 interactive-transition cursor-pointer whitespace-nowrap"
              >
                <SkipBack className="w-4 h-4" />
                Sebelum
              </button>
              <button
                type="button"
                disabled={stepIdx === totalSteps - 1}
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((p) => Math.min(totalSteps - 1, p + 1));
                }}
                className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:border-indigo-400 interactive-transition cursor-pointer whitespace-nowrap"
              >
                Seterusnya
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-indigo-400 interactive-transition cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Set Semula
            </button>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <PdfFigure
              src={scenario.refImageUrl}
              alt={scenario.refImageCaption}
              caption={scenario.refImageCaption}
              pageRef={scenario.pdfRef.replace('Rujukan Nota: ', '')}
              aspectClass="h-52"
              compact
            />
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between space-y-5">
          <div>
            <div className="text-sm font-mono font-semibold text-teal-700 dark:text-teal-400 mb-1.5">
              Fasa Semasa · Kelajuan {currentStep.speedPct}%
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50 mb-2.5">
              {currentStep.stepNumber}. {currentStep.title}
            </h2>
            <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {currentStep.description}
            </p>

            <div className="mt-5 p-4 rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-900 text-sm sm:text-base text-teal-950 dark:text-teal-100 flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
              <span>
                <strong>Intipati Utama:</strong> {currentStep.keyTakeaway}
              </span>
            </div>
          </div>

          <div className="space-y-2 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-2">
              Turutan Langkah (Klik untuk lompat)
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
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm interactive-transition cursor-pointer flex items-center justify-between gap-2 ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600 font-bold'
                      : passed
                        ? 'bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                  }`}
                >
                  <span className="truncate">
                    <span className="font-mono mr-2">0{st.stepNumber}.</span>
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

      <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={onNextModule}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-base font-semibold interactive-transition cursor-pointer whitespace-nowrap"
        >
          Seterusnya: Kajian Kes Plat Nama
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
