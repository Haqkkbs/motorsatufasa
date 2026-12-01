import React, { useState } from 'react';
import { Calculator, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import { MOTOR_TYPES, MotorCategory, RatingLevel } from '../data/motorData';
import { MotorCircuitSchematic } from './MotorDiagrams';
import { PdfFigure } from './PdfFigure';
import { YouTubeVideoCard } from './YouTubeVideoCard';

interface Module3Props {
  onNextModule: () => void;
}

type PowerUnit = 'hp' | 'w' | 'kw';

const WATTS_PER_HP = 745.7;

export const Module3CalculatorTypes: React.FC<Module3Props> = ({ onNextModule }) => {
  const [inputUnit, setInputUnit] = useState<PowerUnit>('hp');
  const [inputValue, setInputValue] = useState<string>('1');

  const [categoryFilter, setCategoryFilter] = useState<'Semua' | MotorCategory>('Semua');
  const [torqueFilter, setTorqueFilter] = useState<'Semua' | RatingLevel>('Semua');
  const [selectedMotorId, setSelectedMotorId] = useState<string>(MOTOR_TYPES[0].id);
  const [diagramMode, setDiagramMode] = useState<'pdf' | 'svg'>('pdf');

  const numericVal = parseFloat(inputValue);
  const isValid = !Number.isNaN(numericVal) && numericVal >= 0;

  let watts = 0;
  if (isValid) {
    if (inputUnit === 'hp') watts = numericVal * WATTS_PER_HP;
    else if (inputUnit === 'w') watts = numericVal;
    else watts = numericVal * 1000;
  }
  const hp = watts / WATTS_PER_HP;
  const kw = watts / 1000;

  const exceedsSinglePhaseMax = isValid && kw > 8;
  const exceedsTypicalDomestic = isValid && hp >= 3 && kw <= 8;

  const filteredMotors = MOTOR_TYPES.filter((m) => {
    const matchCat = categoryFilter === 'Semua' || m.category === categoryFilter;
    const matchTorque = torqueFilter === 'Semua' || m.torqueLevel === torqueFilter;
    return matchCat && matchTorque;
  });

  const activeMotor =
    filteredMotors.find((m) => m.id === selectedMotorId) || filteredMotors[0] || MOTOR_TYPES[0];

  const categories: ('Semua' | MotorCategory)[] = [
    'Semua',
    'Fasa Belah',
    'Penukartertib',
    'Kutub Terteduh',
    'Segerak',
  ];

  const applyPreset = (unit: PowerUnit, val: string) => {
    setInputUnit(unit);
    setInputValue(val);
  };

  return (
    <div className="space-y-10">
      <section className="space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">Modul 03</span>
          <span aria-hidden="true">·</span>
          <span>Objektif 1.3</span>
          <span aria-hidden="true">·</span>
          <span>Rujukan Halaman 5, 16–36 & 42–43</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Kalkulator Kuasa Motor & Perbandingan Jenis Motor 1 Fasa
        </h1>
      </section>

      {/* Part A: Power Unit Converter */}
      <section className="rounded-2xl border border-teal-200/80 dark:border-teal-900/70 bg-white dark:bg-slate-900 p-6 sm:p-7 space-y-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Calculator className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            Kalkulator Penukaran Kuasa Motor (HP ↔ W ↔ kW)
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1">
            Berdasarkan formula rasmi nota halaman 5: <span className="font-mono font-bold text-indigo-700 dark:text-indigo-400">1 HP = 745.7 W</span> dan <span className="font-mono font-bold text-indigo-700 dark:text-indigo-400">745.7 W = 0.7457 kW</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <label htmlFor="power-input" className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
                Masukkan Nilai Kuasa
              </label>
              <div className="flex gap-2">
                <input
                  id="power-input"
                  type="number"
                  min="0"
                  step="any"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Contoh: 1"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-mono text-base font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shrink-0">
                  {(['hp', 'w', 'kw'] as PowerUnit[]).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setInputUnit(u)}
                      className={`px-3.5 py-2 rounded-lg text-sm font-mono font-bold interactive-transition cursor-pointer whitespace-nowrap ${
                        inputUnit === u
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                      }`}
                    >
                      {u === 'hp' ? 'HP' : u === 'w' ? 'W' : 'kW'}
                    </button>
                  ))}
                </div>
              </div>
              {!isValid && (
                <p className="text-sm text-rose-600 dark:text-rose-400 mt-1.5">
                  Sila masukkan nombor positif (≥ 0) yang sah.
                </p>
              )}
            </div>

            <div>
              <div className="text-sm text-slate-500 dark:text-slate-400 mb-2">Contoh nilai daripada nota PDF:</div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => applyPreset('hp', '1')}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm font-mono text-slate-700 dark:text-slate-200 hover:border-indigo-400 cursor-pointer whitespace-nowrap"
                >
                  1 HP (Plat 2)
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('kw', '2.2')}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm font-mono text-slate-700 dark:text-slate-200 hover:border-indigo-400 cursor-pointer whitespace-nowrap"
                >
                  2.2 kW (Plat 3)
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('hp', '3')}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm font-mono text-slate-700 dark:text-slate-200 hover:border-indigo-400 cursor-pointer whitespace-nowrap"
                >
                  3 HP (Had Beban)
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('kw', '8')}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm font-mono text-slate-700 dark:text-slate-200 hover:border-indigo-400 cursor-pointer whitespace-nowrap"
                >
                  8 kW (Had Maks)
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-900">
                <div className="text-sm text-slate-600 dark:text-slate-400">Horsepower (HP)</div>
                <div className="text-2xl font-bold font-mono tabular-nums text-indigo-700 dark:text-indigo-300 mt-1">
                  {isValid ? hp.toFixed(3) : '—'} <span className="text-sm font-normal text-slate-500">HP</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200/80 dark:border-teal-900">
                <div className="text-sm text-slate-600 dark:text-slate-400">Watt (W)</div>
                <div className="text-2xl font-bold font-mono tabular-nums text-teal-700 dark:text-teal-300 mt-1">
                  {isValid ? watts.toFixed(1) : '—'} <span className="text-sm font-normal text-slate-500">W</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900">
                <div className="text-sm text-slate-600 dark:text-slate-400">Kilowatt (kW)</div>
                <div className="text-2xl font-bold font-mono tabular-nums text-amber-700 dark:text-amber-300 mt-1">
                  {isValid ? kw.toFixed(4) : '—'} <span className="text-sm font-normal text-slate-500">kW</span>
                </div>
              </div>
            </div>

            {isValid && (
              <div
                className={`flex items-start gap-3 p-4 rounded-xl border text-sm sm:text-base leading-relaxed ${
                  exceedsSinglePhaseMax
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
                    : exceedsTypicalDomestic
                      ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                      : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                }`}
              >
                {exceedsSinglePhaseMax || exceedsTypicalDomestic ? (
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                )}
                <span>
                  {exceedsSinglePhaseMax
                    ? 'MELEBIHI HAD LAZIM (> 8 kW): Nota halaman 3 menyatakan motor satu fasa lazimnya dihadkan sehingga 8 kW sahaja. Pertimbangkan motor 3 fasa.'
                    : exceedsTypicalDomestic
                      ? 'JULAT SEDERHANA–TINGGI (3 HP – 8 kW): Masih di bawah had 8 kW, namun nota halaman 41 menyatakan motor satu fasa biasanya sesuai untuk beban < 3 HP.'
                      : 'SESUAI UNTUK MOTOR 1 FASA (< 3 HP): Berada dalam julat ideal bagi beban ringan hingga sederhana pada bekalan 240V / 50Hz.'}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Part B: Interactive Comparison Table & Schematic Explorer */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              Jadual Ciri-ciri & Penjelajah 9 Jenis Motor AC 1 Fasa
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 mt-1">
              Klik mana-mana baris jadual untuk melihat skematik litar dan penerangan terperinci.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start">
            {(['Semua', 'Tinggi', 'Rendah'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setTorqueFilter(lvl)}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                  torqueFilter === lvl
                    ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {lvl === 'Semua' ? 'Semua Tork' : `Daya Kilas ${lvl}`}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                categoryFilter === cat
                  ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    <th className="py-3.5 px-4 font-bold w-12">Bil.</th>
                    <th className="py-3.5 px-4 font-bold">Jenis Motor</th>
                    <th className="py-3.5 px-4 font-bold">Daya Kilas</th>
                    <th className="py-3.5 px-4 font-bold">Arus</th>
                    <th className="py-3.5 px-4 font-bold">Kuasa</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {filteredMotors.map((motor) => {
                    const isSelected = activeMotor.id === motor.id;
                    return (
                      <tr
                        key={motor.id}
                        onClick={() => setSelectedMotorId(motor.id)}
                        className={`cursor-pointer interactive-transition ${
                          isSelected
                            ? 'bg-indigo-50/90 dark:bg-indigo-950/50'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                        }`}
                      >
                        <td className="py-3.5 px-4 font-mono text-sm tabular-nums text-slate-500 dark:text-slate-400">
                          {motor.tableNumber}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className={`font-bold text-sm sm:text-base ${isSelected ? 'text-indigo-700 dark:text-indigo-300' : 'text-slate-900 dark:text-slate-100'}`}>
                            {motor.name}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">{motor.category}</div>
                        </td>
                        <td className="py-3.5 px-4 text-sm text-slate-700 dark:text-slate-300">
                          <span className={motor.torqueLevel === 'Tinggi' ? 'font-bold text-teal-700 dark:text-teal-400' : ''}>
                            {motor.torqueDesc}
                          </span>
                        </td>
                        <td className={`py-3.5 px-4 text-sm font-semibold ${motor.currentLevel === 'Tinggi' ? 'text-amber-700 dark:text-amber-400 font-bold' : 'text-slate-600 dark:text-slate-400'}`}>
                          {motor.currentLevel}
                        </td>
                        <td className={`py-3.5 px-4 text-sm font-semibold ${motor.powerLevel === 'Tinggi' ? 'text-amber-700 dark:text-amber-400 font-bold' : 'text-slate-600 dark:text-slate-400'}`}>
                          {motor.powerLevel}
                        </td>
                      </tr>
                    );
                  })}
                  {filteredMotors.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-base text-slate-500 dark:text-slate-400">
                        Tiada jenis motor sepadan dengan gabungan penapis dipilih.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="xl:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-teal-700 dark:text-teal-400">{activeMotor.category}</span>
              <span className="font-mono">Jadual #{activeMotor.tableNumber}</span>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50">{activeMotor.name}</h3>
              <p className="text-sm font-mono text-indigo-700 dark:text-indigo-400 mt-0.5">{activeMotor.englishName}</p>
            </div>

            {/* Real PDF Motor Photograph */}
            <PdfFigure
              src={activeMotor.photoUrl}
              alt={activeMotor.photoCaption}
              caption={activeMotor.photoCaption}
              pageRef={activeMotor.photoPageRef}
              aspectClass="h-44"
              compact
            />

            {/* Switch between Original PDF Schematic and Interactive SVG Schematic */}
            <div className="space-y-2.5">
              {activeMotor.schematicPhotoUrl && (
                <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setDiagramMode('pdf')}
                    className={`flex-1 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                      diagramMode === 'pdf'
                        ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    Rajah Asal PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setDiagramMode('svg')}
                    className={`flex-1 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                      diagramMode === 'svg'
                        ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    Skematik Ringkas
                  </button>
                </div>
              )}

              {activeMotor.schematicPhotoUrl && diagramMode === 'pdf' ? (
                <PdfFigure
                  src={activeMotor.schematicPhotoUrl}
                  alt={activeMotor.schematicCaption || activeMotor.name}
                  caption={activeMotor.schematicCaption || `Rajah Litar ${activeMotor.name}`}
                  pageRef={activeMotor.schematicPageRef}
                  aspectClass="h-52"
                  compact
                />
              ) : (
                <MotorCircuitSchematic circuitKey={activeMotor.circuitKey} />
              )}
            </div>

            <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {activeMotor.definition}
            </p>

            <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100">Prinsip & Ciri Utama:</div>
              <ul className="space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeMotor.workingPoints.map((pt, i) => (
                  <li key={i}>• {pt}</li>
                ))}
              </ul>
            </div>

            {activeMotor.specialNote && (
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
                <strong>Nota Penting:</strong> {activeMotor.specialNote}
              </div>
            )}

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1.5">Contoh Aplikasi (Nota PDF):</div>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeMotor.applications.join(' · ')}
              </p>
            </div>

            {activeMotor.category === 'Segerak' && (
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <div className="text-sm font-bold text-slate-900 dark:text-slate-100">Video Rujukan YouTube:</div>
                <YouTubeVideoCard
                  videoId="Vk2jDXxZIhs"
                  title="Prinsip Kerja Motor Segerak (Synchronous Motor)"
                  subtitle="Tonton penjelasan visual kelajuan segerak Ns = Nr"
                  compact
                />
              </div>
            )}

            {activeMotor.category === 'Fasa Belah' && (
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <div className="text-sm font-bold text-slate-900 dark:text-slate-100">Video Rujukan YouTube:</div>
                <YouTubeVideoCard
                  videoId="awrUxv7B-a8"
                  title="Cara Kerja Motor Aruhan Satu Fasa (Single Phase Induction)"
                  subtitle="Penerangan belitan pemula, kapasitor & medan magnet berputar"
                  compact
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={onNextModule}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-base font-semibold interactive-transition cursor-pointer whitespace-nowrap"
        >
          Seterusnya: Simulasi Proses Kendalian
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
