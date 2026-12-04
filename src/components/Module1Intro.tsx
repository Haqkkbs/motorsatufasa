import React, { useState } from 'react';
import {
  CheckCircle2,
  Zap,
  BookOpen,
  Image as ImageIcon,
  HelpCircle,
  Box,
  Layers,
} from 'lucide-react';
import {
  COURSE_META,
  LEARNING_OBJECTIVES,
  MOTOR_PARTS_HOTSPOTS,
  GLOSSARY_ITEMS,
} from '../data/motorData';
import { MotorCutawayDiagram, MotorSymbolsSvg } from './MotorDiagrams';
import { MotorCutaway3D } from './MotorCutaway3D';
import { PdfFigure } from './PdfFigure';
import { StudentFaqSection, StudentFaqItem } from './StudentFaqSection';
import { SlideModal } from './SlideModal';

const MODULE1_FAQS: StudentFaqItem[] = [
  {
    question:
      'Macam mana cara paling senang nak ingat beza Pemegun (Stator) dengan Pemutar (Rotor)?',
    shortAnswer:
      'Ingat perkataan Inggerisnya: "STAY" = Stator (diam), "ROTATE" = Rotor (berpusing).',
    explanation:
      'Stator duduk diam di bahagian luar dan ada gelung wayar tembaga yang hasilkan magnet. Rotor pula duduk di tengah dan berpusing untuk gerakkan aci (shaft) mesin atau kipas.',
    analogy:
      'Macam kipas siling atau kipas berdiri: rumah luar yang pegang gegelung tu Stator (diam), batang tengah yang pusingkan bilah tu Rotor (berpusing).',
  },
  {
    question:
      'Kenapa motor 1 fasa kena ada DUA belitan (Pemula & Larian)? Satu saja tak boleh ke?',
    shortAnswer:
      'Tak boleh, sebab bekalan 1 fasa tak boleh buat motor berpusing sendiri dari keadaan berhenti.',
    explanation:
      'Jika guna satu belitan sahaja, medan magnet hanya bergetar depan-belakang — motor cuma berdengung tapi tak mahu pusing. Belitan Pemula berfungsi bagi "tolakan awal" dan tentukan arah pusingan; bila sudah berpusing, Belitan Larian ambil alih kerja utama.',
    analogy:
      'Bayangkan pedal basikal berada tegak di atas sekali — kalau kita tekan lurus ke bawah, basikal tak gerak. Kena tolak sikit ke depan dulu (Belitan Pemula), barulah boleh kayuh lancar (Belitan Larian)!',
  },
  {
    question: 'Suis empar tu fungsi dia apa sebenarnya? Kenapa dia duduk dalam motor?',
    shortAnswer:
      'Tugasnya putuskan (matikan) belitan pemula secara automatik bila motor sudah laju 75%.',
    explanation:
      'Masa motor baru start, suis empar BERSAMBUNG supaya elektrik masuk ke belitan pemula. Bila motor dah laju 75%–80%, daya pusingan buka suis empar (jadi TAK BERSAMBUNG) supaya belitan pemula tidak panas dan terbakar.',
    analogy:
      'Macam butang starter motosikal — tekan masa nak hidupkan enjin saja, lepas enjin hidup mesti dilepaskan.',
  },
];

interface Module1IntroProps {
  page?: 1 | 2 | 3;
}

