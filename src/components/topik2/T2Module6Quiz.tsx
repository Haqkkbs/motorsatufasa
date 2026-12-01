import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  ArrowRight,
  Shuffle,
} from 'lucide-react';
import { T2_MATCHING_SETS, T2_QUIZ_QUESTIONS } from '../../data/topik2Data';

interface T2Module6QuizProps {
  onQuizComplete: (score: number, total: number) => void;
}

type QuizTab = 'mcq' | 'matching';

function shuffleStable<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = seed;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const T2Module6Quiz: React.FC<T2Module6QuizProps> = ({
  onQuizComplete,
}) => {
  const [activeTab, setActiveTab] = useState<QuizTab>('mcq');

  // MCQ state
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showSummary, setShowSummary] = useState<boolean>(false);

  // Matching quiz state
  const [selectedSetIdx, setSelectedSetIdx] = useState<number>(0);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<{
    leftId: string;
    rightId: string;
  } | null>(null);
  const [matchAttempts, setMatchAttempts] = useState<number>(0);
  const [shuffleSeed, setShuffleSeed] = useState<number>(77);

  const activeMcqs = T2_QUIZ_QUESTIONS;
  const activeMatchingSets = T2_MATCHING_SETS;
  const currentMatchingSet =
    activeMatchingSets[selectedSetIdx] || activeMatchingSets[0];

  const shuffledRightItems = useMemo(() => {
    return shuffleStable(
      currentMatchingSet.pairs,
      shuffleSeed + selectedSetIdx * 19
    );
  }, [currentMatchingSet, shuffleSeed, selectedSetIdx]);

  const totalQuestions = activeMcqs.length;
  const currentQ = activeMcqs[currentIndex] || activeMcqs[0];
  const selectedOption = answers[currentQ.id];
  const isAnswered = selectedOption !== undefined;
  const isCorrect = isAnswered && selectedOption === currentQ.correctIndex;

  const answeredCount = activeMcqs.filter(
    (q) => answers[q.id] !== undefined
  ).length;
  const score = activeMcqs.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSelectOption = (optionIndex: number) => {
    if (isAnswered) return;
    const nextAnswers = { ...answers, [currentQ.id]: optionIndex };
    setAnswers(nextAnswers);

    const newAnsweredCount = activeMcqs.filter(
      (q) => nextAnswers[q.id] !== undefined
    ).length;
    if (newAnsweredCount === totalQuestions) {
      const finalScore = activeMcqs.reduce(
        (acc, q) => acc + (nextAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      );
      onQuizComplete(finalScore, totalQuestions);
    }
  };

  const handleNextMcq = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowSummary(true);
      onQuizComplete(score, totalQuestions);
    }
  };

  const handleRetryMcq = () => {
    setAnswers({});
    setCurrentIndex(0);
    setShowSummary(false);
  };

  const resetMatching = (newSetIdx = selectedSetIdx) => {
    setSelectedSetIdx(newSetIdx);
    setSelectedLeftId(null);
    setMatchedIds([]);
    setWrongFlash(null);
    setMatchAttempts(0);
    setShuffleSeed((s) => s + 13);
  };

  const handleMatchRightClick = (rightPairId: string) => {
    if (!selectedLeftId || matchedIds.includes(rightPairId)) return;
    setMatchAttempts((a) => a + 1);

    if (selectedLeftId === rightPairId) {
      setMatchedIds((prev) => [...prev, rightPairId]);
      setSelectedLeftId(null);
      setWrongFlash(null);
    } else {
      setWrongFlash({ leftId: selectedLeftId, rightId: rightPairId });
      window.setTimeout(() => setWrongFlash(null), 700);
    }
  };

  const pct = Math.round((score / Math.max(totalQuestions, 1)) * 100);
  const masteryLevel =
    pct >= 85
      ? {
          label: 'Cemerlang',
          desc: 'Anda menguasai sepenuhnya kandungan Topik 2: Pemasangan dan Kawalan Motor.',
        }
      : pct >= 70
        ? {
            label: 'Baik',
            desc: 'Kefahaman yang kukuh. Semak semula beberapa soalan yang kurang tepat di bawah.',
          }
        : pct >= 50
          ? {
              label: 'Memuaskan',
              desc: 'Asas telah difahami, disarankan mengulang kaji fungsi perlindungan dan terminal komponen.',
            }
          : {
              label: 'Perlu Ulang Kaji',
              desc: 'Sila terokai semula nota modul Topik 2 sebelum mencuba kuiz sekali lagi.',
            };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
            Topik 2 · Modul 06
          </span>
          <span aria-hidden="true">·</span>
          <span>Objektif 2.1 – 2.5</span>
          <span aria-hidden="true">·</span>
          <span>Aneka Pilihan (MCQ) & Kuiz Padanan</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Kuiz Formatif Topik 2
        </h1>
      </section>

      {/* Quiz Mode Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setActiveTab('mcq')}
          className={`px-5 py-2.5 rounded-xl text-sm sm:text-base font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
            activeTab === 'mcq'
              ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          1. Aneka Pilihan ({activeMcqs.length} Soalan)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('matching')}
          className={`px-5 py-2.5 rounded-xl text-sm sm:text-base font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
            activeTab === 'matching'
              ? 'bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          2. Kuiz Padanan ({activeMatchingSets.length} Set)
        </button>
      </div>

      {/* TAB 1: MULTIPLE CHOICE QUIZ */}
      {activeTab === 'mcq' &&
        (showSummary ? (
          <div className="space-y-8">
            <section className="rounded-2xl border border-indigo-200 dark:border-indigo-900 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="text-sm font-mono font-semibold text-indigo-600 dark:text-indigo-400">
                    Keputusan Kuiz Aneka Pilihan Topik 2
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
                    Tahap Penguasaan: {masteryLevel.label}
                  </h2>
                  <p className="text-base text-slate-600 dark:text-slate-300 max-w-xl">
                    {masteryLevel.desc}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 text-center min-w-[160px]">
                  <Award className="w-7 h-7 text-indigo-600 dark:text-indigo-400 mx-auto mb-1.5" />
                  <div className="text-4xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                    {score}/{totalQuestions}
                  </div>
                  <div className="text-sm font-mono font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums mt-1">
                    {pct}% Tepat
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={handleRetryMcq}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm sm:text-base font-semibold interactive-transition cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  Cuba Semula
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('matching')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-teal-600 text-teal-700 dark:text-teal-300 text-sm sm:text-base font-semibold hover:bg-teal-50 dark:hover:bg-teal-950/40 interactive-transition cursor-pointer whitespace-nowrap"
                >
                  Cuba Kuiz Padanan Pula
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Semakan Jawapan & Penerangan Nota
              </h3>
              <div className="space-y-3">
                {activeMcqs.map((q, idx) => {
                  const userAns = answers[q.id];
                  const right = userAns === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                          <span className="font-mono text-slate-400 mr-2">
                            {idx + 1}.
                          </span>
                          {q.question}
                        </div>
                        <span
                          className={`inline-flex items-center gap-1.5 text-sm font-semibold shrink-0 ${
                            right
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {right ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <XCircle className="w-4 h-4" />
                          )}
                          {right ? 'Betul' : 'Salah'}
                        </span>
                      </div>

                      {!right && userAns !== undefined && (
                        <div className="text-sm text-rose-700 dark:text-rose-400">
                          Jawapan anda: {q.options[userAns]}
                        </div>
                      )}
                      <div className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                        Jawapan tepat: {q.options[q.correctIndex]}
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                        {q.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Score + Question Navigator */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {activeMcqs.map((q, idx) => {
                  const ans = answers[q.id];
                  const answered = ans !== undefined;
                  const correct = answered && ans === q.correctIndex;
                  const active = idx === currentIndex;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`w-10 h-10 rounded-xl font-mono text-sm font-semibold tabular-nums interactive-transition cursor-pointer border ${
                        active
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : answered
                            ? correct
                              ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                              : 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-800'
                            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 text-sm font-mono tabular-nums text-slate-600 dark:text-slate-300">
                <span>
                  Dijawab: {answeredCount}/{totalQuestions}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-bold text-indigo-700 dark:text-indigo-400">
                  Skor: {score}
                </span>
              </div>
            </div>

            {/* Active MCQ Card */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-teal-700 dark:text-teal-400">
                  {currentQ.topicTag}
                </span>
                <span className="font-mono tabular-nums">
                  Soalan {currentIndex + 1} daripada {totalQuestions}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
                {currentQ.question}
              </h2>

              <div className="space-y-3">
                {currentQ.options.map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isPicked = selectedOption === idx;
                  const isRightOption = idx === currentQ.correctIndex;

                  let styleClass =
                    'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 hover:border-indigo-400 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/30';

                  if (isAnswered) {
                    if (isRightOption) {
                      styleClass =
                        'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-950 dark:text-emerald-100';
                    } else if (isPicked) {
                      styleClass =
                        'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-950 dark:text-rose-100';
                    } else {
                      styleClass =
                        'bg-slate-50/50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left p-4 sm:p-5 rounded-xl border text-base interactive-transition flex items-start gap-3.5 ${
                        isAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${styleClass}`}
                    >
                      <span className="font-mono font-bold text-sm pt-0.5 shrink-0">
                        {letter}.
                      </span>
                      <span className="flex-1 leading-relaxed">{opt}</span>
                      {isAnswered && isRightOption && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      )}
                      {isAnswered && isPicked && !isRightOption && (
                        <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`p-5 rounded-xl border text-base leading-relaxed space-y-1.5 ${
                    isCorrect
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100'
                      : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-100'
                  }`}
                >
                  <div className="font-bold flex items-center gap-2">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-5 h-5" />
                        Jawapan Tepat!
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5" />
                        Kurang Tepat — Jawapan Sebenar ialah{' '}
                        {String.fromCharCode(65 + currentQ.correctIndex)}
                      </>
                    )}
                  </div>
                  <p className="text-sm sm:text-base opacity-95">
                    {currentQ.explanation}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={handleRetryMcq}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  Mula Semula
                </button>

                <div className="flex items-center gap-2.5">
                  {answeredCount === totalQuestions && (
                    <button
                      type="button"
                      onClick={() => setShowSummary(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-indigo-600 text-indigo-700 dark:text-indigo-300 text-sm font-semibold hover:bg-indigo-50 dark:hover:bg-indigo-950/40 cursor-pointer whitespace-nowrap"
                    >
                      Lihat Keputusan
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleNextMcq}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm sm:text-base font-semibold interactive-transition cursor-pointer whitespace-nowrap"
                  >
                    {currentIndex === totalQuestions - 1
                      ? 'Tamat & Lihat Skor'
                      : 'Soalan Seterusnya'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </section>
          </div>
        ))}

      {/* TAB 2: INTERACTIVE MATCHING QUIZ */}
      {activeTab === 'matching' && (
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {activeMatchingSets.map((set, idx) => (
                <button
                  key={set.id}
                  type="button"
                  onClick={() => resetMatching(idx)}
                  className={`px-4 py-2 rounded-xl border text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                    idx === selectedSetIdx
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-teal-400'
                  }`}
                >
                  {set.title}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => resetMatching(selectedSetIdx)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-teal-400 cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="w-4 h-4" />
              Rawakkan Semula
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
                  {currentMatchingSet.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-0.5">
                  {currentMatchingSet.description}
                </p>
              </div>
              <div className="text-sm font-mono font-semibold tabular-nums text-teal-700 dark:text-teal-400">
                Dipadankan: {matchedIds.length}/{currentMatchingSet.pairs.length}{' '}
                · Cubaan: {matchAttempts}
              </div>
            </div>

            {matchedIds.length === currentMatchingSet.pairs.length && (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-base font-bold text-emerald-900 dark:text-emerald-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  Tahniah! Semua {currentMatchingSet.pairs.length} pasangan
                  berjaya dipadankan dalam {matchAttempts} cubaan.
                </div>
                <button
                  type="button"
                  onClick={() =>
                    resetMatching(
                      (selectedSetIdx + 1) % activeMatchingSets.length
                    )
                  }
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
                >
                  Set Seterusnya
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Left Column */}
              <div className="space-y-3">
                <div className="text-sm font-bold text-indigo-700 dark:text-indigo-400">
                  1. Pilih Konsep / Komponen (Kiri)
                </div>
                {currentMatchingSet.pairs.map((pair, idx) => {
                  const isMatched = matchedIds.includes(pair.id);
                  const isSelected = selectedLeftId === pair.id;
                  const isWrong = wrongFlash?.leftId === pair.id;

                  return (
                    <button
                      key={pair.id}
                      type="button"
                      disabled={isMatched}
                      onClick={() => setSelectedLeftId(pair.id)}
                      className={`w-full text-left p-4 rounded-xl border text-base font-semibold interactive-transition flex items-center justify-between gap-3 ${
                        isMatched
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-900 dark:text-emerald-200 cursor-default'
                          : isWrong
                            ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-200'
                            : isSelected
                              ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm cursor-pointer'
                              : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 hover:border-indigo-400 cursor-pointer'
                      }`}
                    >
                      <span>
                        <span className="font-mono text-sm mr-2 opacity-75">
                          {idx + 1}.
                        </span>
                        {pair.left}
                      </span>
                      {isMatched && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Right Column */}
              <div className="space-y-3">
                <div className="text-sm font-bold text-teal-700 dark:text-teal-400">
                  2. Klik Fungsi / Huraian Sepadan (Kanan)
                </div>
                {shuffledRightItems.map((pair, idx) => {
                  const isMatched = matchedIds.includes(pair.id);
                  const isWrong = wrongFlash?.rightId === pair.id;
                  const letter = String.fromCharCode(65 + idx);

                  return (
                    <button
                      key={pair.id}
                      type="button"
                      disabled={isMatched || !selectedLeftId}
                      onClick={() => handleMatchRightClick(pair.id)}
                      className={`w-full text-left p-4 rounded-xl border text-sm sm:text-base leading-relaxed interactive-transition flex items-start justify-between gap-3 ${
                        isMatched
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-900 dark:text-emerald-200 cursor-default'
                          : isWrong
                            ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-200'
                            : selectedLeftId
                              ? 'bg-white dark:bg-slate-950 border-teal-300 dark:border-teal-800 text-slate-800 dark:text-slate-100 hover:border-teal-500 hover:bg-teal-50/50 dark:hover:bg-teal-950/40 cursor-pointer'
                              : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <span>
                        <span className="font-mono font-bold mr-2 text-teal-700 dark:text-teal-400">
                          {letter}.
                        </span>
                        {pair.right}
                      </span>
                      <span className="font-mono text-xs text-slate-400 shrink-0 mt-1">
                        {pair.pageRef}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
