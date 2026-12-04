import React, { useMemo, useState } from 'react';
import {
  ChevronRight,
  Cpu,
  Eye,
  Hand,
  HelpCircle,
  Terminal,
  Zap,
} from 'lucide-react';
import { T2_COMPONENTS, T2ComponentCategory } from '../../data/topik2Data';
import { PdfFigure } from '../PdfFigure';
import { StudentFaqSection, StudentFaqItem } from '../StudentFaqSection';
import { SlideModal } from '../SlideModal';

const T2_COMPONENT_FAQS: StudentFaqItem[] = [
  {
    question:
      'Apa beza NO dengan NC — mana satu untuk butang START, mana satu untuk butang STOP?',
    shortAnswer:
      'NO (Normally Open) = Butang START (Hijau). NC (Normally Closed) = Butang STOP (Merah).',
    explanation:
      'NO maksudnya asal TAK BERSAMBUNG — bila ditekan baru arus lalu untuk hidupkan motor. NC pula asal BERSAMBUNG — arus memang lalu melaluinya, tapi bila kita tekan butang STOP, sambungan terputus dan motor terus berhenti.',
    analogy:
      'NO macam loceng rumah (tekan baru bunyi = START). NC macam suis lampu peti sejuk (bila ditekan, sambungan putus = STOP).',
  },
  {
    question:
      'Kenapa kita kena pakai Penyentuh (Contactor) dan bukan suis biasa saja untuk hidupkan motor?',
    shortAnswer:
      'Sebab motor tarik arus besar — penyentuh asingkan suis tekan di tangan (arus kecil) dengan talian kuasa besar motor.',
    explanation:
      'Dengan penyentuh, kita tekan butang kecil dengan selamat, gegelung A1-A2 jadi magnet, lalu tarik sesentuh kuasa besar (L1-L2-L3) untuk sambungkan motor. Selain itu, penyentuh ada fungsi "kunci sendiri" (holding contact 13-14) supaya motor tak terus mati bila jari dilepaskan dari butang START — dan bila elektrik blackout, motor tak hidup mengejut sendiri.',
    analogy:
      'Macam guna alat kawalan jauh (remote) untuk buka pagar besi yang berat — jari kita cuma tekan butang kecil, tapi kerja berat dibuat oleh mekanisme penyentuh.',
  },
  {
    question:
      'Kenapa TOR (Geganti Beban Lampau) guna pin 95-96 untuk potong litar kawalan, bukan potong terus wayar besar motor?',
    shortAnswer:
      'Sebab potong litar kawalan jauh lebih pantas, selamat dan tak keluarkan percikan api besar.',
    explanation:
      'Bila motor terlebih beban dan panas, kepingan dwilogam dalam TOR membengkok lalu membuka sesentuh NC (95-96). Bila 95-96 terputus, elektrik ke gegelung penyentuh (A1-A2) terus mati — jadi penyentuh melepaskan kesemua 3 fasa bekalan motor serentak! Pada masa sama, pin 97-98 (NO) tertutup untuk nyalakan lampu amaran TRIP.',
    analogy:
      'Macam pengawal keselamatan telefon bilik kawalan suruh tutup suis utama — lebih cepat dan selamat daripada dia tahan pintu besar dengan tangan sendiri.',
  },
];

const CATEGORIES: ('Semua' | T2ComponentCategory)[] = [
  'Semua',
  'Suis & Input',
  'Pensuisan & Geganti',
  'Perlindungan & Kawalan Laju',
  'Pengesan & Automasi',
];