export const Module1Intro: React.FC<Module1IntroProps> = ({ page = 1 }) => {
  const [selectedPartId, setSelectedPartId] = useState<string>('pemegun');
  const [diagramMode, setDiagramMode] = useState<'3d' | '2d'>('3d');
  const [selectedGlossaryIdx, setSelectedGlossaryIdx] = useState<number>(0);
  const [glossaryOpen, setGlossaryOpen] = useState<boolean>(false);
  const [faqOpen, setFaqOpen] = useState<boolean>(false);

  const selectedPart =
    MOTOR_PARTS_HOTSPOTS.find((p) => p.id === selectedPartId) ||
    MOTOR_PARTS_HOTSPOTS[0];

  const popups = (
    <>
      <SlideModal
        open={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
        title="Glosari Mini Istilah Teras"
        subtitle="Pilih istilah daripada nota SEE20132 untuk menyemak maksud ringkas."
        maxWidthClass="max-w-4xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 flex flex-wrap lg:flex-col gap-2">
            {GLOSSARY_ITEMS.map((item, idx) => {
              const isActive = idx === selectedGlossaryIdx;
              return (
                <button
                  key={item.term}
                  type="button"
                  onClick={() => setSelectedGlossaryIdx(idx)}
                  className={`text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold interactive-transition cursor-pointer border ${
                    isActive
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                  }`}
                >
                  <span>{item.term}</span>
                  {item.english && (
                    <span
                      className={`ml-1.5 text-xs ${
                        isActive
                          ? 'text-indigo-100'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      ({item.english})
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 p-6 flex flex-col justify-center">
            <div className="text-xs font-mono font-semibold text-teal-700 dark:text-teal-400 mb-1">
              Istilah {selectedGlossaryIdx + 1} daripada {GLOSSARY_ITEMS.length}
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {GLOSSARY_ITEMS[selectedGlossaryIdx].term}
            </h3>
            {GLOSSARY_ITEMS[selectedGlossaryIdx].english && (
              <div className="text-sm text-indigo-700 dark:text-indigo-400 font-semibold mt-1">
                {GLOSSARY_ITEMS[selectedGlossaryIdx].english}
              </div>
            )}
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed mt-3">
              {GLOSSARY_ITEMS[selectedGlossaryIdx].definition}
            </p>
          </div>
        </div>
      </SlideModal>

      <SlideModal
        open={faqOpen}
        onClose={() => setFaqOpen(false)}
        title="Soalan Yang Selalu Pelajar Tanya"
        subtitle="Jawapan ringkas dengan contoh seharian bagi binaan asas motor 1 fasa."
        maxWidthClass="max-w-4xl"
      >
        <StudentFaqSection items={MODULE1_FAQS} accent="indigo" />
      </SlideModal>
    </>
  );

  // PAGE 1: Hero, Key Facts & 6 Learning Objectives
  if (page === 1) {
    return (
      <div className="h-full flex flex-col justify-between gap-4">
        <section className="rounded-2xl overflow-hidden border border-indigo-200/80 dark:border-indigo-900/70 bg-white dark:bg-slate-900 shadow-xs">
          <div className="bg-gradient-to-br from-indigo-700 via-blue-700 to-teal-700 text-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-indigo-100">
                <span className="font-mono font-bold text-white">
                  {COURSE_META.code}
                </span>
                <span aria-hidden="true">·</span>
                <span>{COURSE_META.topicTitle}</span>
                <span aria-hidden="true">·</span>
                <span>Objektif 1.1</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGlossaryOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold interactive-transition cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Glosari Istilah</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFaqOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold interactive-transition cursor-pointer whitespace-nowrap"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Soalan Pelajar</span>
                </button>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2 leading-tight">
              Pengenalan & Binaan Asas Motor Elektrik Satu Fasa
            </h1>

            <p className="text-sm sm:text-base text-indigo-50 leading-relaxed max-w-4xl">
              <strong className="text-white">Motor elektrik</strong> menukar{' '}
              <strong className="text-white">tenaga elektrik</strong> (plug 240V)
              menjadi <strong className="text-white">putaran</strong> — sama
              seperti kipas siling, mesin basuh dan pam air di rumah. Saiznya
              kecil, senang dijaga, dan perlukan sedikit &ldquo;tolakan
              awal&rdquo; untuk mula berpusing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
            <div className="p-4">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Bekalan Piawai AU 1 Fasa
              </div>
              <div className="text-xl font-bold font-mono tabular-nums text-indigo-700 dark:text-indigo-400 mt-0.5">
                {COURSE_META.supplySpec}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                Operasi motor aruhan fasa tunggal
              </div>
            </div>

            <div className="p-4">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Had Kuasa Lazim
              </div>
              <div className="text-xl font-bold font-mono tabular-nums text-teal-700 dark:text-teal-400 mt-0.5">
                ≤ {COURSE_META.powerLimit}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                Beban ringan–sederhana (&lt; 3 HP tipikal)
              </div>
            </div>

            <div className="p-4">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Penukaran Unit Kuasa
              </div>
              <div className="text-xl font-bold font-mono tabular-nums text-amber-600 dark:text-amber-400 mt-0.5">
                1 HP = 745.7 W
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums">
                745.7 W = 0.7457 kW
              </div>
            </div>
          </div>
        </section>

        <section className="flex-1 flex flex-col justify-center space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
              Hasil Pembelajaran Topik (1.1 – 1.6)
            </h2>
            <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Rujukan Halaman 2
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {LEARNING_OBJECTIVES.map((obj) => (
              <div
                key={obj.code}
                className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
              >
                <span className="font-mono text-sm font-bold text-indigo-700 dark:text-indigo-400 shrink-0">
                  {obj.code}
                </span>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-snug">
                  {obj.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {popups}
      </div>
    );
  }

  // PAGE 2: Motor Symbols + Real PDF Photos Gallery
  if (page === 2) {
    return (
      <div className="h-full flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
                Modul 01
              </span>
              <span aria-hidden="true">·</span>
              <span>Simbol & Rujukan Foto PDF (Hal. 5–10 & 24)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
              Simbol Motor AT / AU & Gambar Sebenar Komponen
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setGlossaryOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400 interactive-transition cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Glosari Mini</span>
            </button>
            <button
              type="button"
              onClick={() => setFaqOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/40 text-xs sm:text-sm font-semibold text-indigo-700 dark:text-indigo-300 hover:border-indigo-400 interactive-transition cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Soalan Pelajar</span>
            </button>
          </div>
        </div>

        <MotorSymbolsSvg />

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
              Gambar & Rajah Sebenar daripada Nota PDF (Klik untuk Popup Besarkan)
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            <PdfFigure
              src="/assets/pdf-images/pemutar_pemegun.jpg"
              alt="Foto sebenar pemutar dan pemegun motor elektrik satu fasa daripada nota PDF"
              caption="Pemutar & Pemegun Terbuka"
              pageRef="Hal. 6"
              aspectClass="h-32 sm:h-36"
              compact
            />
            <PdfFigure
              src="/assets/pdf-images/binaan_keratan.jpg"
              alt="Rajah keratan binaan asas motor elektrik satu fasa berlabel daripada nota PDF"
              caption="Keratan Binaan Asas Berlabel"
              pageRef="Hal. 7"
              aspectClass="h-32 sm:h-36"
              compact
            />
            <PdfFigure
              src="/assets/pdf-images/suis_empar_diagram.jpg"
              alt="Rajah mekanisme dan foto suis empar motor satu fasa daripada nota PDF"
              caption="Mekanisme Suis Empar"
              pageRef="Hal. 9"
              aspectClass="h-32 sm:h-36"
              compact
            />
            <PdfFigure
              src="/assets/pdf-images/motor_psc_terbuka.jpg"
              alt="Foto motor AU satu fasa terbuka dengan label P, S dan C daripada nota PDF"
              caption="Motor AU 1 Fasa (P, S, C)"
              pageRef="Hal. 10"
              aspectClass="h-32 sm:h-36"
              compact
            />
            <PdfFigure
              src="/assets/pdf-images/contoh_pemuat.jpg"
              alt="Foto contoh pemuat atau kapasitor motor satu fasa daripada nota PDF"
              caption="Pemuat Mula & Larian"
              pageRef="Hal. 24"
              aspectClass="h-32 sm:h-36"
              compact
            />
          </div>
        </div>

        {popups}
      </div>
    );
  }

  // PAGE 3: Interactive Cutaway Diagram
  return (
    <div className="h-full flex flex-col gap-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
              Modul 01
            </span>
            <span aria-hidden="true">·</span>
            <span>Rajah Interaktif Binaan Asas (Hal. 6 – 10)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
            Rajah Interaktif Binaan Asas Motor AU Satu Fasa
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-0.5"
            role="group"
            aria-label="Pilih mod paparan rajah"
          >
            <button
              type="button"
              onClick={() => setDiagramMode('3d')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                diagramMode === '3d'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>Model 3D</span>
            </button>
            <button
              type="button"
              onClick={() => setDiagramMode('2d')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                diagramMode === '2d'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Rajah 2D</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setFaqOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/40 text-xs sm:text-sm font-semibold text-indigo-700 dark:text-indigo-300 hover:border-indigo-400 interactive-transition cursor-pointer whitespace-nowrap"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Soalan Pelajar</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch flex-1 min-h-0">
        <div className="xl:col-span-7 flex flex-col gap-3">
          {diagramMode === '3d' ? (
            <MotorCutaway3D
              selectedId={selectedPartId}
              onSelect={setSelectedPartId}
              onFallback2D={() => setDiagramMode('2d')}
            />
          ) : (
            <MotorCutawayDiagram
              selectedId={selectedPartId}
              onSelect={setSelectedPartId}
            />
          )}

          <div className="flex flex-wrap gap-1.5">
            {MOTOR_PARTS_HOTSPOTS.map((part, idx) => {
              const active = part.id === selectedPartId;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setSelectedPartId(part.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 interactive-transition cursor-pointer border ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-500 dark:border-indigo-500'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                  }`}
                >
                  <span className="font-mono mr-1">{idx + 1}.</span>
                  {part.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="xl:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-1.5">
              <span className="font-semibold text-teal-700 dark:text-teal-400">
                {selectedPart.category === 'utama'
                  ? 'Bahagian Utama'
                  : 'Komponen Sokongan'}
              </span>
              <span className="font-mono">{selectedPart.englishName}</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 mb-2">
              {selectedPart.name}
            </h3>

            <p className="text-sm sm:text-base font-semibold text-indigo-700 dark:text-indigo-400 mb-3.5 leading-snug">
              {selectedPart.summary}
            </p>

            <div className="space-y-2.5 pt-3 border-t border-slate-200 dark:border-slate-800">
              {selectedPart.details.map((line, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-snug"
                >
                  <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-1" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>

          {selectedPart.id === 'pemegun' && (
            <div className="mt-4 p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/80">
              <div className="text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200 mb-1.5 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                Ringkasan 2 Belitan Pemegun
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-xs sm:text-sm">
                <div>
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Belitan Pemula
                  </div>
                  <div className="text-slate-700 dark:text-slate-300">
                    Tentukan arah pusingan motor.
                  </div>
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    Belitan Larian
                  </div>
                  <div className="text-slate-700 dark:text-slate-300">
                    Tentukan kelajuan motor.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {popups}
    </div>
  );
};
