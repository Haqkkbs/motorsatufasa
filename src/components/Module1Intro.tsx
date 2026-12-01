import React, { useState } from 'react';
import { CheckCircle2, Zap, BookOpen, ArrowRight, Image as ImageIcon } from 'lucide-react';
import {
  COURSE_META,
  LEARNING_OBJECTIVES,
  MOTOR_PARTS_HOTSPOTS,
  GLOSSARY_ITEMS,
} from '../data/motorData';
import { MotorCutawayDiagram, MotorSymbolsSvg } from './MotorDiagrams';
import { PdfFigure } from './PdfFigure';
import { StudentFaqSection, StudentFaqItem } from './StudentFaqSection';

const MODULE1_FAQS: StudentFaqItem[] = [
  {
    question: 'Macam mana cara paling senang nak ingat beza Pemegun (Stator) dengan Pemutar (Rotor)?',
    shortAnswer: 'Ingat perkataan Inggerisnya: "STAY" = Stator (diam), "ROTATE" = Rotor (berpusing).',
    explanation:
      'Stator duduk diam di bahagian luar dan ada gelung wayar tembaga yang hasilkan magnet. Rotor pula duduk di tengah dan berpusing untuk gerakkan aci (shaft) mesin atau kipas.',
    analogy:
      'Macam kipas siling atau kipas berdiri: rumah luar yang pegang gegelung tu Stator (diam), batang tengah yang pusingkan bilah tu Rotor (berpusing).',
  },
  {
    question: 'Kenapa motor 1 fasa kena ada DUA belitan (Pemula & Larian)? Satu saja tak boleh ke?',
    shortAnswer: 'Tak boleh, sebab bekalan 1 fasa tak boleh buat motor berpusing sendiri dari keadaan berhenti.',
    explanation:
      'Jika guna satu belitan sahaja, medan magnet hanya bergetar depan-belakang — motor cuma berdengung tapi tak mahu pusing. Belitan Pemula berfungsi bagi "tolakan awal" dan tentukan arah pusingan; bila sudah berpusing, Belitan Larian ambil alih kerja utama.',
    analogy:
      'Bayangkan pedal basikal berada tegak di atas sekali — kalau kita tekan lurus ke bawah, basikal tak gerak. Kena tolak sikit ke depan dulu (Belitan Pemula), barulah boleh kayuh lancar (Belitan Larian)!',
  },
  {
    question: 'Suis empar tu fungsi dia apa sebenarnya? Kenapa dia duduk dalam motor?',
    shortAnswer: 'Tugasnya putuskan (matikan) belitan pemula secara automatik bila motor sudah laju 75%.',
    explanation:
      'Masa motor baru start, suis empar BERSAMBUNG supaya elektrik masuk ke belitan pemula. Bila motor dah laju 75%–80%, daya pusingan buka suis empar (jadi TAK BERSAMBUNG) supaya belitan pemula tidak panas dan terbakar.',
    analogy:
      'Macam butang starter motosikal — tekan masa nak hidupkan enjin saja, lepas enjin hidup mesti dilepaskan.',
  },
];

interface Module1IntroProps {
  onNextModule: () => void;
}

