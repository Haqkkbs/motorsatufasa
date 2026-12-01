import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Lightbulb } from 'lucide-react';

export interface StudentFaqItem {
  question: string;
  shortAnswer: string;
  explanation: string;
  analogy?: string;
}

interface StudentFaqSectionProps {
  title?: string;
  subtitle?: string;
  items: StudentFaqItem[];
  accent?: 'indigo' | 'teal';
}

export const StudentFaqSection: React.FC<StudentFaqSectionProps> = ({
  title = 'Soalan Yang Selalu Pelajar Tanya',
  subtitle = 'Klik setiap soalan untuk lihat jawapan ringkas dengan contoh seharian.',
  items,
  accent = 'indigo',
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const badgeClass =
    accent === 'teal'
      ? 'text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50 border-teal-200 dark:border-teal-800'
      : 'text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800';

  const activeBorder =
    accent === 'teal'
      ? 'border-teal-300 dark:border-teal-700'
      : 'border-indigo-300 dark:border-indigo-700';

  return (
    <section className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2.5">
            <HelpCircle
              className={`w-6 h-6 shrink-0 ${
                accent === 'teal'
                  ? 'text-teal-600 dark:text-teal-400'
                  : 'text-indigo-600 dark:text-indigo-400'
              }`}
            />
            {title}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 mt-1">{subtitle}</p>
        </div>
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className={`rounded-2xl border bg-white dark:bg-slate-900 overflow-hidden interactive-transition ${
                isOpen ? activeBorder : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/80 dark:hover:bg-slate-800/40 interactive-transition"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`font-mono text-xs font-bold px-2 py-0.5 rounded-lg border shrink-0 mt-0.5 ${badgeClass}`}
                  >
                    S{idx + 1}
                  </span>
                  <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50 leading-snug">
                    “{item.question}”
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 shrink-0 interactive-transition ${
                    isOpen ? 'rotate-180 text-indigo-600 dark:text-indigo-400' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
                  <div className="text-base sm:text-lg font-bold text-emerald-700 dark:text-emerald-400 pt-2">
                    Jawapan ringkas: {item.shortAnswer}
                  </div>
                  <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                    {item.explanation}
                  </p>
                  {item.analogy && (
                    <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/35 border border-amber-200/80 dark:border-amber-900/70 flex items-start gap-2.5 text-sm sm:text-base text-amber-950 dark:text-amber-100 leading-relaxed">
                      <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong>Bayangkan macam ni:</strong> {item.analogy}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
