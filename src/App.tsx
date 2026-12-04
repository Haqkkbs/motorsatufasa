import React, { useCallback, useEffect, useState } from 'react';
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
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { COURSE_META, MODULES } from './data/motorData';
import { T2_COURSE_META, T2_MODULES } from './data/topik2Data';
import { SlideStage } from './components/SlideStage';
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

const STORAGE_KEY_PROGRESS = 'see20132_motor_deck_v3';
const STORAGE_KEY_THEME = 'see20132_motor_theme_v1';
const STORAGE_KEY_FONT = 'see20132_motor_font_v1';

type TextScale = 'normal' | 'lg' | 'xl';
type TopicId = 'topik1' | 'topik2';

interface SlidePageDef {
  id: string;
  moduleId: string;
  title: string;
  shortTitle: string;
  subPage?: 1 | 2 | 3;
}

const TOPIK1_PAGES: SlidePageDef[] = [
  {
    id: 't1-intro-1',
    moduleId: 'pengenalan',
    title: 'Pengenalan & Hasil Pembelajaran',
    shortTitle: 'Pengenalan & Objektif',
    subPage: 1,
  },
  {
    id: 't1-intro-2',
    moduleId: 'pengenalan',
    title: 'Simbol Motor AT/AU & Galeri PDF',
    shortTitle: 'Simbol & Galeri PDF',
    subPage: 2,
  },
  {
    id: 't1-intro-3',
    moduleId: 'pengenalan',
    title: 'Rajah Interaktif Binaan Asas',
    shortTitle: 'Rajah Binaan Asas',
    subPage: 3,
  },
  {
    id: 't1-sim-1',
    moduleId: 'simulator',
    title: 'Konsep Segerak vs Konsep Aruhan',
    shortTitle: 'Segerak vs Aruhan',
    subPage: 1,
  },
  {
    id: 't1-sim-2',
    moduleId: 'simulator',
    title: 'Simulator Suis Empar & Arah Putaran',
    shortTitle: 'Simulator Suis Empar',
    subPage: 2,
  },
  {
    id: 't1-calc-1',
    moduleId: 'jenis-kalkulator',
    title: 'Kalkulator Kuasa (HP ↔ W ↔ kW)',
    shortTitle: 'Kalkulator Kuasa',
    subPage: 1,
  },
  {
    id: 't1-calc-2',
    moduleId: 'jenis-kalkulator',
    title: 'Jadual 9 Jenis Motor AC 1 Fasa',
    shortTitle: '9 Jenis Motor AC',
    subPage: 2,
  },
  {
    id: 't1-proc-1',
    moduleId: 'proses',
    title: 'Simulasi Proses Permulaan & Kendalian',
    shortTitle: 'Proses Permulaan',
  },
  {
    id: 't1-plate-1',
    moduleId: 'plat-nama',
    title: '9 Maklumat Penting Plat Nama',
    shortTitle: '9 Spec Plat Nama',
    subPage: 1,
  },
  {
    id: 't1-plate-2',
    moduleId: 'plat-nama',
    title: 'Kajian Kes Plat Nama (Contoh 1–3)',
    shortTitle: 'Kajian Kes Plat Nama',
    subPage: 2,
  },
  {
    id: 't1-app-1',
    moduleId: 'aplikasi',
    title: 'Katalog Aplikasi Dunia Sebenar',
    shortTitle: 'Aplikasi Sebenar',
    subPage: 1,
  },
  {
    id: 't1-app-2',
    moduleId: 'aplikasi',
    title: 'Kelebihan vs Kekurangan Motor 1 Fasa',
    shortTitle: 'Kelebihan & Kekurangan',
    subPage: 2,
  },
  {
    id: 't1-mindmap',
    moduleId: 'peta-minda',
    title: 'Peta Minda Interaktif Topik 1',
    shortTitle: 'Peta Minda Topik 1',
  },
  {
    id: 't1-quiz',
    moduleId: 'kuiz',
    title: 'Kuiz Formatif & Padanan Topik 1',
    shortTitle: 'Kuiz Topik 1',
  },
];

