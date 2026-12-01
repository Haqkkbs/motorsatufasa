import React, { useState } from 'react';
import { Search, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import {
  REAL_WORLD_APPLICATIONS,
  MOTOR_ADVANTAGES,
  MOTOR_DISADVANTAGES,
  MotorCategory,
} from '../data/motorData';

interface Module6Props {
  onNextModule: () => void;
}

export const Module6Applications: React.FC<Module6Props> = ({ onNextModule }) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | MotorCategory>('Semua');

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

  return (
    <div className="space-y-10">
      <section className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">Modul 06</span>
          <span aria-hidden="true">·</span>
          <span>Objektif 1.5 & 1.6</span>
          <span aria-hidden="true">·</span>
          <span>Rujukan Halaman 17 – 41</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Aplikasi Dunia Sebenar, Kelebihan & Kekurangan
        </h1>
      </section>

      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              Katalog Aplikasi Motor Elektrik Satu Fasa
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 mt-1">
              Cari peralatan atau tapis mengikut kategori motor berdasarkan contoh dalam nota kursus.
            </p>
          </div>
          <span className="text-sm font-mono tabular-nums text-slate-500 dark:text-slate-400">
            Menunjukkan {filteredApps.length} daripada {REAL_WORLD_APPLICATIONS.length} aplikasi
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari peralatan (cth: pam air, kipas, vakum, jam elektrik)..."
              aria-label="Cari aplikasi motor"
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredApps.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredApps.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-1.5">
                    <span className="font-bold text-indigo-700 dark:text-indigo-400">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className={item.torqueLevel === 'Tinggi' ? 'text-teal-700 dark:text-teal-400 font-semibold' : ''}>
                      Daya Kilas {item.torqueLevel}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    {item.device}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {item.requirement}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {item.motorName}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center">
            <p className="text-base text-slate-600 dark:text-slate-400">
              Tiada aplikasi dijumpai bagi carian &ldquo;{searchTerm}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('Semua');
              }}
              className="mt-3 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold cursor-pointer"
            >
              Papar Semua Aplikasi
            </button>
          </div>
        )}
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Kelebihan & Kekurangan Motor Satu Fasa
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 mt-1">
            Ringkasan perbandingan objektif 1.6 daripada halaman 41 nota kursus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/80 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-300">
                Kelebihan (5 Faktor Utama)
              </h3>
            </div>
            <div className="space-y-4">
              {MOTOR_ADVANTAGES.map((pro, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {idx + 1}. {pro.title}
                  </div>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed pl-5">
                    {pro.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-rose-200 dark:border-rose-900/80 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <XCircle className="w-6 h-6 text-rose-600 dark:text-rose-400 shrink-0" />
              <h3 className="text-xl font-bold text-rose-800 dark:text-rose-300">
                Kekurangan (5 Had Utama)
              </h3>
            </div>
            <div className="space-y-4">
              {MOTOR_DISADVANTAGES.map((con, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {idx + 1}. {con.title}
                  </div>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed pl-5">
                    {con.detail}
                  </p>
                </div>
              ))}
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
          Seterusnya: Peta Minda Interaktif
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
