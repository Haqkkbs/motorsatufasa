import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  Cpu,
  Filter,
  Hand,
  Terminal,
  Zap,
} from 'lucide-react';
import {
  T2_COMPONENTS,
  T2ComponentCategory,
} from '../../data/topik2Data';
import { PdfFigure } from '../PdfFigure';
import { StudentFaqSection, StudentFaqItem } from '../StudentFaqSection';

const T2_COMPONENT_FAQS: StudentFaqItem[] = [
  {
    question: 'Apa beza NO dengan NC — mana satu untuk butang START, mana satu untuk butang STOP?',
    shortAnswer: 'NO (Normally Open) = Butang START (Hijau). NC (Normally Closed) = Butang STOP (Merah).',
    explanation:
      'NO maksudnya asal TAK BERSAMBUNG — bila ditekan baru arus lalu untuk hidupkan motor. NC pula asal BERSAMBUNG — arus memang lalu melaluinya, tapi bila kita tekan butang STOP, sambungan terputus dan motor terus berhenti.',
    analogy:
      'NO macam loceng rumah (tekan baru bunyi = START). NC macam suis lampu peti sejuk (bila ditekan, sambungan putus = STOP).',
  },
  {
    question: 'Kenapa kita kena pakai Penyentuh (Contactor) dan bukan suis biasa saja untuk hidupkan motor?',
    shortAnswer: 'Sebab motor tarik arus besar — penyentuh asingkan suis tekan di tangan (arus kecil) dengan talian kuasa besar motor.',
    explanation:
      'Dengan penyentuh, kita tekan butang kecil dengan selamat, gegelung A1-A2 jadi magnet, lalu tarik sesentuh kuasa besar (L1-L2-L3) untuk sambungkan motor. Selain itu, penyentuh ada fungsi "kunci sendiri" (holding contact 13-14) supaya motor tak terus mati bila jari dilepaskan dari butang START — dan bila elektrik blackout, motor tak hidup mengejut sendiri.',
    analogy:
      'Macam guna alat kawalan jauh (remote) untuk buka pagar besi yang berat — jari kita cuma tekan butang kecil, tapi kerja berat dibuat oleh mekanisme penyentuh.',
  },
  {
    question: 'Kenapa TOR (Geganti Beban Lampau) guna pin 95-96 untuk potong litar kawalan, bukan potong terus wayar besar motor?',
    shortAnswer: 'Sebab potong litar kawalan jauh lebih pantas, selamat dan tak keluarkan percikan api besar.',
    explanation:
      'Bila motor terlebih beban dan panas, kepingan dwilogam dalam TOR membengkok lalu membuka sesentuh NC (95-96). Bila 95-96 terputus, elektrik ke gegelung penyentuh (A1-A2) terus mati — jadi penyentuh melepaskan kesemua 3 fasa bekalan motor serentak! Pada masa sama, pin 97-98 (NO) tertutup untuk nyalakan lampu amaran TRIP.',
    analogy:
      'Macam pengawal keselamatan telefon bilik kawalan suruh tutup suis utama — lebih cepat dan selamat daripada dia tahan pintu besar dengan tangan sendiri.',
  },
];

interface T2Module3ComponentsProps {
  onNextModule: () => void;
}

const CATEGORIES: ('Semua' | T2ComponentCategory)[] = [
  'Semua',
  'Suis & Input',
  'Pensuisan & Geganti',
  'Perlindungan & Kawalan Laju',
  'Pengesan & Automasi',
];