const TOPIK2_PAGES: SlidePageDef[] = [
  {
    id: 't2-konsep-1',
    moduleId: 't2-konsep',
    title: 'Pengenalan & Hasil Pembelajaran Topik 2',
    shortTitle: 'Pengenalan & Objektif',
    subPage: 1,
  },
  {
    id: 't2-konsep-2',
    moduleId: 't2-konsep',
    title: '4 Konsep Asas Perlindungan Motor',
    shortTitle: '4 Konsep Perlindungan',
    subPage: 2,
  },
  {
    id: 't2-konsep-3',
    moduleId: 't2-konsep',
    title: '5 Fungsi Kawalan Motor Elektrik',
    shortTitle: '5 Fungsi Kawalan',
    subPage: 3,
  },
  {
    id: 't2-sim-1',
    moduleId: 't2-jenis-sim',
    title: '3 Jenis Kawalan (Manual, Separa Auto, Auto)',
    shortTitle: '3 Jenis Kawalan',
    subPage: 1,
  },
  {
    id: 't2-sim-2',
    moduleId: 't2-jenis-sim',
    title: 'Simulator Litar Kawalan (DOL & Suis Apung)',
    shortTitle: 'Simulator DOL & Apung',
    subPage: 2,
  },
  {
    id: 't2-komp-1',
    moduleId: 't2-komponen',
    title: '10 Komponen Kawalan Motor (PDF)',
    shortTitle: '10 Komponen Kawalan',
  },
  {
    id: 't2-pemula-1',
    moduleId: 't2-pemula',
    title: 'Turutan Litar Pemula (DOL & Suis Apung)',
    shortTitle: 'Turutan Litar Pemula',
    subPage: 1,
  },
  {
    id: 't2-pemula-2',
    moduleId: 't2-pemula',
    title: 'Senarai Semak Keselamatan & Amali',
    shortTitle: 'Senarai Semak Amali',
    subPage: 2,
  },
  {
    id: 't2-mindmap',
    moduleId: 't2-peta-minda',
    title: 'Peta Minda Interaktif Topik 2',
    shortTitle: 'Peta Minda Topik 2',
  },
  {
    id: 't2-quiz',
    moduleId: 't2-kuiz',
    title: 'Kuiz Formatif & Padanan Topik 2',
    shortTitle: 'Kuiz Topik 2',
  },
];

interface SavedProgress {
  activeTopic: TopicId;
  activePageId: string;
  visitedPageIds: string[];
  bestQuizScore: number | null;
  t2ActivePageId: string;
  t2VisitedPageIds: string[];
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
  const validT1 = new Set(TOPIK1_PAGES.map((p) => p.id));
  const validT2 = new Set(TOPIK2_PAGES.map((p) => p.id));

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_PROGRESS);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedProgress>;
      const visited = Array.isArray(parsed.visitedPageIds)
        ? parsed.visitedPageIds.filter((id) => validT1.has(id))
        : [TOPIK1_PAGES[0].id];
      const active =
        typeof parsed.activePageId === 'string' && validT1.has(parsed.activePageId)
          ? parsed.activePageId
          : TOPIK1_PAGES[0].id;
      if (!visited.includes(active)) visited.push(active);

      const t2Visited = Array.isArray(parsed.t2VisitedPageIds)
        ? parsed.t2VisitedPageIds.filter((id) => validT2.has(id))
        : [TOPIK2_PAGES[0].id];
      const t2Active =
        typeof parsed.t2ActivePageId === 'string' && validT2.has(parsed.t2ActivePageId)
          ? parsed.t2ActivePageId
          : TOPIK2_PAGES[0].id;
      if (!t2Visited.includes(t2Active)) t2Visited.push(t2Active);

      return {
        activeTopic: parsed.activeTopic === 'topik2' ? 'topik2' : 'topik1',
        activePageId: active,
        visitedPageIds: visited.length > 0 ? visited : [TOPIK1_PAGES[0].id],
        bestQuizScore: typeof parsed.bestQuizScore === 'number' ? parsed.bestQuizScore : null,
        t2ActivePageId: t2Active,
        t2VisitedPageIds: t2Visited.length > 0 ? t2Visited : [TOPIK2_PAGES[0].id],
        t2BestQuizScore:
          typeof parsed.t2BestQuizScore === 'number' ? parsed.t2BestQuizScore : null,
      };
    }
  } catch {
    // Fallback cleanly
  }
  return {
    activeTopic: 'topik1',
    activePageId: TOPIK1_PAGES[0].id,
    visitedPageIds: [TOPIK1_PAGES[0].id],
    bestQuizScore: null,
    t2ActivePageId: TOPIK2_PAGES[0].id,
    t2VisitedPageIds: [TOPIK2_PAGES[0].id],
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
  return 'normal';
}

