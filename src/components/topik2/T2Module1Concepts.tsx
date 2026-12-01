import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, BookOpen, ArrowRight, Zap } from 'lucide-react';
import {
  T2_COURSE_META,
  T2_LEARNING_OBJECTIVES,
  T2_PROTECTION_CONCEPTS,
  T2_CONTROL_FUNCTIONS,
  T2_GLOSSARY,
} from '../../data/topik2Data';

interface T2Module1Props {
  onNextModule: () => void;
}

const ACCENT_MAP = {
  indigo: {
    activeBtn: 'bg-indigo-600 text-white border-indigo-600',
    tag: 'text-indigo-700 dark:text-indigo-400',
    box: 'bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800',
  },
  rose: {
    activeBtn: 'bg-rose-600 text-white border-rose-600',
    tag: 'text-rose-700 dark:text-rose-400',
    box: 'bg-rose-50/70 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800',
  },
  amber: {
    activeBtn: 'bg-amber-600 text-white border-amber-600',
    tag: 'text-amber-700 dark:text-amber-400',
    box: 'bg-amber-50/70 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800',
  },
  teal: {
    activeBtn: 'bg-teal-600 text-white border-teal-600',
    tag: 'text-teal-700 dark:text-teal-400',
    box: 'bg-teal-50/70 dark:bg-teal-950/40 border-teal-200 dark:border-teal-800',
  },
};