export const T2Module3Components: React.FC<T2Module3ComponentsProps> = ({
  onNextModule,
}) => {
  const [activeCategory, setActiveCategory] = useState<'Semua' | T2ComponentCategory>('Semua');
  const [selectedId, setSelectedId] = useState<string>(T2_COMPONENTS[0].id);
  const [isPressed, setIsPressed] = useState<boolean>(false);

  const filteredComponents = useMemo(() => {
    if (activeCategory === 'Semua') return T2_COMPONENTS;
    return T2_COMPONENTS.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const activeComponent =
    filteredComponents.find((c) => c.id === selectedId) ||
    filteredComponents[0] ||
    T2_COMPONENTS[0];

  const handleCategoryChange = (cat: 'Semua' | T2ComponentCategory) => {
    setActiveCategory(cat);
    const nextList =
      cat === 'Semua'
        ? T2_COMPONENTS
        : T2_COMPONENTS.filter((c) => c.category === cat);
    if (nextList.length > 0 && !nextList.some((c) => c.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
            Topik 2 · Modul 03
          </span>
          <span aria-hidden="true">·</span>
          <span>Objektif 2.3 (Halaman 19 – 30)</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          10 Jenis, Simbol & Komponen Kawalan Motor
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Tapis mengikut kategori dan pilih setiap komponen untuk meneliti rajah asal nota PDF, punca terminal piawai (NO/NC/COM/A1-A2), serta prinsip kendaliannya.
        </p>
      </section>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 mr-1">
          <Filter className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          Kategori:
        </span>
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          const count =
            cat === 'Semua'
              ? T2_COMPONENTS.length
              : T2_COMPONENTS.filter((c) => c.category === cat).length;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`px-3.5 py-2 rounded-xl border text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
              }`}
            >
              {cat}{' '}
              <span className={`font-mono text-xs ml-1 ${active ? 'opacity-90' : 'opacity-60'}`}>
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Component Explorer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Component List */}
        <div className="lg:col-span-4 space-y-2">
          {filteredComponents.map((comp) => {
            const isSelected = comp.id === activeComponent.id;
            const globalIdx = T2_COMPONENTS.findIndex((c) => c.id === comp.id) + 1;
            return (
              <button
                key={comp.id}
                type="button"
                onClick={() => setSelectedId(comp.id)}
                className={`w-full text-left p-4 rounded-xl border interactive-transition cursor-pointer flex items-start justify-between gap-3 ${
                  isSelected
                    ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-400 dark:border-indigo-600 shadow-xs'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      {String(globalIdx).padStart(2, '0')}
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
                      {comp.category}
                    </span>
                  </div>
                  <div className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5 leading-snug">
                    {comp.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {comp.englishName} · {comp.pageRef}
                  </div>
                </div>
                <ChevronRight
                  className={`w-5 h-5 shrink-0 mt-1 interactive-transition ${
                    isSelected
                      ? 'text-indigo-600 dark:text-indigo-400 translate-x-0.5'
                      : 'text-slate-400'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right: Component Inspector */}
        <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="text-sm font-mono font-semibold text-teal-700 dark:text-teal-400">
                {activeComponent.category} · {activeComponent.pageRef}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 mt-1">
                {activeComponent.name}
              </h2>
              <p className="text-sm sm:text-base font-medium text-slate-500 dark:text-slate-400">
                {activeComponent.englishName}
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
              <Cpu className="w-6 h-6" />
            </div>
          </div>

          <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed">
            {activeComponent.summary}
          </p>

          {/* Primary (+ optional Secondary) Real PDF Figure */}
          <div
            className={`grid grid-cols-1 ${
              activeComponent.secondaryImageUrl ? 'md:grid-cols-2' : ''
            } gap-4`}
          >
            <PdfFigure
              src={activeComponent.imageUrl}
              alt={activeComponent.imageCaption}
              caption={activeComponent.imageCaption}
              pageRef={activeComponent.pageRef}
              aspectClass="max-h-80"
            />
            {activeComponent.secondaryImageUrl && activeComponent.secondaryImageCaption && (
              <PdfFigure
                src={activeComponent.secondaryImageUrl}
                alt={activeComponent.secondaryImageCaption}
                caption={activeComponent.secondaryImageCaption}
                pageRef="Halaman 20"
                aspectClass="max-h-80"
              />
            )}
          </div>

          {/* Working Details */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" />
              Prinsip Kendalian & Ciri Penting
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {activeComponent.workingDetails.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <ChevronRight className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-1" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Terminal Reference Table */}
          <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Panduan Punca / Terminal Piawai
            </h3>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-sm sm:text-base">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                    <th className="py-3 px-4 font-semibold">Punca / Label</th>
                    <th className="py-3 px-4 font-semibold">Fungsi & Keadaan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {activeComponent.terminals.map((t, idx) => (
                    <tr
                      key={idx}
                      className="bg-white dark:bg-slate-900/60 hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                    >
                      <td className="py-3 px-4 font-mono font-bold text-indigo-700 dark:text-indigo-300 whitespace-nowrap">
                        {t.code}
                      </td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-200 leading-relaxed">
                        {t.meaning}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Mini Interactive NO vs NC Contact Tester */}
      <section className="rounded-2xl border border-indigo-200 dark:border-indigo-900 bg-gradient-to-br from-indigo-50/70 via-white to-teal-50/60 dark:from-indigo-950/35 dark:via-slate-900 dark:to-teal-950/25 p-6 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
              Ujian Interaktif Kontak Kawalan (Hal. 21 & 22)
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">
              Penguji Kontak NO (Lazim Terbuka) vs NC (Lazim Tertutup)
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Klik atau tahan butang di bawah untuk melihat bagaimana punca NO (1–2 / 13–14) dan NC (3–4 / 21–22) bertukar keadaan serentak apabila digiatkan.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsPressed((p) => !p)}
            onMouseDown={() => setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            onMouseLeave={() => setIsPressed(false)}
            className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-base interactive-transition cursor-pointer shadow-sm whitespace-nowrap select-none ${
              isPressed
                ? 'bg-emerald-600 text-white scale-[0.98]'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
          >
            <Hand className="w-5 h-5" />
            {isPressed ? 'DITEKAN / BERTENAGA (Lepas untuk asal)' : 'Tekan & Tahan Punat / Gegelung'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* NO Contact Visual */}
          <div
            className={`rounded-xl border p-5 space-y-4 interactive-transition ${
              isPressed
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Kontak NO (Normally Open)
                </div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Punat Hijau (1–2) · Penyentuh (13–14)
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-lg font-mono text-xs font-bold ${
                  isPressed
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {isPressed ? 'TERTUTUP · ARUS MENGALIR' : 'TERBUKA · TIADA ARUS'}
              </span>
            </div>

            <svg viewBox="0 0 320 90" className="w-full h-24" role="img" aria-label="Rajah kontak NO">
              {/* Left wire */}
              <line
                x1="20"
                y1="52"
                x2="115"
                y2="52"
                stroke={isPressed ? '#059669' : '#64748B'}
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Right wire */}
              <line
                x1="205"
                y1="52"
                x2="300"
                y2="52"
                stroke={isPressed ? '#059669' : '#64748B'}
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Terminal dots */}
              <circle cx="115" cy="52" r="6" fill={isPressed ? '#059669' : '#475569'} />
              <circle cx="205" cy="52" r="6" fill={isPressed ? '#059669' : '#475569'} />
              {/* Movable contact bridge */}
              <line
                x1="112"
                y1={isPressed ? 48 : 26}
                x2="208"
                y2={isPressed ? 48 : 26}
                stroke={isPressed ? '#059669' : '#4F46E5'}
                strokeWidth="6"
                strokeLinecap="round"
              />
              {/* Plunger stem */}
              <line
                x1="160"
                y1="8"
                x2="160"
                y2={isPressed ? 46 : 24}
                stroke="#10B981"
                strokeWidth="4"
              />
              <rect x="138" y="4" width="44" height="10" rx="3" fill="#10B981" />
              <text x="115" y="78" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-xs font-bold">
                1 / 13
              </text>
              <text x="205" y="78" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-xs font-bold">
                2 / 14
              </text>
            </svg>
          </div>

          {/* NC Contact Visual */}
          <div
            className={`rounded-xl border p-5 space-y-4 interactive-transition ${
              !isPressed
                ? 'bg-teal-50/70 dark:bg-teal-950/35 border-teal-400 dark:border-teal-700'
                : 'bg-rose-50/80 dark:bg-rose-950/40 border-rose-400 dark:border-rose-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Kontak NC (Normally Closed)
                </div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Punat Merah (3–4) · Penyentuh (21–22) · TOR (95–96)
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-lg font-mono text-xs font-bold ${
                  !isPressed
                    ? 'bg-teal-600 text-white'
                    : 'bg-rose-600 text-white'
                }`}
              >
                {!isPressed ? 'TERTUTUP · ARUS MENGALIR' : 'TERBUKA · LITAR TERPUTUS'}
              </span>
            </div>

            <svg viewBox="0 0 320 90" className="w-full h-24" role="img" aria-label="Rajah kontak NC">
              <line
                x1="20"
                y1="40"
                x2="115"
                y2="40"
                stroke={!isPressed ? '#0D9488' : '#E11D48'}
                strokeWidth="4"
                strokeLinecap="round"
              />
              <line
                x1="205"
                y1="40"
                x2="300"
                y2="40"
                stroke={!isPressed ? '#0D9488' : '#E11D48'}
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle cx="115" cy="40" r="6" fill={!isPressed ? '#0D9488' : '#E11D48'} />
              <circle cx="205" cy="40" r="6" fill={!isPressed ? '#0D9488' : '#E11D48'} />
              {/* Movable bridge sits under terminals when unpressed (closed), pushed down (open) when pressed */}
              <line
                x1="112"
                y1={isPressed ? 68 : 44}
                x2="208"
                y2={isPressed ? 68 : 44}
                stroke={!isPressed ? '#0D9488' : '#E11D48'}
                strokeWidth="6"
                strokeLinecap="round"
              />
              <line
                x1="160"
                y1="8"
                x2="160"
                y2={isPressed ? 66 : 42}
                stroke="#E11D48"
                strokeWidth="4"
              />
              <rect x="138" y="4" width="44" height="10" rx="3" fill="#E11D48" />
              <text x="115" y="84" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-xs font-bold">
                3 / 21
              </text>
              <text x="205" y="84" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-xs font-bold">
                4 / 22
              </text>
            </svg>
          </div>
        </div>
      </section>

      <StudentFaqSection items={T2_COMPONENT_FAQS} accent="teal" />

      {/* Bottom Next Action */}
      <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={onNextModule}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-base font-semibold interactive-transition cursor-pointer whitespace-nowrap"
        >
          Seterusnya: Pemula & Panduan Amali
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
