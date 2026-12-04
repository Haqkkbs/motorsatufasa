import React, { useState } from 'react';
import {
  Lightbulb,
  ChevronRight,
  RotateCcw,
  CheckCircle2,
  Table2,
  ListChecks,
} from 'lucide-react';
import { NAMEPLATE_SPECS, NAMEPLATE_CASES } from '../data/motorData';
import { PdfFigure } from './PdfFigure';
import { SlideModal } from './SlideModal';

interface Module5Props {
  page?: 1 | 2;
}

export const Module5Nameplate: React.FC<Module5Props> = ({ page = 1 }) => {
  const [selectedCaseId, setSelectedCaseId] = useState<string>(NAMEPLATE_CASES[0].id);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [revealedSteps, setRevealedSteps] = useState<number>(0);
  const [specsPopupOpen, setSpecsPopupOpen] = useState<boolean>(false);
  const [stepsPopupOpen, setStepsPopupOpen] = useState<boolean>(false);

  const activeCase =
    NAMEPLATE_CASES.find((c) => c.id === selectedCaseId) || NAMEPLATE_CASES[0];

  const handleSelectCase = (id: string) => {
    setSelectedCaseId(id);
    setShowHint(false);
    setRevealedSteps(0);
  };

  const totalSteps = activeCase.steps.length;
  const allRevealed = revealedSteps >= totalSteps;
  const latestStep =
    revealedSteps > 0 ? activeCase.steps[revealedSteps - 1] : null;

  // PAGE 1: 9 Nameplate Specs (3x3 Grid)
  if (page === 1) {
    return (
      <div className="h-full flex flex-col gap-3.5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
                Modul 05
              </span>
              <span aria-hidden="true">·</span>
              <span>Objektif 1.4 · Rujukan Halaman 37</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              9 Maklumat Penting pada Plat Nama Motor (IC Motor)
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 flex-1">
          {NAMEPLATE_SPECS.map((spec, idx) => (
            <div
              key={spec.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-1.5"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-slate-400 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span className="font-mono font-bold text-indigo-700 dark:text-indigo-400">
                    {spec.symbol}
                  </span>
                </div>
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {spec.label}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-snug mt-1">
                  {spec.description}
                </p>
              </div>
              <div className="text-xs font-mono text-teal-700 dark:text-teal-400 pt-1 border-t border-slate-100 dark:border-slate-800/80">
                Contoh: {spec.example}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // PAGE 2: Nameplate Case Studies (Examples 1-3)
  return (
    <div className="h-full flex flex-col gap-3.5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
              Modul 05
            </span>
            <span aria-hidden="true">·</span>
            <span>Rujukan Halaman 38 – 40 · Latihan Berperingkat</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
            Kajian Kes Plat Nama Motor (Contoh 1 – 3)
          </h1>
        </div>

        <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {NAMEPLATE_CASES.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => handleSelectCase(c.id)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                c.id === selectedCaseId
                  ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              Plat {idx + 1}: {c.brand}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch flex-1 min-h-0">
        <div className="xl:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-col justify-between gap-3">
          <PdfFigure
            src={activeCase.plateImageUrl}
            alt={`Gambar plat nama sebenar ${activeCase.title} daripada nota PDF`}
            caption={`Foto Plat Nama Sebenar: ${activeCase.title}`}
            pageRef={activeCase.pdfPage}
            aspectClass="max-h-60"
            compact
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {activeCase.specs.slice(0, 6).map((row) => (
              <div
                key={row.label}
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2"
              >
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                  {row.label}
                </div>
                <div className="font-mono text-xs sm:text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100 truncate">
                  {row.value}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSpecsPopupOpen(true)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/40 text-xs sm:text-sm font-semibold text-indigo-700 dark:text-indigo-300 hover:border-indigo-400 interactive-transition cursor-pointer whitespace-nowrap"
          >
            <Table2 className="w-4 h-4" />
            <span>Lihat Semua Parameter &amp; Nota Plat (Popup)</span>
          </button>
        </div>

        <div className="xl:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-3.5">
          <div className="space-y-3">
            <div>
              <div className="text-xs sm:text-sm font-mono font-semibold text-indigo-700 dark:text-indigo-400 mb-1">
                Soalan Kajian Kes · {activeCase.title}
              </div>
              <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 leading-snug">
                {activeCase.question}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 text-xs sm:text-sm font-semibold hover:bg-amber-100 dark:hover:bg-amber-950/70 interactive-transition cursor-pointer whitespace-nowrap"
              >
                <Lightbulb className="w-4 h-4" />
                {showHint ? 'Sembunyi Petunjuk' : 'Petunjuk (Hint)'}
              </button>

              <button
                type="button"
                disabled={allRevealed}
                onClick={() =>
                  setRevealedSteps((prev) => Math.min(totalSteps, prev + 1))
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-45 text-white text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap"
              >
                {revealedSteps === 0
                  ? 'Tunjuk Langkah 1'
                  : allRevealed
                    ? 'Semua Langkah Selesai'
                    : `Tunjuk Langkah ${revealedSteps + 1}`}
                {!allRevealed && <ChevronRight className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setStepsPopupOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 text-xs sm:text-sm font-semibold hover:border-teal-400 interactive-transition cursor-pointer whitespace-nowrap"
              >
                <ListChecks className="w-4 h-4" />
                <span>Semua Langkah (Popup)</span>
              </button>

              {(revealedSteps > 0 || showHint) && (
                <button
                  type="button"
                  onClick={() => {
                    setShowHint(false);
                    setRevealedSteps(0);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Ulang
                </button>
              )}
            </div>

            {showHint && (
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs sm:text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
                <strong>Petunjuk:</strong> {activeCase.hint}
              </div>
            )}
          </div>

          <div className="space-y-3 flex-1 flex flex-col justify-center">
            {!latestStep ? (
              <div className="p-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center text-sm sm:text-base text-slate-500 dark:text-slate-400">
                Cuba baca plat nama di sebelah kiri dahulu, kemudian klik{' '}
                <strong>Tunjuk Langkah 1</strong> untuk menyemak jawapan secara
                berperingkat.
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-indigo-700 dark:text-indigo-400 font-bold">
                  <span>{latestStep.title}</span>
                  <span>
                    Langkah {revealedSteps} / {totalSteps}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {latestStep.content}
                </p>
                {latestStep.formula && (
                  <div className="px-3.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-sm font-bold tabular-nums text-teal-700 dark:text-teal-300">
                    {latestStep.formula}
                  </div>
                )}
              </div>
            )}

            {allRevealed && (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="w-4 h-4" />
                  Kesimpulan &amp; Jawapan Akhir
                </div>
                <p className="text-sm sm:text-base font-semibold text-emerald-950 dark:text-emerald-100 leading-snug">
                  {activeCase.finalAnswer}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Popup 1: Complete Plate Parameters Transcription */}
      <SlideModal
        open={specsPopupOpen}
        onClose={() => setSpecsPopupOpen(false)}
        title={`Transkripsi Lengkap: ${activeCase.brand} · ${activeCase.motorLabel}`}
        subtitle={`Rujukan ${activeCase.pdfPage}`}
        maxWidthClass="max-w-3xl"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {activeCase.specs.map((row) => (
              <div
                key={row.label}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5"
              >
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {row.label}
                </div>
                <div className="font-mono text-base font-bold tabular-nums text-slate-900 dark:text-slate-100 mt-0.5">
                  {row.value}
                </div>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
            {activeCase.extraNotes.map((note, idx) => (
              <p
                key={idx}
                className="text-sm font-mono text-slate-600 dark:text-slate-300 leading-relaxed"
              >
                * {note}
              </p>
            ))}
          </div>
        </div>
      </SlideModal>

      {/* Popup 2: Full Solution Steps */}
      <SlideModal
        open={stepsPopupOpen}
        onClose={() => setStepsPopupOpen(false)}
        title={`Penyelesaian Penuh: ${activeCase.title}`}
        subtitle={activeCase.question}
        maxWidthClass="max-w-3xl"
      >
        <div className="space-y-3.5">
          {activeCase.steps.map((step, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2"
            >
              <div className="text-sm font-bold text-indigo-700 dark:text-indigo-400">
                {step.title}
              </div>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                {step.content}
              </p>
              {step.formula && (
                <div className="px-3.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-sm font-bold tabular-nums text-teal-700 dark:text-teal-300">
                  {step.formula}
                </div>
              )}
            </div>
          ))}
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="w-5 h-5" />
              Kesimpulan &amp; Jawapan Akhir
            </div>
            <p className="text-base font-semibold text-emerald-950 dark:text-emerald-100 leading-relaxed">
              {activeCase.finalAnswer}
            </p>
          </div>
        </div>
      </SlideModal>
    </div>
  );
};