export const Module1Intro: React.FC<Module1IntroProps> = ({ onNextModule }) => {
  const [selectedPartId, setSelectedPartId] = useState<string>('pemegun');
  const [selectedGlossaryIdx, setSelectedGlossaryIdx] = useState<number>(0);

  const selectedPart =
    MOTOR_PARTS_HOTSPOTS.find((p) => p.id === selectedPartId) || MOTOR_PARTS_HOTSPOTS[0];

  return (
    <div className="space-y-11">
      {/* Vibrant Hero Banner & Core Definition */}
      <section className="rounded-3xl overflow-hidden border border-indigo-200/80 dark:border-indigo-900/70 bg-white dark:bg-slate-900 shadow-xs">
        <div className="bg-gradient-to-br from-indigo-700 via-blue-700 to-teal-700 text-white p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-2 text-sm text-indigo-100 mb-3">
            <span className="font-mono font-bold text-white">{COURSE_META.code}</span>
            <span aria-hidden="true">·</span>
            <span>{COURSE_META.topicTitle}</span>
            <span aria-hidden="true">·</span>
            <span>Objektif 1.1</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4 leading-tight">
            Pengenalan & Binaan Asas Motor Elektrik Satu Fasa
          </h1>

          <p className="text-base sm:text-lg text-indigo-50 leading-relaxed max-w-3xl">
            <strong className="text-white">Motor elektrik</strong> menukar{' '}
            <strong className="text-white">tenaga elektrik</strong> (plug 240V) menjadi{' '}
            <strong className="text-white">putaran</strong> — sama seperti kipas siling, mesin basuh dan pam air di rumah.
            Saiznya kecil, senang dijaga, dan perlukan sedikit &ldquo;tolakan awal&rdquo; untuk mula berpusing.
          </p>
        </div>

        {/* Key Quantitative Facts Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
          <div className="p-5 sm:p-6">
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Bekalan Piawai AU 1 Fasa</div>
            <div className="text-2xl font-bold font-mono tabular-nums text-indigo-700 dark:text-indigo-400">
              {COURSE_META.supplySpec}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Operasi motor aruhan fasa tunggal</div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Had Kuasa Lazim</div>
            <div className="text-2xl font-bold font-mono tabular-nums text-teal-700 dark:text-teal-400">
              ≤ {COURSE_META.powerLimit}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Beban ringan–sederhana (&lt; 3 HP tipikal)</div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Penukaran Unit Kuasa</div>
            <div className="text-2xl font-bold font-mono tabular-nums text-amber-600 dark:text-amber-400">
              1 HP = 745.7 W
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400 mt-1 font-mono tabular-nums">745.7 W = 0.7457 kW</div>
          </div>
        </div>
      </section>

      {/* Learning Objectives from Slide 2 */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Hasil Pembelajaran Topik (1.1 – 1.6)
          </h2>
          <span className="text-sm text-slate-500 dark:text-slate-400">Rujukan Halaman 2</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {LEARNING_OBJECTIVES.map((obj) => (
            <div
              key={obj.code}
              className="flex items-start gap-3.5 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
            >
              <span className="font-mono text-sm font-bold text-indigo-700 dark:text-indigo-400 pt-0.5 shrink-0">
                {obj.code}
              </span>
              <p className="text-base text-slate-700 dark:text-slate-200 leading-snug">{obj.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Motor Symbols (Slide 5) */}
      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Simbol Skematik Motor AT dan Motor AU
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 mt-1">
            Perbezaan simbol piawai antara motor arus terus (DC) dan motor arus ulang-alik (AC) dalam lukisan skematik.
          </p>
        </div>
        <MotorSymbolsSvg />
      </section>

      {/* Interactive Cutaway Diagram (Slides 6–10) */}
      <section className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Rajah Interaktif Binaan Asas Motor AU Satu Fasa
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 mt-1">
            Terokai tiga bahagian teras (Pemegun, Pemutar, Suis Empar) serta komponen sokongan fizikal motor.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-7 space-y-3.5">
            <MotorCutawayDiagram selectedId={selectedPartId} onSelect={setSelectedPartId} />

            <div className="flex flex-wrap gap-2">
              {MOTOR_PARTS_HOTSPOTS.map((part, idx) => {
                const active = part.id === selectedPartId;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => setSelectedPartId(part.id)}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 interactive-transition cursor-pointer border ${
                      active
                        ? 'bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-500 dark:border-indigo-500'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                    }`}
                  >
                    <span className="font-mono mr-1.5">{idx + 1}.</span>
                    {part.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="xl:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7">
            <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400 mb-2">
              <span className="font-semibold text-teal-700 dark:text-teal-400">
                {selectedPart.category === 'utama' ? 'Bahagian Utama' : 'Komponen Sokongan'}
              </span>
              <span className="font-mono">{selectedPart.englishName}</span>
            </div>

            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50 mb-2.5">
              {selectedPart.name}
            </h3>

            <p className="text-base font-semibold text-indigo-700 dark:text-indigo-400 mb-5">
              {selectedPart.summary}
            </p>

            <div className="space-y-3.5 pt-4 border-t border-slate-200 dark:border-slate-800">
              {selectedPart.details.map((line, i) => (
                <div key={i} className="flex items-start gap-3 text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  <CheckCircle2 className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                  <span>{line}</span>
                </div>
              ))}
            </div>

            {selectedPart.id === 'pemegun' && (
              <div className="mt-6 p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/80">
                <div className="text-sm font-bold text-amber-900 dark:text-amber-200 mb-2 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  Ringkasan 2 Belitan Pemegun
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-slate-100">Belitan Pemula</div>
                    <div className="text-slate-700 dark:text-slate-300">Menentukan arah pusingan motor.</div>
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 dark:text-slate-100">Belitan Larian</div>
                    <div className="text-slate-700 dark:text-slate-300">Menentukan kelajuan pusingan motor.</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Real PDF Photo & Diagram Gallery (Slides 6, 7, 9, 10, 24) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2.5">
              <ImageIcon className="w-6 h-6 text-indigo-600 dark:text-indigo-400 shrink-0" />
              Gambar & Rajah Sebenar daripada Nota PDF
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 mt-1">
              Rujukan visual fizikal komponen motor daripada slaid SEE20132. Klik mana-mana gambar untuk besarkan.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <PdfFigure
            src="/assets/pdf-images/pemutar_pemegun.jpg"
            alt="Foto sebenar pemutar dan pemegun motor elektrik satu fasa daripada nota PDF"
            caption="Pemutar (Rotor) & Pemegun (Stator) Terbuka"
            pageRef="Hal. 6"
            aspectClass="h-48"
            compact
          />
          <PdfFigure
            src="/assets/pdf-images/binaan_keratan.jpg"
            alt="Rajah keratan binaan asas motor elektrik satu fasa berlabel daripada nota PDF"
            caption="Rajah Keratan Binaan Asas Motor AU Berlabel"
            pageRef="Hal. 7"
            aspectClass="h-48"
            compact
          />
          <PdfFigure
            src="/assets/pdf-images/suis_empar_diagram.jpg"
            alt="Rajah mekanisme dan foto suis empar motor satu fasa daripada nota PDF"
            caption="Rajah Kerja & Foto Mekanisme Suis Empar"
            pageRef="Hal. 9"
            aspectClass="h-48"
            compact
          />
          <PdfFigure
            src="/assets/pdf-images/motor_psc_terbuka.jpg"
            alt="Foto motor AU satu fasa terbuka dengan label P, S dan C daripada nota PDF"
            caption="Motor AU 1 Fasa Terbuka (Label P: Pemutar, S: Suis, C: Pemuat)"
            pageRef="Hal. 10"
            aspectClass="h-48"
            compact
          />
          <div className="md:col-span-2">
            <PdfFigure
              src="/assets/pdf-images/contoh_pemuat.jpg"
              alt="Foto contoh pemuat atau kapasitor motor satu fasa daripada nota PDF"
              caption="Contoh Pemuat / Kapasitor Motor Satu Fasa (Pemuat Mula & Pemuat Larian)"
              pageRef="Hal. 24"
              aspectClass="h-48"
              compact
            />
          </div>
        </div>
      </section>

      {/* Mini Glossary */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              Glosari Mini Istilah Teras
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 mt-1">
              Pilih istilah daripada nota SEE20132 untuk menyemak takrifan pantas.
            </p>
          </div>
          <BookOpen className="w-6 h-6 text-indigo-500 shrink-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 flex flex-wrap lg:flex-col gap-2">
            {GLOSSARY_ITEMS.map((item, idx) => {
              const isActive = idx === selectedGlossaryIdx;
              return (
                <button
                  key={item.term}
                  type="button"
                  onClick={() => setSelectedGlossaryIdx(idx)}
                  className={`text-left px-4 py-3 rounded-xl text-sm sm:text-base font-semibold interactive-transition cursor-pointer border ${
                    isActive
                      ? 'bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-500 dark:border-indigo-500'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                  }`}
                >
                  <span>{item.term}</span>
                  {item.english && (
                    <span className={`ml-2 text-xs sm:text-sm ${isActive ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'}`}>
                      ({item.english})
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 flex flex-col justify-center">
            <div className="text-sm font-mono font-semibold text-teal-700 dark:text-teal-400 mb-1.5">
              Istilah {selectedGlossaryIdx + 1} daripada {GLOSSARY_ITEMS.length}
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {GLOSSARY_ITEMS[selectedGlossaryIdx].term}
            </h3>
            {GLOSSARY_ITEMS[selectedGlossaryIdx].english && (
              <div className="text-base text-indigo-700 dark:text-indigo-400 font-semibold mt-1">
                {GLOSSARY_ITEMS[selectedGlossaryIdx].english}
              </div>
            )}
            <p className="text-lg text-slate-700 dark:text-slate-200 leading-relaxed mt-4">
              {GLOSSARY_ITEMS[selectedGlossaryIdx].definition}
            </p>
          </div>
        </div>
      </section>

      <StudentFaqSection items={MODULE1_FAQS} accent="indigo" />

      <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={onNextModule}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-base font-semibold interactive-transition cursor-pointer whitespace-nowrap"
        >
          Seterusnya: Prinsip & Simulator
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