export default function App() {
  const [progress, setProgress] = useState<SavedProgress>(loadInitialProgress);
  const [isDark, setIsDark] = useState<boolean>(loadInitialTheme);
  const [textScale, setTextScale] = useState<TextScale>(loadInitialFontScale);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  const isTopik2 = progress.activeTopic === 'topik2';
  const currentModules = isTopik2 ? T2_MODULES : MODULES;
  const currentPages = isTopik2 ? TOPIK2_PAGES : TOPIK1_PAGES;
  const currentMeta = isTopik2 ? T2_COURSE_META : COURSE_META;
  const currentActivePageId = isTopik2 ? progress.t2ActivePageId : progress.activePageId;
  const currentVisitedPageIds = isTopik2 ? progress.t2VisitedPageIds : progress.visitedPageIds;
  const currentBestQuizScore = isTopik2 ? progress.t2BestQuizScore : progress.bestQuizScore;
  const currentQuizTotal = isTopik2 ? 12 : 15;

  const activePageIndex = Math.max(
    0,
    currentPages.findIndex((p) => p.id === currentActivePageId)
  );
  const activePage = currentPages[activePageIndex] || currentPages[0];
  const activeModule = currentModules.find((m) => m.id === activePage.moduleId);
  const isFirstPage = activePageIndex === 0;
  const isLastPage = activePageIndex === currentPages.length - 1;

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

  const switchTopic = useCallback((topic: TopicId) => {
    setProgress((prev) => ({
      ...prev,
      activeTopic: topic,
    }));
    setDrawerOpen(false);
    setConfirmReset(false);
  }, []);

  const selectPage = useCallback((pageId: string) => {
    setProgress((prev) => {
      if (prev.activeTopic === 'topik2') {
        const visited = prev.t2VisitedPageIds.includes(pageId)
          ? prev.t2VisitedPageIds
          : [...prev.t2VisitedPageIds, pageId];
        return {
          ...prev,
          t2ActivePageId: pageId,
          t2VisitedPageIds: visited,
        };
      }
      const visited = prev.visitedPageIds.includes(pageId)
        ? prev.visitedPageIds
        : [...prev.visitedPageIds, pageId];
      return {
        ...prev,
        activePageId: pageId,
        visitedPageIds: visited,
      };
    });
    setDrawerOpen(false);
    setConfirmReset(false);
  }, []);

  const jumpToModule = useCallback(
    (moduleId: string) => {
      const target = currentPages.find((p) => p.moduleId === moduleId);
      if (target) selectPage(target.id);
    },
    [currentPages, selectPage]
  );

  const goToPrevPage = useCallback(() => {
    if (activePageIndex > 0) {
      selectPage(currentPages[activePageIndex - 1].id);
    }
  }, [activePageIndex, currentPages, selectPage]);

  const goToNextPage = useCallback(() => {
    if (activePageIndex < currentPages.length - 1) {
      selectPage(currentPages[activePageIndex + 1].id);
    } else if (!isTopik2) {
      switchTopic('topik2');
    }
  }, [activePageIndex, currentPages, isTopik2, selectPage, switchTopic]);

  // Keyboard shortcuts: Escape closes drawer; ArrowLeft / ArrowRight flips slides
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
        return;
      }
      if (drawerOpen) return;
      if (document.querySelector('[role="dialog"]')) return;
      const tag = (document.activeElement?.tagName || '').toUpperCase();
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToNextPage();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPrevPage();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, goToNextPage, goToPrevPage]);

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
          t2VisitedPageIds: [TOPIK2_PAGES[0].id],
          t2ActivePageId: TOPIK2_PAGES[0].id,
          t2BestQuizScore: null,
        };
      }
      return {
        ...prev,
        visitedPageIds: [TOPIK1_PAGES[0].id],
        activePageId: TOPIK1_PAGES[0].id,
        bestQuizScore: null,
      };
    });
    setConfirmReset(false);
    setDrawerOpen(false);
  };

  const completionPct = Math.round(
    (currentVisitedPageIds.length / currentPages.length) * 100
  );

  const renderActiveSlide = () => {
    if (!isTopik2) {
      switch (activePage.id) {
        case 't1-intro-1':
          return <Module1Intro page={1} />;
        case 't1-intro-2':
          return <Module1Intro page={2} />;
        case 't1-intro-3':
          return <Module1Intro page={3} />;
        case 't1-sim-1':
          return <Module2Simulator page={1} />;
        case 't1-sim-2':
          return <Module2Simulator page={2} />;
        case 't1-calc-1':
          return <Module3CalculatorTypes page={1} />;
        case 't1-calc-2':
          return <Module3CalculatorTypes page={2} />;
        case 't1-proc-1':
          return <Module4ProcessSim />;
        case 't1-plate-1':
          return <Module5Nameplate page={1} />;
        case 't1-plate-2':
          return <Module5Nameplate page={2} />;
        case 't1-app-1':
          return <Module6Applications page={1} />;
        case 't1-app-2':
          return <Module6Applications page={2} />;
        case 't1-mindmap':
          return <Module8MindMap onNavigateModule={jumpToModule} />;
        case 't1-quiz':
          return <Module7Quiz onQuizComplete={(score) => handleQuizComplete(score)} />;
        default:
          return <Module1Intro page={1} />;
      }
    }

    switch (activePage.id) {
      case 't2-konsep-1':
        return <T2Module1Concepts page={1} />;
      case 't2-konsep-2':
        return <T2Module1Concepts page={2} />;
      case 't2-konsep-3':
        return <T2Module1Concepts page={3} />;
      case 't2-sim-1':
        return <T2Module2ControlSim page={1} />;
      case 't2-sim-2':
        return <T2Module2ControlSim page={2} />;
      case 't2-komp-1':
        return <T2Module3Components />;
      case 't2-pemula-1':
        return <T2Module4Starters page={1} />;
      case 't2-pemula-2':
        return <T2Module4Starters page={2} />;
      case 't2-mindmap':
        return <T2Module5MindMap onNavigateModule={jumpToModule} />;
      case 't2-quiz':
        return <T2Module6Quiz onQuizComplete={(score) => handleQuizComplete(score)} />;
      default:
        return <T2Module1Concepts page={1} />;
    }
  };

  const renderDrawerContent = () => (
    <div className="flex flex-col h-full">
      {/* Course Identity + Topic Switcher */}
      <div className="p-4 border-b border-slate-200/90 dark:border-slate-800 bg-gradient-to-br from-indigo-50/80 via-white to-teal-50/50 dark:from-indigo-950/40 dark:via-slate-900 dark:to-teal-950/20 space-y-3">
        <div>
          <div className="text-xs font-mono font-bold text-indigo-700 dark:text-indigo-400">
            {currentMeta.code}
          </div>
          <div className="text-base font-bold font-display text-slate-900 dark:text-slate-50 mt-0.5 leading-snug">
            {currentMeta.subjectTitle}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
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
            className={`px-3 py-1.5 rounded-lg text-xs font-bold interactive-transition cursor-pointer text-center ${
              !isTopik2
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Topik 1 ({TOPIK1_PAGES.length} Hal.)
            <span className="block text-[10px] font-normal opacity-85 truncate">
              Motor 1 Fasa
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isTopik2}
            onClick={() => switchTopic('topik2')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold interactive-transition cursor-pointer text-center ${
              isTopik2
                ? 'bg-teal-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Topik 2 ({TOPIK2_PAGES.length} Hal.)
            <span className="block text-[10px] font-normal opacity-85 truncate">
              Kawalan Motor
            </span>
          </button>
        </div>
      </div>

      {/* Grouped Module -> Page Navigator */}
      <nav
        className="flex-1 overflow-y-auto p-3 space-y-3"
        aria-label="Senarai Halaman Pembelajaran"
      >
        {currentModules.map((mod) => {
          const Icon = MODULE_ICONS[mod.id] || BookOpen;
          const iconColor =
            MODULE_ICON_COLORS[mod.id] || 'text-indigo-600 dark:text-indigo-400';
          const modPages = currentPages.filter((p) => p.moduleId === mod.id);

          return (
            <div key={mod.id} className="space-y-1">
              <div className="px-2 py-1 flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                <Icon className={`w-3.5 h-3.5 shrink-0 ${iconColor}`} />
                <span className="truncate">
                  {mod.number}. {mod.shortTitle}
                </span>
              </div>

              <div className="space-y-1 pl-1">
                {modPages.map((pg) => {
                  const globalIdx = currentPages.findIndex((p) => p.id === pg.id);
                  const isActive = pg.id === activePage.id;
                  const isVisited = currentVisitedPageIds.includes(pg.id);

                  return (
                    <button
                      key={pg.id}
                      type="button"
                      onClick={() => selectPage(pg.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl interactive-transition cursor-pointer flex items-center justify-between gap-2 border ${
                        isActive
                          ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-700 text-indigo-950 dark:text-indigo-100 shadow-xs'
                          : 'bg-transparent border-transparent text-slate-700 dark:text-slate-200 hover:bg-slate-100/90 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-medium truncate flex items-center gap-2">
                        <span
                          className={`font-mono text-[11px] font-bold px-1.5 py-0.5 rounded-md shrink-0 ${
                            isActive
                              ? 'bg-indigo-600 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {globalIdx + 1}
                        </span>
                        <span className="truncate">{pg.shortTitle}</span>
                      </span>
                      {isVisited && (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                          aria-label="Selesai dibuka"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Controls & Progress */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-3 bg-slate-50/90 dark:bg-slate-950/50">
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

        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-600 dark:text-slate-400">
            Kemajuan {isTopik2 ? 'Topik 2' : 'Topik 1'}
          </span>
          <span className="font-mono font-bold tabular-nums text-indigo-700 dark:text-indigo-400">
            {currentVisitedPageIds.length}/{currentPages.length} Hal. ({completionPct}%)
          </span>
        </div>

        {currentBestQuizScore !== null && (
          <div className="flex items-center justify-between text-xs">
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
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-800 interactive-transition cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Set Semula {isTopik2 ? 'Topik 2' : 'Topik 1'}
          </button>
        ) : (
          <div className="p-2.5 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 space-y-2">
            <p className="text-xs text-rose-800 dark:text-rose-200 font-medium">
              Padam rekod kemajuan &amp; skor kuiz {isTopik2 ? 'Topik 2' : 'Topik 1'}?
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

  return (
    <div className="h-dvh overflow-hidden bg-[#F3F6FC] dark:bg-[#080D1A] text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Compact Top Header */}
      <header className="shrink-0 z-30 bg-white/95 dark:bg-[#0D1426]/95 backdrop-blur border-b border-slate-200/90 dark:border-slate-800">
        <div className="h-13 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen((open) => !open)}
              aria-expanded={drawerOpen}
              aria-label="Buka menu halaman"
              title="Buka Menu Halaman"
              className="inline-flex items-center gap-2 px-3 py-1.5 -ml-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-700 dark:hover:text-indigo-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700 text-xs sm:text-sm font-semibold interactive-transition cursor-pointer shrink-0"
            >
              <Menu className="w-4 h-4" />
              <span>Menu</span>
            </button>

            <button
              type="button"
              onClick={() => selectPage(currentPages[0].id)}
              className="font-display font-bold text-sm sm:text-base tracking-tight text-slate-900 dark:text-slate-50 truncate cursor-pointer whitespace-nowrap"
            >
              <span className="text-indigo-700 dark:text-indigo-400">
                {currentMeta.code}
              </span>
              <span className="mx-1.5 text-slate-300 dark:text-slate-600">·</span>
              <span>{currentMeta.subjectTitle}</span>
              {activeModule && (
                <span className="hidden xl:inline text-xs sm:text-sm font-normal text-slate-500 dark:text-slate-400">
                  <span className="mx-2 text-slate-300 dark:text-slate-600">/</span>
                  {activePage.shortTitle}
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

      {/* Slide-Over Menu Drawer (Appears ONLY when Menu button is pressed) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-50 w-84 max-w-[88vw] h-full bg-white dark:bg-[#0D1426] border-r border-slate-200 dark:border-slate-800 flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Senarai Halaman &amp; Tetapan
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

      {/* Single-Screen Slide Stage (Zero Vertical Page Scroll + Automatic Overflow Popup) */}
      <main className="flex-1 min-h-0 overflow-hidden">
        <SlideStage
          pageKey={activePage.id}
          pageTitle={activePage.title}
          pageSubtitle={`${currentMeta.code} · ${isTopik2 ? 'Topik 2' : 'Topik 1'} · Halaman ${activePageIndex + 1} / ${currentPages.length}`}
        >
          {renderActiveSlide()}
        </SlideStage>
      </main>

      {/* Bottom 1-Page Presentation Navigation Bar */}
      <footer className="shrink-0 z-20 bg-white/95 dark:bg-[#0D1426]/95 backdrop-blur border-t border-slate-200/90 dark:border-slate-800">
        <div className="h-14 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Left: Previous Page */}
          <button
            type="button"
            onClick={goToPrevPage}
            disabled={isFirstPage}
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 disabled:opacity-35 disabled:cursor-not-allowed interactive-transition cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Halaman Sebelum</span>
            <span className="sm:hidden">Sebelum</span>
          </button>

          {/* Center: Page Indicator + Interactive Slide Dots */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              title="Klik untuk pilih halaman lain"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100/90 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 text-xs sm:text-sm interactive-transition cursor-pointer min-w-0"
            >
              <span className="font-mono font-bold tabular-nums text-indigo-700 dark:text-indigo-400 shrink-0">
                {activePageIndex + 1} / {currentPages.length}
              </span>
              <span className="hidden md:inline text-slate-300 dark:text-slate-700">·</span>
              <span className="hidden md:inline font-medium text-slate-700 dark:text-slate-200 truncate max-w-[240px] lg:max-w-[340px]">
                {activePage.shortTitle}
              </span>
            </button>

            <div className="hidden xl:flex items-center gap-1.5" aria-label="Navigasi pantas halaman">
              {currentPages.map((pg, idx) => {
                const isCurrent = idx === activePageIndex;
                const isVisited = currentVisitedPageIds.includes(pg.id);
                return (
                  <button
                    key={pg.id}
                    type="button"
                    onClick={() => selectPage(pg.id)}
                    title={`Halaman ${idx + 1}: ${pg.shortTitle}`}
                    aria-label={`Pergi ke Halaman ${idx + 1}: ${pg.shortTitle}`}
                    className={`h-2 rounded-full interactive-transition cursor-pointer ${
                      isCurrent
                        ? isTopik2
                          ? 'w-6 bg-teal-600'
                          : 'w-6 bg-indigo-600'
                        : isVisited
                          ? 'w-2 bg-emerald-400/80 dark:bg-emerald-600/80 hover:bg-indigo-400'
                          : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-indigo-400'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Right: Next Page */}
          <button
            type="button"
            onClick={goToNextPage}
            disabled={isLastPage && isTopik2}
            className={`inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold interactive-transition whitespace-nowrap ${
              isLastPage && isTopik2
                ? 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed'
                : isTopik2
                  ? 'bg-teal-600 hover:bg-teal-700 text-white shadow-xs cursor-pointer'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs cursor-pointer'
            }`}
          >
            <span>
              {isLastPage
                ? isTopik2
                  ? 'Tamat Topik 2'
                  : 'Ke Topik 2'
                : 'Halaman Seterusnya'}
            </span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}
