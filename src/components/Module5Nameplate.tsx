import React, { useState } from 'react';
import { Lightbulb, ChevronRight, RotateCcw, CheckCircle2, ArrowRight } from 'lucide-react';
import { NAMEPLATE_SPECS, NAMEPLATE_CASES } from '../data/motorData';
import { PdfFigure } from './PdfFigure';

interface Module5Props {
  onNextModule: () => void;
}

export const Module5Nameplate: React.FC<Module5Props> = ({ onNextModule }) => {
  const [selectedCaseId, setSelectedCaseId] = useState<string>(NAMEPLATE_CASES[0].id);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [revealedSteps, setRevealedSteps] = useState<number>(0);

  const activeCase =
    NAMEPLATE_CASES.find((c) => c.id === selectedCaseId) || NAMEPLATE_CASES[0];

  const handleSelectCase = (id: string) => {
    setSelectedCaseId(id);
    setShowHint(false);
    setRevealedSteps(0);
  };

  const totalSteps = activeCase.steps.length;
  const allRevealed = revealedSteps >= totalSteps;

  return (
    <div className="space-y-10">
      <section className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">Modul 05</span>
          <span aria-hidden="true">·</span>
          <span>Objektif 1.4</span>
          <span aria-hidden="true">·</span>
          <span>Rujukan Halaman 37 – 40</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Spesifikasi & Kajian Kes Plat Nama Motor Satu Fasa
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Setiap motor elektrik dilengkapi plat nama yang menyatakan had keselamatan, bekalan elektrik, kelajuan, dan perlindungan fizikalnya.
        </p>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            9 Maklumat Penting pada Plat Nama Motor
          </h2>
          <span className="text-sm text-slate-500 dark:text-slate-400">Halaman 37</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {NAMEPLATE_SPECS.map((spec, idx) => (
            <div
              key={spec.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2"
            >
              <div className="flex items-center justify-between text-sm">
                <span className="font-mono text-slate-400 tabular-nums">0{idx + 1}.</span>
                <span className="font-mono font-bold text-indigo-700 dark:text-indigo-400">{spec.symbol}</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">{spec.label}</h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">{spec.description}</p>
              <div className="text-xs sm:text-sm font-mono text-teal-700 dark:text-teal-400 pt-1">
                Contoh: {spec.example}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Latihan & Penyelesaian Langkah Demi Langkah (Contoh Plat 1 – 3)
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 mt-1">
            Pilih salah satu daripada tiga contoh plat motor sebenar daripada nota PDF dan semak langkah penyelesaian secara berperingkat.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {NAMEPLATE_CASES.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => handleSelectCase(c.id)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                c.id === selectedCaseId
                  ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              Contoh Plat {idx + 1}: {c.brand}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-6 space-y-4">
            {/* Authentic Real Nameplate Photograph from PDF */}
            <PdfFigure
              src={activeCase.plateImageUrl}
              alt={`Gambar plat nama sebenar ${activeCase.title} daripada nota PDF`}
              caption={`Foto Plat Nama Sebenar: ${activeCase.title}`}
              pageRef={activeCase.pdfPage}
              aspectClass="max-h-72"
            />

            {/* Structured Transcription Card */}
            <div className="rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-900 p-5">
              <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-slate-300 dark:border-slate-700">
                <div>
                  <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-400">
                    Transkripsi Parameter Plat
                  </div>
                  <div className="font-mono text-base font-bold tracking-wider text-slate-900 dark:text-slate-100">
                    {activeCase.brand} · {activeCase.motorLabel}
                  </div>
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {activeCase.pdfPage}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-slate-300 dark:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-lg overflow-hidden">
                {activeCase.specs.map((row) => (
                  <div key={row.label} className="bg-white dark:bg-slate-950 p-3">
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {row.label}
                    </div>
                    <div className="font-mono text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100 mt-0.5">
                      {row.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3.5 pt-3 border-t border-slate-300 dark:border-slate-700 space-y-1">
                {activeCase.extraNotes.map((note, idx) => (
                  <p key={idx} className="text-xs sm:text-sm font-mono text-slate-600 dark:text-slate-400 leading-relaxed">
                    * {note}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="xl:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div>
              <div className="text-sm font-mono font-semibold text-indigo-700 dark:text-indigo-400 mb-1.5">
                Soalan Kajian Kes · {activeCase.title}
              </div>
              <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                {activeCase.question}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 text-sm font-semibold hover:bg-amber-100 dark:hover:bg-amber-950/70 interactive-transition cursor-pointer whitespace-nowrap"
              >
                <Lightbulb className="w-4 h-4" />
                {showHint ? 'Sembunyi Petunjuk' : 'Tunjuk Petunjuk (Hint)'}
              </button>

              <button
                type="button"
                disabled={allRevealed}
                onClick={() => setRevealedSteps((prev) => Math.min(totalSteps, prev + 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-45 text-white text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap"
              >
                {revealedSteps === 0
                  ? 'Tunjuk Langkah 1'
                  : allRevealed
                    ? 'Semua Langkah Dipaparkan'
                    : `Tunjuk Langkah ${revealedSteps + 1}`}
                {!allRevealed && <ChevronRight className="w-4 h-4" />}
              </button>

              {(revealedSteps > 0 || showHint) && (
                <button
                  type="button"
                  onClick={() => {
                    setShowHint(false);
                    setRevealedSteps(0);
                  }}
                  className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  Ulang
                </button>
              )}
            </div>

            {showHint && (
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-sm sm:text-base text-amber-950 dark:text-amber-200 leading-relaxed">
                <strong>Petunjuk:</strong> {activeCase.hint}
              </div>
            )}

            <div className="space-y-3.5">
              {revealedSteps === 0 && (
                <div className="p-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center text-sm sm:text-base text-slate-500 dark:text-slate-400">
                  Cuba baca plat nama di sebelah kiri dahulu, kemudian klik <strong>Tunjuk Langkah 1</strong> untuk menyemak penyelesaian berperingkat.
                </div>
              )}

              {activeCase.steps.slice(0, revealedSteps).map((step, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2"
                >
                  <div className="text-sm font-bold text-indigo-700 dark:text-indigo-400">{step.title}</div>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">{step.content}</p>
                  {step.formula && (
                    <div className="mt-2 px-3.5 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-sm font-bold tabular-nums text-teal-700 dark:text-teal-300">
                      {step.formula}
                    </div>
                  )}
                </div>
              ))}

              {allRevealed && (
                <div className="p-5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                    <CheckCircle2 className="w-5 h-5" />
                    Kesimpulan & Jawapan Akhir
                  </div>
                  <p className="text-base font-semibold text-emerald-950 dark:text-emerald-100 leading-relaxed">
                    {activeCase.finalAnswer}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={onNextModule}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-base font-semibold interactive-transition cursor-pointer whitespace-nowrap"
        >
          Seterusnya: Aplikasi & Kelebihan/Kekurangan
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