export const T2Module1Concepts: React.FC<T2Module1Props> = ({ onNextModule }) => {
  const [selectedProtId, setSelectedProtId] = useState<string>(T2_PROTECTION_CONCEPTS[0].id);
  const [selectedGlossaryIdx, setSelectedGlossaryIdx] = useState<number>(0);

  const activeProtection =
    T2_PROTECTION_CONCEPTS.find((p) => p.id === selectedProtId) || T2_PROTECTION_CONCEPTS[0];
  const accent = ACCENT_MAP[activeProtection.accentColor];

  return (
    <div className="space-y-11">
      {/* Hero Banner */}
      <section className="rounded-3xl overflow-hidden border border-teal-200/80 dark:border-teal-900/70 bg-white dark:bg-slate-900 shadow-xs">
        <div className="bg-gradient-to-br from-teal-700 via-cyan-700 to-indigo-800 text-white p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-2 text-sm text-teal-100 mb-3">
            <span className="font-mono font-bold text-white">{T2_COURSE_META.code}</span>
            <span aria-hidden="true">·</span>
            <span>{T2_COURSE_META.topicTitle}</span>
            <span aria-hidden="true">·</span>
            <span>Objektif 2.1</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4 leading-tight">
            Konsep Asas Perlindungan & Fungsi Kawalan Motor Elektrik
          </h1>

          <p className="text-base sm:text-lg text-teal-50 leading-relaxed max-w-3xl">
            Motor elektrik <strong className="text-white">tidak boleh disambung terus ke plug begitu sahaja</strong>.
            Ia wajib ada litar kawalan dan <strong className="text-white">4 perlindungan asas</strong> supaya{' '}
            <strong className="text-white">pekerja selamat</strong>, motor tidak terbakar, dan bekalan elektrik terkawal.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
          <div className="p-5 sm:p-6">
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Konsep Asas Keselamatan</div>
            <div className="text-2xl font-bold font-mono tabular-nums text-teal-700 dark:text-teal-400">
              4 Perlindungan
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Pemencilan, Pintas, Beban & Tanpa Voltan</div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Fungsi Kawalan Motor</div>
            <div className="text-2xl font-bold font-mono tabular-nums text-indigo-700 dark:text-indigo-400">
              5 Fungsi Utama
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Hidup-Henti hingga Pembrekan</div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Komponen Kawalan PDF</div>
            <div className="text-2xl font-bold font-mono tabular-nums text-amber-600 dark:text-amber-400">
              10 Peranti
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Punat Tekan hingga Suis Apung</div>
          </div>
        </div>
      </section>

      {/* Learning Objectives 2.1 - 2.5 */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Hasil Pembelajaran Topik 2 (2.1 – 2.5)
          </h2>
          <span className="text-sm text-slate-500 dark:text-slate-400">Rujukan Halaman 2</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {T2_LEARNING_OBJECTIVES.map((obj) => (
            <div
              key={obj.code}
              className="flex items-start gap-3.5 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
            >
              <span className="font-mono text-sm font-bold text-teal-700 dark:text-teal-400 pt-0.5 shrink-0">
                {obj.code}
              </span>
              <p className="text-base text-slate-700 dark:text-slate-200 leading-snug">{obj.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Core Protection Concepts Interactive Inspector */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2.5">
              <ShieldCheck className="w-6 h-6 text-teal-600 dark:text-teal-400 shrink-0" />
              4 Konsep Asas Kawalan & Perlindungan Motor
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 mt-1">
              Pilih setiap konsep asas daripada Halaman 4–8 untuk meneliti peranan keselamatan dan peranti berkaitan.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {T2_PROTECTION_CONCEPTS.map((item, idx) => {
            const isSelected = item.id === activeProtection.id;
            const style = ACCENT_MAP[item.accentColor];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedProtId(item.id)}
                className={`text-left p-4 rounded-2xl border interactive-transition cursor-pointer ${
                  isSelected
                    ? style.activeBtn
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 hover:border-teal-400'
                }`}
              >
                <div className={`font-mono text-xs font-bold mb-1 ${isSelected ? 'text-white/85' : 'text-slate-400'}`}>
                  0{idx + 1} · {item.pageRef}
                </div>
                <div className="text-base font-bold leading-snug">{item.title}</div>
                <div className={`text-xs mt-1 ${isSelected ? 'text-white/85' : 'text-slate-500 dark:text-slate-400'}`}>
                  {item.englishName}
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className={`text-sm font-mono font-bold ${accent.tag}`}>
                {activeProtection.englishName} · {activeProtection.pageRef}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50 mt-0.5">
                {activeProtection.title}
              </h3>
            </div>
            <div className={`px-4 py-2 rounded-xl border text-sm font-semibold ${accent.box}`}>
              Peranti Utama: <span className="font-bold">{activeProtection.keyDevice}</span>
            </div>
          </div>

          <p className="text-lg font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
            {activeProtection.summary}
          </p>

          <div className="space-y-3">
            {activeProtection.points.map((pt, idx) => (
              <div key={idx} className="flex items-start gap-3 text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                <CheckCircle2 className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <span>{pt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 Control Functions (Pages 9-14) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2.5">
              <Zap className="w-6 h-6 text-indigo-600 dark:text-indigo-400 shrink-0" />
              5 Fungsi Kawalan Motor Elektrik
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 mt-1">
              Ringkasan lima fungsi kawalan utama daripada nota Halaman 9 hingga 14.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {T2_CONTROL_FUNCTIONS.map((fn, idx) => (
            <div
              key={fn.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-indigo-700 dark:text-indigo-400">FUNGSI 0{idx + 1}</span>
                  <span className="text-slate-400">{fn.pageRef}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">{fn.title}</h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {fn.description}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-sm">
                <span className="font-semibold text-teal-700 dark:text-teal-400">Contoh: </span>
                <span className="text-slate-700 dark:text-slate-300">{fn.example}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mini Glossary */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              Glosari Mini Kawalan Motor
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 mt-1">
              Istilah penting bagi memahami pendawaian dan simbol kawalan motor.
            </p>
          </div>
          <BookOpen className="w-6 h-6 text-teal-500 shrink-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 flex flex-wrap lg:flex-col gap-2">
            {T2_GLOSSARY.map((item, idx) => {
              const isActive = idx === selectedGlossaryIdx;
              return (
                <button
                  key={item.term}
                  type="button"
                  onClick={() => setSelectedGlossaryIdx(idx)}
                  className={`text-left px-4 py-3 rounded-xl text-sm sm:text-base font-semibold interactive-transition cursor-pointer border ${
                    isActive
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-teal-400'
                  }`}
                >
                  {item.term}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 flex flex-col justify-center">
            <div className="text-sm font-mono font-semibold text-teal-700 dark:text-teal-400 mb-1.5">
              Istilah {selectedGlossaryIdx + 1} daripada {T2_GLOSSARY.length}
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {T2_GLOSSARY[selectedGlossaryIdx].term}
            </h3>
            <p className="text-lg text-slate-700 dark:text-slate-200 leading-relaxed mt-3">
              {T2_GLOSSARY[selectedGlossaryIdx].definition}
            </p>
          </div>
        </div>
      </section>

      <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={onNextModule}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-base font-semibold interactive-transition cursor-pointer whitespace-nowrap"
        >
          Seterusnya: Jenis Kawalan & Simulator
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
