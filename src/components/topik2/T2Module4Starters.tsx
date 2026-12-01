import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  T2_PRACTICAL_CHECKLIST,
  T2_STARTER_WALKTHROUGHS,
} from '../../data/topik2Data';
import { PdfFigure } from '../PdfFigure';
import { StudentFaqSection, StudentFaqItem } from '../StudentFaqSection';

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
  onNextModule: () => void;
}

export const T2Module4Starters: React.FC<T2Module4StartersProps> = ({
  onNextModule,
}) => {
  const [selectedWalkthroughId, setSelectedWalkthroughId] = useState<string>(
    T2_STARTER_WALKTHROUGHS[0].id
  );
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const activeWalkthrough =
    T2_STARTER_WALKTHROUGHS.find((w) => w.id === selectedWalkthroughId) ||
    T2_STARTER_WALKTHROUGHS[0];

  const currentStep = activeWalkthrough.steps[stepIdx] || activeWalkthrough.steps[0];
  const totalSteps = activeWalkthrough.steps.length;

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
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isPlaying, totalSteps]);

  const handleSelectWalkthrough = (id: string) => {
    setSelectedWalkthroughId(id);
    setStepIdx(0);
    setIsPlaying(false);
  };

  const toggleChecklist = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const checklistPct = Math.round(
    (checkedIds.length / T2_PRACTICAL_CHECKLIST.length) * 100
  );

  return (
    <div className="space-y-9">
      {/* Header */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
            Topik 2 · Modul 04
          </span>
          <span aria-hidden="true">·</span>
          <span>Objektif 2.4 & 2.5 (Pemula Motor & Amali)</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Turutan Litar Pemula & Panduan Pengujian Amali
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Fahami aliran kendalian langkah demi langkah bagi litar pemula separa automatik (DOL) dan automatik (suis apung), kemudian lengkapkan senarai semak keselamatan sebelum sesi amali bengkel.
        </p>
      </section>

      {/* Walkthrough Selector */}
      <section className="space-y-5">
        <div className="flex flex-wrap gap-3">
          {T2_STARTER_WALKTHROUGHS.map((wt, idx) => {
            const active = wt.id === activeWalkthrough.id;
            return (
              <button
                key={wt.id}
                type="button"
                onClick={() => handleSelectWalkthrough(wt.id)}
                className={`flex-1 min-w-[240px] text-left p-4 rounded-2xl border interactive-transition cursor-pointer ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                <div
                  className={`text-xs font-mono font-bold ${
                    active ? 'text-indigo-100' : 'text-indigo-600 dark:text-indigo-400'
                  }`}
                >
                  SENARIO 0{idx + 1} · {wt.steps.length} LANGKAH
                </div>
                <div className="text-base sm:text-lg font-bold mt-1">{wt.title}</div>
                <div
                  className={`text-xs sm:text-sm mt-1 ${
                    active ? 'text-indigo-100/90' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {wt.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Stepper Stage */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 space-y-6">
          {/* Controls & Live State Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (stepIdx >= totalSteps - 1) setStepIdx(0);
                  setIsPlaying((p) => !p);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isPlaying ? 'Jeda' : 'Mula Auto'}
              </button>

              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((s) => Math.max(0, s - 1));
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                Sebelum
              </button>

              <button
                type="button"
                disabled={stepIdx === totalSteps - 1}
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((s) => Math.min(totalSteps - 1, s + 1));
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Seterusnya
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx(0);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-300 hover:border-indigo-400 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Set Semula
              </button>
            </div>

            {/* Live Indicators */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold">
              <span
                className={`px-3 py-1.5 rounded-lg border ${
                  currentStep.coilActive
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 text-emerald-800 dark:text-emerald-300'
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                Gegelung C: {currentStep.coilActive ? 'BERTENAGA' : 'MATI'}
              </span>
              <span
                className={`px-3 py-1.5 rounded-lg border ${
                  currentStep.motorRunning
                    ? 'bg-teal-50 dark:bg-teal-950/50 border-teal-400 text-teal-800 dark:text-teal-300'
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                Motor: {currentStep.motorRunning ? 'BERPUTAR' : 'PEGUN'}
              </span>
              {currentStep.faultActive && (
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border bg-rose-50 dark:bg-rose-950/60 border-rose-400 text-rose-800 dark:text-rose-200">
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
                  className={`text-left p-3 rounded-xl border interactive-transition cursor-pointer ${
                    isCurrent
                      ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-950 dark:text-indigo-100'
                      : isDone
                        ? 'bg-emerald-50/60 dark:bg-emerald-950/25 border-emerald-300 dark:border-emerald-800 text-slate-800 dark:text-slate-200'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-indigo-300'
                  }`}
                >
                  <div className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                    Langkah {st.stepNumber}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold mt-0.5 line-clamp-2 leading-snug">
                    {st.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Step Detail + Reference Diagram */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-sm font-mono font-semibold text-teal-700 dark:text-teal-400">
                Langkah {currentStep.stepNumber} daripada {totalSteps} · {activeWalkthrough.pdfRef}
              </div>

              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
                {currentStep.title}
              </h3>

              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed">
                {currentStep.description}
              </p>

              <div
                className={`p-4 rounded-xl border flex items-start gap-3 ${
                  currentStep.faultActive
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-100'
                    : 'bg-amber-50 dark:bg-amber-950/35 border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-100'
                }`}
              >
                <Zap className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="text-sm sm:text-base font-medium leading-relaxed">
                  <span className="font-bold">Intipati Penting: </span>
                  {currentStep.keyTakeaway}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <PdfFigure
                src={activeWalkthrough.refImageUrl}
                alt={activeWalkthrough.refImageCaption}
                caption={activeWalkthrough.refImageCaption}
                pageRef={activeWalkthrough.pdfRef}
                aspectClass="max-h-72"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Practical Safety & Testing Checklist (Objective 2.5) */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-teal-700 dark:text-teal-400">
              <ClipboardList className="w-4 h-4" />
              OBJEKTIF 2.5 · AMALI PEMASANGAN & PENGUJIAN
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              Senarai Semak Keselamatan & Ujian Litar Pemula
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Tandakan setiap langkah setelah anda memahami atau menyempurnakannya di bengkel pemasangan motor.
            </p>
          </div>

          <div className="min-w-[160px] p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs sm:text-sm font-mono font-bold">
              <span className="text-slate-600 dark:text-slate-400">Status</span>
              <span className="text-teal-700 dark:text-teal-400 tabular-nums">
                {checkedIds.length}/{T2_PRACTICAL_CHECKLIST.length} ({checklistPct}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mt-2">
              <div
                className="h-full bg-gradient-to-r from-indigo-600 to-teal-500 interactive-transition"
                style={{ width: `${checklistPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {T2_PRACTICAL_CHECKLIST.map((item) => {
            const done = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleChecklist(item.id)}
                className={`w-full text-left p-4 sm:p-5 rounded-xl border interactive-transition cursor-pointer flex items-start gap-4 ${
                  done
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/35 border-emerald-400 dark:border-emerald-700'
                    : 'bg-slate-50/70 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center shrink-0 mt-0.5 interactive-transition ${
                    done
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-transparent'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      LANGKAH {item.step}
                    </span>
                  </div>
                  <div
                    className={`text-base sm:text-lg font-bold mt-0.5 ${
                      done
                        ? 'text-emerald-950 dark:text-emerald-100'
                        : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {item.title}
                  </div>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {checkedIds.length === T2_PRACTICAL_CHECKLIST.length && (
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700 flex items-center gap-3 text-emerald-900 dark:text-emerald-100 font-semibold text-sm sm:text-base">
            <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
            Semua 5 langkah keselamatan dan pengujian amali telah disemak! Anda bersedia untuk menguji litar pemula di bengkel.
          </div>
        )}
      </section>

      <StudentFaqSection items={T2_STARTER_FAQS} accent="teal" />

      {/* Bottom Next Action */}
      <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={onNextModule}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-base font-semibold interactive-transition cursor-pointer whitespace-nowrap"
        >
          Seterusnya: Peta Minda Interaktif Topik 2
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
