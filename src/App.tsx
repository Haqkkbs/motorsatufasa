import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Sliders,
  Calculator,
  PlayCircle,
  FileSpreadsheet,
  Layers,
  GitBranch,
  ClipboardCheck,
  CheckCircle2,
  Sun,
  Moon,
  Menu,
  X,
  RotateCcw,
  Type,
  ShieldCheck,
  Cpu,
  Wrench,
} from 'lucide-react';
import { COURSE_META, MODULES } from './data/motorData';
import { T2_COURSE_META, T2_MODULES } from './data/topik2Data';
import { Module1Intro } from './components/Module1Intro';
import { Module2Simulator } from './components/Module2Simulator';
import { Module3CalculatorTypes } from './components/Module3CalculatorTypes';
import { Module4ProcessSim } from './components/Module4ProcessSim';
import { Module5Nameplate } from './components/Module5Nameplate';
import { Module6Applications } from './components/Module6Applications';
import { Module8MindMap } from './components/Module8MindMap';
import { Module7Quiz } from './components/Module7Quiz';
import { T2Module1Concepts } from './components/topik2/T2Module1Concepts';
import { T2Module2ControlSim } from './components/topik2/T2Module2ControlSim';
import { T2Module3Components } from './components/topik2/T2Module3Components';
import { T2Module4Starters } from './components/topik2/T2Module4Starters';
import { T2Module5MindMap } from './components/topik2/T2Module5MindMap';
import { T2Module6Quiz } from './components/topik2/T2Module6Quiz';

const STORAGE_KEY_PROGRESS = 'see20132_motor_progress_v2';
const STORAGE_KEY_THEME = 'see20132_motor_theme_v1';
const STORAGE_KEY_FONT = 'see20132_motor_font_v1';

type TextScale = 'normal' | 'lg' | 'xl';
type TopicId = 'topik1' | 'topik2';

interface SavedProgress {
  activeTopic: TopicId;
  visitedIds: string[];
  activeModuleId: string;
  bestQuizScore: number | null;
  t2VisitedIds: string[];
  t2ActiveModuleId: string;
  t2BestQuizScore: number | null;
}

const MODULE_ICONS: Record<string, React.FC<{ className?: string }>> = {
  // Topik 1
  pengenalan: BookOpen,
  simulator: Sliders,
  'jenis-kalkulator': Calculator,
  proses: PlayCircle,
  'plat-nama': FileSpreadsheet,
  aplikasi: Layers,
  'peta-minda': GitBranch,
  kuiz: ClipboardCheck,
  // Topik 2
  't2-konsep': ShieldCheck,
  't2-jenis-sim': Sliders,
  't2-komponen': Cpu,
  't2-pemula': Wrench,
  't2-peta-minda': GitBranch,
  't2-kuiz': ClipboardCheck,
};

const MODULE_ICON_COLORS: Record<string, string> = {
  // Topik 1
  pengenalan: 'text-indigo-600 dark:text-indigo-400',
  simulator: 'text-sky-600 dark:text-sky-400',
  'jenis-kalkulator': 'text-teal-600 dark:text-teal-400',
  proses: 'text-emerald-600 dark:text-emerald-400',
  'plat-nama': 'text-amber-600 dark:text-amber-400',
  aplikasi: 'text-violet-600 dark:text-violet-400',
  'peta-minda': 'text-cyan-600 dark:text-cyan-400',
  kuiz: 'text-rose-600 dark:text-rose-400',
  // Topik 2
  't2-konsep': 'text-indigo-600 dark:text-indigo-400',
  't2-jenis-sim': 'text-sky-600 dark:text-sky-400',
  't2-komponen': 'text-teal-600 dark:text-teal-400',
  't2-pemula': 'text-amber-600 dark:text-amber-400',
  't2-peta-minda': 'text-cyan-600 dark:text-cyan-400',
  't2-kuiz': 'text-rose-600 dark:text-rose-400',
};