export const T2Module3Components: React.FC = () => {
  const [categoryFilter, setCategoryFilter] = useState<'Semua' | T2ComponentCategory>('Semua');
  const [detailCompId, setDetailCompId] = useState<string | null>(null);
  const [testerOpen, setTesterOpen] = useState<boolean>(false);
  const [faqOpen, setFaqOpen] = useState<boolean>(false);
  const [isPressed, setIsPressed] = useState<boolean>(false);

  const filteredComponents = useMemo(() => {
    if (categoryFilter === 'Semua') return T2_COMPONENTS;
    return T2_COMPONENTS.filter((c) => c.category === categoryFilter);
  }, [categoryFilter]);

  const activeComponentIdx = detailCompId
    ? T2_COMPONENTS.findIndex((c) => c.id === detailCompId)
    : -1;
  const activeComponent = activeComponentIdx >= 0 ? T2_COMPONENTS[activeComponentIdx] : null;

  return (
    <div className="h-full flex flex-col gap-3.5">
      {/* Header + Action Popup Triggers */}
      <div className="flex flex-wrap items-end justify-between gap-2 shrink-0">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <span className="font-mono font-semibold text-teal-600 dark:text-teal-400">
              Topik 2 · Modul 03
            </span>
            <span aria-hidden="true">·</span>
            <span>Objektif 2.3 · Rujukan Halaman 19 – 30</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            10 Komponen Kawalan Motor{' '}
            <span className="text-sm sm:text-base font-normal text-slate-500 dark:text-slate-400">
              (Klik kad untuk buka Popup gambar, prinsip &amp; terminal)
            </span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTesterOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap"
          >
            <Hand className="w-4 h-4" />
            <span>Ujian NO vs NC (Popup)</span>
          </button>
          <button
            type="button"
            onClick={() => setFaqOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/40 text-xs sm:text-sm font-semibold text-teal-700 dark:text-teal-300 hover:border-teal-400 interactive-transition cursor-pointer whitespace-nowrap"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Soalan Pelajar</span>
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
              categoryFilter === cat
                ? 'bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 10-Component Visual Card Grid (Fits 1 screen in 5x2 grid on desktop!) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 flex-1 min-h-0">
        {filteredComponents.map((comp) => (
          <button
            key={comp.id}
            type="button"
            onClick={() => setDetailCompId(comp.id)}
            className="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-500 p-3 flex flex-col justify-between gap-2 interactive-transition cursor-pointer"
          >
            <div className="w-full h-24 sm:h-28 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 overflow-hidden flex items-center justify-center p-1.5">
              <img
                src={comp.imageUrl}
                alt={comp.name}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain group-hover:scale-[1.03] interactive-transition"
              />
            </div>

            <div className="space-y-0.5">
              <div className="flex items-center justify-between text-[11px] font-mono text-teal-700 dark:text-teal-400 font-bold">
                <span>#{T2_COMPONENTS.findIndex((c) => c.id === comp.id) + 1}</span>
                <span>{comp.pageRef}</span>
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2">
                {comp.name}
              </div>
              <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500 dark:text-slate-400">
                <span className="truncate">{comp.category}</span>
                <span className="inline-flex items-center gap-0.5 font-semibold text-indigo-600 dark:text-indigo-400 shrink-0">
                  <Eye className="w-3 h-3" />
                  Buka
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Popup 1: Component Detail Inspector */}
      <SlideModal
        open={activeComponent !== null}
        onClose={() => setDetailCompId(null)}
        title={
          activeComponent
            ? `${activeComponentIdx + 1}. ${activeComponent.name}`
            : ''
        }
        subtitle={
          activeComponent
            ? `${activeComponent.englishName} · ${activeComponent.category} · ${activeComponent.pageRef}`
            : ''
        }
        maxWidthClass="max-w-5xl"
      >
        {activeComponent && (
          <div className="space-y-5">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/35 border border-indigo-200 dark:border-indigo-900">
              <Cpu className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
              <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                {activeComponent.summary}
              </p>
            </div>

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
                aspectClass="max-h-72"
              />
              {activeComponent.secondaryImageUrl &&
                activeComponent.secondaryImageCaption && (
                  <PdfFigure
                    src={activeComponent.secondaryImageUrl}
                    alt={activeComponent.secondaryImageCaption}
                    caption={activeComponent.secondaryImageCaption}
                    pageRef="Halaman 20"
                    aspectClass="max-h-72"
                  />
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
              <div className="lg:col-span-6 space-y-2.5">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500" />
                  Prinsip Kendalian &amp; Ciri Penting
                </h3>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {activeComponent.workingDetails.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6 space-y-2.5">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  Panduan Punca / Terminal Piawai
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                        <th className="py-2.5 px-3 font-semibold">Punca</th>
                        <th className="py-2.5 px-3 font-semibold">Fungsi &amp; Keadaan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {activeComponent.terminals.map((t, idx) => (
                        <tr key={idx} className="bg-white dark:bg-slate-900/60">
                          <td className="py-2.5 px-3 font-mono font-bold text-indigo-700 dark:text-indigo-300 whitespace-nowrap">
                            {t.code}
                          </td>
                          <td className="py-2.5 px-3 text-slate-700 dark:text-slate-200 leading-snug">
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
        )}
      </SlideModal>

      {/* Popup 2: Interactive NO vs NC Contact Tester */}
      <SlideModal
        open={testerOpen}
        onClose={() => {
          setTesterOpen(false);
          setIsPressed(false);
        }}
        title="Penguji Kontak NO (Lazim Terbuka) vs NC (Lazim Tertutup)"
        subtitle="Klik atau tahan butang di bawah untuk lihat perubahan punca NO & NC secara serentak (Hal. 21 & 22)."
        maxWidthClass="max-w-4xl"
      >
        <div className="space-y-5">
          <div className="flex justify-center">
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
              {isPressed
                ? 'DITEKAN / BERTENAGA (Lepas untuk asal)'
                : 'Tekan & Tahan Punat / Gegelung'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div
              className={`rounded-xl border p-5 space-y-4 interactive-transition ${
                isPressed
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 dark:border-emerald-700'
                  : 'bg-slate-50/70 dark:bg-slate-900 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                    Kontak NO (Normally Open)
                  </div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    Punat Hijau (1–2) · Penyentuh (13–14)
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold shrink-0 ${
                    isPressed
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {isPressed ? 'BERSAMBUNG' : 'TERPUTUS'}
                </span>
              </div>

              <svg viewBox="0 0 320 90" className="w-full h-24" role="img" aria-label="Rajah kontak NO">
                <line x1="20" y1="52" x2="115" y2="52" stroke={isPressed ? '#059669' : '#64748B'} strokeWidth="4" strokeLinecap="round" />
                <line x1="205" y1="52" x2="300" y2="52" stroke={isPressed ? '#059669' : '#64748B'} strokeWidth="4" strokeLinecap="round" />
                <circle cx="115" cy="52" r="6" fill={isPressed ? '#059669' : '#475569'} />
                <circle cx="205" cy="52" r="6" fill={isPressed ? '#059669' : '#475569'} />
                <line x1="112" y1={isPressed ? 48 : 26} x2="208" y2={isPressed ? 48 : 26} stroke={isPressed ? '#059669' : '#4F46E5'} strokeWidth="6" strokeLinecap="round" />
                <line x1="160" y1="8" x2="160" y2={isPressed ? 46 : 24} stroke="#10B981" strokeWidth="4" />
                <rect x="138" y="4" width="44" height="10" rx="3" fill="#10B981" />
                <text x="115" y="78" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-xs font-bold">
                  1 / 13
                </text>
                <text x="205" y="78" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-xs font-bold">
                  2 / 14
                </text>
              </svg>
            </div>

            <div
              className={`rounded-xl border p-5 space-y-4 interactive-transition ${
                !isPressed
                  ? 'bg-teal-50/70 dark:bg-teal-950/35 border-teal-400 dark:border-teal-700'
                  : 'bg-rose-50/80 dark:bg-rose-950/40 border-rose-400 dark:border-rose-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                    Kontak NC (Normally Closed)
                  </div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    Punat Merah (3–4) · Penyentuh (21–22) · TOR (95–96)
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold shrink-0 ${
                    !isPressed ? 'bg-teal-600 text-white' : 'bg-rose-600 text-white'
                  }`}
                >
                  {!isPressed ? 'BERSAMBUNG' : 'TERPUTUS'}
                </span>
              </div>

              <svg viewBox="0 0 320 90" className="w-full h-24" role="img" aria-label="Rajah kontak NC">
                <line x1="20" y1="40" x2="115" y2="40" stroke={!isPressed ? '#0D9488' : '#E11D48'} strokeWidth="4" strokeLinecap="round" />
                <line x1="205" y1="40" x2="300" y2="40" stroke={!isPressed ? '#0D9488' : '#E11D48'} strokeWidth="4" strokeLinecap="round" />
                <circle cx="115" cy="40" r="6" fill={!isPressed ? '#0D9488' : '#E11D48'} />
                <circle cx="205" cy="40" r="6" fill={!isPressed ? '#0D9488' : '#E11D48'} />
                <line x1="112" y1={isPressed ? 68 : 44} x2="208" y2={isPressed ? 68 : 44} stroke={!isPressed ? '#0D9488' : '#E11D48'} strokeWidth="6" strokeLinecap="round" />
                <line x1="160" y1="8" x2="160" y2={isPressed ? 66 : 42} stroke="#E11D48" strokeWidth="4" />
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
        </div>
      </SlideModal>

      {/* Popup 3: Student FAQ */}
      <SlideModal
        open={faqOpen}
        onClose={() => setFaqOpen(false)}
        title="Soalan Yang Selalu Pelajar Tanya (Komponen Kawalan)"
        subtitle="Jawapan ringkas NO vs NC, Penyentuh dan TOR."
        maxWidthClass="max-w-4xl"
      >
        <StudentFaqSection items={T2_COMPONENT_FAQS} accent="teal" />
      </SlideModal>
    </div>
  );
};
