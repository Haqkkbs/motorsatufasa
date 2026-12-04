import React, { useState } from 'react';
import {
  Search,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  REAL_WORLD_APPLICATIONS,
  MOTOR_ADVANTAGES,
  MOTOR_DISADVANTAGES,
  MotorCategory,
} from '../data/motorData';

interface Module6Props {
  page?: 1 | 2;
}

const ITEMS_PER_GRID_PAGE = 6;

export const Module6Applications: React.FC<Module6Props> = ({ page = 1 }) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | MotorCategory>('Semua');
  const [gridPage, setGridPage] = useState<number>(0);

  const categories: ('Semua' | MotorCategory)[] = [
    'Semua',
    'Fasa Belah',
    'Penukartertib',
    'Kutub Terteduh',
    'Segerak',
  ];

  const normalizedQuery = searchTerm.trim().toLowerCase();
  const filteredApps = REAL_WORLD_APPLICATIONS.filter((app) => {
    const matchCategory = selectedCategory === 'Semua' || app.category === selectedCategory;
    const matchSearch =
      normalizedQuery === '' ||
      app.device.toLowerCase().includes(normalizedQuery) ||
      app.motorName.toLowerCase().includes(normalizedQuery) ||
      app.requirement.toLowerCase().includes(normalizedQuery);
    return matchCategory && matchSearch;
  });

  const totalGridPages = Math.max(
    1,
    Math.ceil(filteredApps.length / ITEMS_PER_GRID_PAGE)
  );
  const safeGridPage = Math.min(gridPage, totalGridPages - 1);
  const visibleApps = filteredApps.slice(
    safeGridPage * ITEMS_PER_GRID_PAGE,
    (safeGridPage + 1) * ITEMS_PER_GRID_PAGE
  );

  // PAGE 1: Real-World Applications Catalog (Paginated 3x2 grid — zero scroll!)
  if (page === 1) {
    return (
      <div className="h-full flex flex-col gap-3.5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
                Modul 06
              </span>
              <span aria-hidden="true">·</span>
              <span>Objektif 1.5 · Rujukan Halaman 17 – 36</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Katalog Aplikasi Dunia Sebenar Motor 1 Fasa
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-sm font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {filteredApps.length} aplikasi
            </span>
            {totalGridPages > 1 && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={safeGridPage === 0}
                  onClick={() => setGridPage((p) => Math.max(0, p - 1))}
                  aria-label="Halaman aplikasi sebelum"
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-mono text-xs font-bold tabular-nums px-2 text-slate-700 dark:text-slate-300">
                  {safeGridPage + 1}/{totalGridPages}
                </span>
                <button
                  type="button"
                  disabled={safeGridPage >= totalGridPages - 1}
                  onClick={() =>
                    setGridPage((p) => Math.min(totalGridPages - 1, p + 1))
                  }
                  aria-label="Halaman aplikasi seterusnya"
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setGridPage(0);
              }}
              placeholder="Cari peralatan (cth: pam air, kipas, vakum, jam elektrik)..."
              aria-label="Cari aplikasi motor"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setGridPage(0);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {visibleApps.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 flex-1">
            {visibleApps.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-2.5"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                    <span className="font-bold text-indigo-700 dark:text-indigo-400">
                      {item.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        item.torqueLevel === 'Tinggi'
                          ? 'text-teal-700 dark:text-teal-400 font-semibold'
                          : ''
                      }
                    >
                      Daya Kilas {item.torqueLevel}
                    </span>
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                    {item.device}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-snug">
                    {item.requirement}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {item.motorName}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center">
            <p className="text-base text-slate-600 dark:text-slate-400">
              Tiada aplikasi dijumpai bagi carian &ldquo;{searchTerm}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('Semua');
                setGridPage(0);
              }}
              className="mt-3 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold cursor-pointer"
            >
              Papar Semua Aplikasi
            </button>
          </div>
        )}
      </div>
    );
  }

  // PAGE 2: Pros & Cons (5 Advantages vs 5 Disadvantages side by side)
  return (
    <div className="h-full flex flex-col gap-4">
      <div>
        <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
            Modul 06
          </span>
          <span aria-hidden="true">·</span>
          <span>Objektif 1.6 · Rujukan Halaman 41</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Kelebihan &amp; Kekurangan Motor Satu Fasa
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 flex-1">
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/80 bg-white dark:bg-slate-900 p-5 flex flex-col gap-3">
          <div className="flex items-center gap-2 pb-2.5 border-b border-slate-200 dark:border-slate-800">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h2 className="text-lg sm:text-xl font-bold text-emerald-800 dark:text-emerald-300">
              Kelebihan (5 Faktor Utama)
            </h2>
          </div>
          <div className="space-y-3">
            {MOTOR_ADVANTAGES.map((pro, idx) => (
              <div key={idx}>
                <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                  {idx + 1}. {pro.title}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-snug pl-4 mt-0.5">
                  {pro.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-rose-200 dark:border-rose-900/80 bg-white dark:bg-slate-900 p-5 flex flex-col gap-3">
          <div className="flex items-center gap-2 pb-2.5 border-b border-slate-200 dark:border-slate-800">
            <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
            <h2 className="text-lg sm:text-xl font-bold text-rose-800 dark:text-rose-300">
              Kekurangan (5 Had Utama)
            </h2>
          </div>
          <div className="space-y-3">
            {MOTOR_DISADVANTAGES.map((con, idx) => (
              <div key={idx}>
                <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                  {idx + 1}. {con.title}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-snug pl-4 mt-0.5">
                  {con.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