function loadInitialProgress(): SavedProgress {
  const validT1 = new Set(MODULES.map((m) => m.id));
  const validT2 = new Set(T2_MODULES.map((m) => m.id));

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_PROGRESS);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedProgress>;
      const visited = Array.isArray(parsed.visitedIds)
        ? parsed.visitedIds.filter((id) => validT1.has(id))
        : ['pengenalan'];
      const active =
        typeof parsed.activeModuleId === 'string' && validT1.has(parsed.activeModuleId)
          ? parsed.activeModuleId
          : 'pengenalan';
      if (!visited.includes(active)) visited.push(active);

      const t2Visited = Array.isArray(parsed.t2VisitedIds)
        ? parsed.t2VisitedIds.filter((id) => validT2.has(id))
        : ['t2-konsep'];
      const t2Active =
        typeof parsed.t2ActiveModuleId === 'string' && validT2.has(parsed.t2ActiveModuleId)
          ? parsed.t2ActiveModuleId
          : 't2-konsep';
      if (!t2Visited.includes(t2Active)) t2Visited.push(t2Active);

      return {
        activeTopic: parsed.activeTopic === 'topik2' ? 'topik2' : 'topik1',
        visitedIds: visited.length > 0 ? visited : ['pengenalan'],
        activeModuleId: active,
        bestQuizScore: typeof parsed.bestQuizScore === 'number' ? parsed.bestQuizScore : null,
        t2VisitedIds: t2Visited.length > 0 ? t2Visited : ['t2-konsep'],
        t2ActiveModuleId: t2Active,
        t2BestQuizScore:
          typeof parsed.t2BestQuizScore === 'number' ? parsed.t2BestQuizScore : null,
      };
    }
  } catch {
    // Fallback cleanly
  }
  return {
    activeTopic: 'topik1',
    visitedIds: ['pengenalan'],
    activeModuleId: 'pengenalan',
    bestQuizScore: null,
    t2VisitedIds: ['t2-konsep'],
    t2ActiveModuleId: 't2-konsep',
    t2BestQuizScore: null,
  };
}

function loadInitialTheme(): boolean {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY_THEME);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
  } catch {
    // Ignore storage read errors
  }
  return false;
}

function loadInitialFontScale(): TextScale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY_FONT);
    if (saved === 'normal' || saved === 'lg' || saved === 'xl') return saved;
  } catch {
    // Ignore storage read errors
  }
  return 'lg';
}

export default function App() {
  const [progress, setProgress] = useState<SavedProgress>(loadInitialProgress);
  const [isDark, setIsDark] = useState<boolean>(loadInitialTheme);
  const [textScale, setTextScale] = useState<TextScale>(loadInitialFontScale);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  const isTopik2 = progress.activeTopic === 'topik2';
  const currentModules = isTopik2 ? T2_MODULES : MODULES;
  const currentMeta = isTopik2 ? T2_COURSE_META : COURSE_META;
  const currentActiveId = isTopik2 ? progress.t2ActiveModuleId : progress.activeModuleId;
  const currentVisitedIds = isTopik2 ? progress.t2VisitedIds : progress.visitedIds;
  const currentBestQuizScore = isTopik2 ? progress.t2BestQuizScore : progress.bestQuizScore;
  const currentQuizTotal = isTopik2 ? 12 : 15;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(STORAGE_KEY_THEME, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('text-scale-lg', 'text-scale-xl');
    if (textScale === 'lg') root.classList.add('text-scale-lg');
    if (textScale === 'xl') root.classList.add('text-scale-xl');
    try {
      window.localStorage.setItem(STORAGE_KEY_FONT, textScale);
    } catch {
      // Ignore storage errors
    }
  }, [textScale]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  const switchTopic = (topic: TopicId) => {
    setProgress((prev) => ({
      ...prev,
      activeTopic: topic,
    }));
    setDrawerOpen(false);
    setConfirmReset(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectModule = (id: string) => {
    setProgress((prev) => {
      if (prev.activeTopic === 'topik2') {
        const visited = prev.t2VisitedIds.includes(id)
          ? prev.t2VisitedIds
          : [...prev.t2VisitedIds, id];
        return {
          ...prev,
          t2ActiveModuleId: id,
          t2VisitedIds: visited,
        };
      }
      const visited = prev.visitedIds.includes(id)
        ? prev.visitedIds
        : [...prev.visitedIds, id];
      return {
        ...prev,
        activeModuleId: id,
        visitedIds: visited,
      };
    });
    setDrawerOpen(false);
    setConfirmReset(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToNextModule = () => {
    const idx = currentModules.findIndex((m) => m.id === currentActiveId);
    if (idx >= 0 && idx < currentModules.length - 1) {
      selectModule(currentModules[idx + 1].id);
    }
  };

  const handleQuizComplete = (score: number) => {
    setProgress((prev) => {
      if (prev.activeTopic === 'topik2') {
        return {
          ...prev,
          t2BestQuizScore:
            prev.t2BestQuizScore === null
              ? score
              : Math.max(prev.t2BestQuizScore, score),
        };
      }
      return {
        ...prev,
        bestQuizScore:
          prev.bestQuizScore === null ? score : Math.max(prev.bestQuizScore, score),
      };
    });
  };

  const handleResetProgress = () => {
    setProgress((prev) => {
      if (prev.activeTopic === 'topik2') {
        return {
          ...prev,
          t2VisitedIds: ['t2-konsep'],
          t2ActiveModuleId: 't2-konsep',
          t2BestQuizScore: null,
        };
      }
      return {
        ...prev,
        visitedIds: ['pengenalan'],
        activeModuleId: 'pengenalan',
        bestQuizScore: null,
      };
    });
    setConfirmReset(false);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completionPct = Math.round(
    (currentVisitedIds.length / currentModules.length) * 100
  );

  const renderDrawerContent = () => (
    <div className="flex flex-col h-full">
      {/* Course Identity + Topic Switcher inside Drawer */}
      <div className="p-5 border-b border-slate-200/90 dark:border-slate-800 bg-gradient-to-br from-indigo-50/80 via-white to-teal-50/50 dark:from-indigo-950/40 dark:via-slate-900 dark:to-teal-950/20 space-y-3.5">
        <div>
          <div className="text-xs font-mono font-bold text-indigo-700 dark:text-indigo-400">
            {currentMeta.code}
          </div>
          <div className="text-lg font-bold font-display text-slate-900 dark:text-slate-50 mt-0.5 leading-snug">
            {currentMeta.subjectTitle}
          </div>
          <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            {currentMeta.topicTitle}
          </div>
        </div>

        <div
          className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-200/75 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
          role="tablist"
          aria-label="Pilih Topik Pembelajaran"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!isTopik2}
            onClick={() => switchTopic('topik1')}
            className={`px-3 py-2 rounded-lg text-xs font-bold interactive-transition cursor-pointer text-center ${
              !isTopik2
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Topik 1
            <span className="block text-[10px] font-normal opacity-85 truncate">
              Motor 1 Fasa
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isTopik2}
            onClick={() => switchTopic('topik2')}
            className={`px-3 py-2 rounded-lg text-xs font-bold interactive-transition cursor-pointer text-center ${
              isTopik2
                ? 'bg-teal-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Topik 2
            <span className="block text-[10px] font-normal opacity-85 truncate">
              Kawalan Motor
            </span>
          </button>
        </div>
      </div>

      {/* Module List inside Drawer */}
      <nav
        className="flex-1 overflow-y-auto p-3 space-y-1.5"
        aria-label="Senarai Modul Pembelajaran"
      >
        {currentModules.map((mod) => {
          const Icon = MODULE_ICONS[mod.id] || BookOpen;
          const iconColor =
            MODULE_ICON_COLORS[mod.id] || 'text-indigo-600 dark:text-indigo-400';
          const isActive = currentActiveId === mod.id;
          const isVisited = currentVisitedIds.includes(mod.id);

          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => selectModule(mod.id)}
              className={`w-full text-left p-3.5 rounded-xl interactive-transition cursor-pointer flex items-start gap-3 border ${
                isActive
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-700 text-indigo-950 dark:text-indigo-100 shadow-xs'
                  : 'bg-transparent border-transparent text-slate-700 dark:text-slate-200 hover:bg-slate-100/90 dark:hover:bg-slate-800/60'
              }`}
            >
              <Icon
                className={`w-4.5 h-4.5 mt-0.5 shrink-0 ${
                  isActive ? 'text-indigo-600 dark:text-indigo-400' : iconColor
                }`}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold truncate">
                    <span className="font-mono text-xs mr-1.5 opacity-70">
                      {mod.number}.
                    </span>
                    {mod.shortTitle}
                  </span>
                  {isVisited && (
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                      aria-label="Selesai dibuka"
                    />
                  )}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2 leading-snug">
                  {mod.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Controls & Progress inside Drawer */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-3.5 bg-slate-50/90 dark:bg-slate-950/50">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
            <Type className="w-3.5 h-3.5" />
            Saiz Teks
          </span>
          <div className="flex p-0.5 rounded-lg bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            {(
              [
                { id: 'normal', label: 'A' },
                { id: 'lg', label: 'A+' },
                { id: 'xl', label: 'A++' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTextScale(opt.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold interactive-transition cursor-pointer ${
                  textScale === opt.id
                    ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs sm:text-sm">
          <span className="text-slate-600 dark:text-slate-400">
            Kemajuan {isTopik2 ? 'Topik 2' : 'Topik 1'}
          </span>
          <span className="font-mono font-bold tabular-nums text-indigo-700 dark:text-indigo-400">
            {currentVisitedIds.length}/{currentModules.length} ({completionPct}%)
          </span>
        </div>

        {currentBestQuizScore !== null && (
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <span className="text-slate-600 dark:text-slate-400">
              Skor Kuiz Terbaik
            </span>
            <span className="font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
              {currentBestQuizScore}/{currentQuizTotal}
            </span>
          </div>
        )}

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-800 interactive-transition cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Set Semula {isTopik2 ? 'Topik 2' : 'Topik 1'}
          </button>
        ) : (
          <div className="p-3 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 space-y-2">
            <p className="text-xs text-rose-800 dark:text-rose-200 font-medium">
              Padam rekod kemajuan & skor kuiz {isTopik2 ? 'Topik 2' : 'Topik 1'}?
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleResetProgress}
                className="flex-1 py-1.5 px-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
              >
                Ya, Padam
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="flex-1 py-1.5 px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-medium cursor-pointer"
              >
                Batal
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const activeModule = currentModules.find((m) => m.id === currentActiveId);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <div className="min-h-screen bg-[#F3F6FC] dark:bg-[#080D1A] text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Compact Sticky Full-Width Top Header */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#0D1426]/95 backdrop-blur border-b border-slate-200/90 dark:border-slate-800">
        {/* Single Slim Bar: Menu Trigger, Title, Topic Switcher, Font Size & Theme */}
        <div className="h-14 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen((open) => !open)}
              aria-expanded={drawerOpen}
              aria-label="Buka menu modul"
              title="Buka Menu Modul"
              className="inline-flex items-center gap-2 px-3 py-1.5 -ml-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-700 dark:hover:text-indigo-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700 text-xs sm:text-sm font-semibold interactive-transition cursor-pointer shrink-0"
            >
              <Menu className="w-4.5 h-4.5" />
              <span>Menu</span>
            </button>

            <button
              type="button"
              onClick={() => selectModule(isTopik2 ? 't2-konsep' : 'pengenalan')}
              className="font-display font-bold text-sm sm:text-base lg:text-lg tracking-tight text-slate-900 dark:text-slate-50 truncate cursor-pointer whitespace-nowrap"
            >
              <span className="text-indigo-700 dark:text-indigo-400">
                {currentMeta.code}
              </span>
              <span className="mx-1.5 sm:mx-2 text-slate-300 dark:text-slate-600">·</span>
              <span>{currentMeta.subjectTitle}</span>
              {activeModule && (
                <span className="hidden xl:inline text-sm font-normal text-slate-500 dark:text-slate-400">
                  <span className="mx-2 text-slate-300 dark:text-slate-600">/</span>
                  {activeModule.number}. {activeModule.shortTitle}
                </span>
              )}
            </button>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Topic Switcher */}
            <div
              className="flex p-0.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
              role="tablist"
              aria-label="Tukar Topik"
            >
              <button
                type="button"
                role="tab"
                aria-selected={!isTopik2}
                onClick={() => switchTopic('topik1')}
                className={`px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold interactive-transition cursor-pointer whitespace-nowrap ${
                  !isTopik2
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Topik 1
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isTopik2}
                onClick={() => switchTopic('topik2')}
                className={`px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold interactive-transition cursor-pointer whitespace-nowrap ${
                  isTopik2
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Topik 2
              </button>
            </div>

            {/* Quick Text Scale on Desktop */}
            <div className="hidden lg:flex p-0.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              {(
                [
                  { id: 'normal', label: 'A' },
                  { id: 'lg', label: 'A+' },
                  { id: 'xl', label: 'A++' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTextScale(opt.id)}
                  className={`px-2 py-1 rounded-lg text-xs font-mono font-bold interactive-transition cursor-pointer ${
                    textScale === opt.id
                      ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Compact Progress Pill */}
            <span className="hidden md:inline-block font-mono text-xs font-bold tabular-nums px-2.5 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800 whitespace-nowrap">
              {completionPct}%
            </span>

            {/* Dark/Light Toggle */}
            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              aria-label={isDark ? 'Tukar ke Mod Cerah' : 'Tukar ke Mod Gelap'}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400 interactive-transition cursor-pointer whitespace-nowrap shrink-0"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
              <span className="hidden lg:inline">
                {isDark ? 'Cerah' : 'Gelap'}
              </span>
            </button>
          </div>
        </div>

        {/* Thin Full-Width Progress Line */}
        <div className="h-1 w-full bg-slate-200/80 dark:bg-slate-800">
          <div
            className="h-full bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 interactive-transition"
            style={{ width: `${completionPct}%` }}
          />
        </div>
      </header>

      {/* Slide-Over Drawer Overlay (Available on ALL screen sizes via Menu button) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-50 w-84 max-w-[88vw] h-full bg-white dark:bg-[#0D1426] border-r border-slate-200 dark:border-slate-800 flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Menu Penuh & Tetapan
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Tutup menu"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">{renderDrawerContent()}</div>
          </aside>
        </div>
      )}

      {/* Full-Screen Main Content Shell (No Permanent Desktop Sidebar!) */}
      <main className="flex-1 w-full px-4 sm:px-8 lg:px-12 py-7 sm:py-9">
        <div className="max-w-[1360px] mx-auto">
          {/* TOPIK 1 MODULES */}
          {!isTopik2 && (
            <>
              {progress.activeModuleId === 'pengenalan' && (
                <Module1Intro onNextModule={goToNextModule} />
              )}
              {progress.activeModuleId === 'simulator' && (
                <Module2Simulator onNextModule={goToNextModule} />
              )}
              {progress.activeModuleId === 'jenis-kalkulator' && (
                <Module3CalculatorTypes onNextModule={goToNextModule} />
              )}
              {progress.activeModuleId === 'proses' && (
                <Module4ProcessSim onNextModule={goToNextModule} />
              )}
              {progress.activeModuleId === 'plat-nama' && (
                <Module5Nameplate onNextModule={goToNextModule} />
              )}
              {progress.activeModuleId === 'aplikasi' && (
                <Module6Applications onNextModule={goToNextModule} />
              )}
              {progress.activeModuleId === 'peta-minda' && (
                <Module8MindMap onNavigateModule={selectModule} />
              )}
              {progress.activeModuleId === 'kuiz' && (
                <Module7Quiz onQuizComplete={(score) => handleQuizComplete(score)} />
              )}
            </>
          )}

          {/* TOPIK 2 MODULES */}
          {isTopik2 && (
            <>
              {progress.t2ActiveModuleId === 't2-konsep' && (
                <T2Module1Concepts onNextModule={goToNextModule} />
              )}
              {progress.t2ActiveModuleId === 't2-jenis-sim' && (
                <T2Module2ControlSim onNextModule={goToNextModule} />
              )}
              {progress.t2ActiveModuleId === 't2-komponen' && (
                <T2Module3Components onNextModule={goToNextModule} />
              )}
              {progress.t2ActiveModuleId === 't2-pemula' && (
                <T2Module4Starters onNextModule={goToNextModule} />
              )}
              {progress.t2ActiveModuleId === 't2-peta-minda' && (
                <T2Module5MindMap onNavigateModule={selectModule} />
              )}
              {progress.t2ActiveModuleId === 't2-kuiz' && (
                <T2Module6Quiz onQuizComplete={(score) => handleQuizComplete(score)} />
              )}
            </>
          )}

          <footer className="mt-14 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500 dark:text-slate-400">
            <span>
              {currentMeta.code} · {currentMeta.topicTitle}
            </span>
            <span>
              {isTopik2
                ? 'Nota Pembelajaran Interaktif Pemasangan & Kawalan Motor'
                : 'Nota Pembelajaran Interaktif Motor Elektrik Satu Fasa'}
            </span>
          </footer>
        </div>
      </main>
    </div>
  );
}



