import React, { useState } from 'react';
import {
  Calculator,
  AlertTriangle,
  CheckCircle2,
  Eye,
} from 'lucide-react';
import { MOTOR_TYPES, MotorCategory, RatingLevel } from '../data/motorData';
import { MotorCircuitSchematic } from './MotorDiagrams';
import { PdfFigure } from './PdfFigure';
import { YouTubeVideoCard } from './YouTubeVideoCard';
import { SlideModal } from './SlideModal';
import { InductionSim3D, ProcessCircuit3D } from './CircuitLab3D';

interface Module3Props {
  page?: 1 | 2;
}

type PowerUnit = 'hp' | 'w' | 'kw';

const WATTS_PER_HP = 745.7;

export const Module3CalculatorTypes: React.FC<Module3Props> = ({ page = 1 }) => {
  const [inputUnit, setInputUnit] = useState<PowerUnit>('hp');
  const [inputValue, setInputValue] = useState<string>('1');

  const [categoryFilter, setCategoryFilter] = useState<'Semua' | MotorCategory>('Semua');
  const [torqueFilter, setTorqueFilter] = useState<'Semua' | RatingLevel>('Semua');
  const [detailMotorId, setDetailMotorId] = useState<string | null>(null);
  const [diagramMode, setDiagramMode] = useState<'pdf' | 'svg' | '3d'>('pdf');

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

  const detailMotor = detailMotorId
    ? MOTOR_TYPES.find((m) => m.id === detailMotorId) || null
    : null;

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

  // PAGE 1: Interactive Power Unit Converter
  if (page === 1) {
    return (
      <div className="h-full flex flex-col justify-center gap-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
              Modul 03
            </span>
            <span aria-hidden="true">·</span>
            <span>Objektif 1.3 · Rujukan Halaman 5</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mt-1">
            Kalkulator Penukaran Kuasa Motor (HP ↔ W ↔ kW)
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1">
            Formula rasmi nota halaman 5:{' '}
            <span className="font-mono font-bold text-indigo-700 dark:text-indigo-400">
              1 HP = 745.7 W = 0.7457 kW
            </span>
          </p>
        </div>

        <section className="rounded-2xl border border-teal-200/80 dark:border-teal-900/70 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <label
                  htmlFor="power-input"
                  className="flex items-center gap-2 text-sm sm:text-base font-bold text-slate-800 dark:text-slate-200 mb-2"
                >
                  <Calculator className="w-5 h-5 text-teal-600 dark:text-teal-400" />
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
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-mono text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
                <div className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                  Contoh nilai daripada nota PDF:
                </div>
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

            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-900">
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Horsepower (HP)
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-indigo-700 dark:text-indigo-300 mt-1">
                    {isValid ? hp.toFixed(3) : '—'}{' '}
                    <span className="text-sm font-normal text-slate-500">HP</span>
                  </div>
                </div>
                <div className="p-5 rounded-xl bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200/80 dark:border-teal-900">
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Watt (W)
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-teal-700 dark:text-teal-300 mt-1">
                    {isValid ? watts.toFixed(1) : '—'}{' '}
                    <span className="text-sm font-normal text-slate-500">W</span>
                  </div>
                </div>
                <div className="p-5 rounded-xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900">
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Kilowatt (kW)
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-amber-700 dark:text-amber-300 mt-1">
                    {isValid ? kw.toFixed(4) : '—'}{' '}
                    <span className="text-sm font-normal text-slate-500">kW</span>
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
                      ? 'MELEBIHI HAD LAZIM (> 8 kW): Motor satu fasa lazimnya dihadkan sehingga 8 kW sahaja. Untuk beban lebih besar, gunakan motor 3 fasa.'
                      : exceedsTypicalDomestic
                        ? 'JULAT SEDERHANA–TINGGI (3 HP – 8 kW): Masih di bawah had 8 kW, namun motor satu fasa biasanya sesuai untuk beban < 3 HP.'
                        : 'SESUAI UNTUK MOTOR 1 FASA (< 3 HP): Berada dalam julat ideal bagi beban ringan hingga sederhana pada bekalan 240V / 50Hz.'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // PAGE 2: 9 Motor Types Table (Click any row -> Opens Rich Popup with Photo, Schematic, Notes & Video!)
  return (
    <div className="h-full flex flex-col gap-3">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
              Modul 03
            </span>
            <span aria-hidden="true">·</span>
            <span>Rujukan Halaman 16 – 36 & 42 – 43</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
            Jadual 9 Jenis Motor AC 1 Fasa{' '}
            <span className="text-sm sm:text-base font-normal text-slate-500 dark:text-slate-400">
              (Klik baris untuk buka Popup butiran, rajah &amp; video)
            </span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-0.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                  categoryFilter === cat
                    ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-0.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            {(['Semua', 'Tinggi', 'Rendah'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setTorqueFilter(lvl)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                  torqueFilter === lvl
                    ? 'bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {lvl === 'Semua' ? 'Semua Tork' : `Tork ${lvl}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex-1 min-h-0 flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-slate-600 dark:text-slate-400">
                <th className="py-2.5 px-3 font-bold w-10">Bil.</th>
                <th className="py-2.5 px-3 font-bold">Jenis Motor</th>
                <th className="py-2.5 px-3 font-bold">Kategori</th>
                <th className="py-2.5 px-3 font-bold">Daya Kilas (Tork)</th>
                <th className="py-2.5 px-3 font-bold">Arus</th>
                <th className="py-2.5 px-3 font-bold">Kuasa</th>
                <th className="py-2.5 px-3 font-bold text-right">Butiran</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredMotors.map((motor) => (
                <tr
                  key={motor.id}
                  onClick={() => {
                    setDiagramMode('pdf');
                    setDetailMotorId(motor.id);
                  }}
                  className="cursor-pointer interactive-transition hover:bg-indigo-50/70 dark:hover:bg-indigo-950/40"
                >
                  <td className="py-2.5 px-3 font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    {motor.tableNumber}
                  </td>
                  <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-slate-100">
                    {motor.name}
                  </td>
                  <td className="py-2.5 px-3 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                    {motor.category}
                  </td>
                  <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">
                    <span
                      className={
                        motor.torqueLevel === 'Tinggi'
                          ? 'font-bold text-teal-700 dark:text-teal-400'
                          : ''
                      }
                    >
                      {motor.torqueDesc}
                    </span>
                  </td>
                  <td
                    className={`py-2.5 px-3 font-semibold ${
                      motor.currentLevel === 'Tinggi'
                        ? 'text-amber-700 dark:text-amber-400 font-bold'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {motor.currentLevel}
                  </td>
                  <td
                    className={`py-2.5 px-3 font-semibold ${
                      motor.powerLevel === 'Tinggi'
                        ? 'text-amber-700 dark:text-amber-400 font-bold'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {motor.powerLevel}
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold whitespace-nowrap">
                      <Eye className="w-3.5 h-3.5" />
                      Buka
                    </span>
                  </td>
                </tr>
              ))}
              {filteredMotors.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="py-8 text-center text-base text-slate-500 dark:text-slate-400"
                  >
                    Tiada jenis motor sepadan dengan gabungan penapis dipilih.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Rich Motor Detail Popup Modal */}
      <SlideModal
        open={detailMotor !== null}
        onClose={() => setDetailMotorId(null)}
        title={detailMotor ? `${detailMotor.tableNumber}. ${detailMotor.name}` : ''}
        subtitle={
          detailMotor
            ? `${detailMotor.englishName} · Kategori: ${detailMotor.category}`
            : ''
        }
        maxWidthClass="max-w-5xl"
      >
        {detailMotor && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-4">
              <PdfFigure
                src={detailMotor.photoUrl}
                alt={detailMotor.photoCaption}
                caption={detailMotor.photoCaption}
                pageRef={detailMotor.photoPageRef}
                aspectClass="h-48"
                compact
              />

              <div className="space-y-2.5">
                <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  {detailMotor.schematicPhotoUrl && (
                    <button
                      type="button"
                      onClick={() => setDiagramMode('pdf')}
                      className={`flex-1 px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                        diagramMode === 'pdf'
                          ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Rajah PDF
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setDiagramMode('svg')}
                    className={`flex-1 px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                      diagramMode === 'svg' ||
                      (!detailMotor.schematicPhotoUrl && diagramMode === 'pdf')
                        ? 'bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Skematik 2D
                  </button>
                  <button
                    type="button"
                    onClick={() => setDiagramMode('3d')}
                    className={`flex-1 px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold interactive-transition cursor-pointer whitespace-nowrap ${
                      diagramMode === '3d'
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Model 3D
                  </button>
                </div>

                {diagramMode === '3d' ? (
                  detailMotor.category === 'Kutub Terteduh' ? (
                    <ProcessCircuit3D
                      scenarioId="shaded-pole"
                      stepIdx={2}
                      speedPct={85}
                      switchClosed={null}
                      onFallback2D={() => setDiagramMode('svg')}
                    />
                  ) : detailMotor.category === 'Penukartertib' ? (
                    <ProcessCircuit3D
                      scenarioId="repulsion-cycle"
                      stepIdx={2}
                      speedPct={90}
                      switchClosed={null}
                      onFallback2D={() => setDiagramMode('svg')}
                    />
                  ) : detailMotor.category === 'Segerak' ? (
                    <InductionSim3D
                      simMode="segerak"
                      powerOn
                      speedPct={95}
                      startWindingReversed={false}
                      centrifugalSwitchClosed={false}
                      onFallback2D={() => setDiagramMode('svg')}
                    />
                  ) : (
                    <ProcessCircuit3D
                      scenarioId="cap-start-run"
                      stepIdx={1}
                      speedPct={65}
                      switchClosed={true}
                      onFallback2D={() => setDiagramMode('svg')}
                    />
                  )
                ) : detailMotor.schematicPhotoUrl && diagramMode === 'pdf' ? (
                  <PdfFigure
                    src={detailMotor.schematicPhotoUrl}
                    alt={detailMotor.schematicCaption || detailMotor.name}
                    caption={
                      detailMotor.schematicCaption ||
                      `Rajah Litar ${detailMotor.name}`
                    }
                    pageRef={detailMotor.schematicPageRef}
                    aspectClass="h-52"
                    compact
                  />
                ) : (
                  <MotorCircuitSchematic circuitKey={detailMotor.circuitKey} />
                )}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <p className="text-base text-slate-800 dark:text-slate-100 leading-relaxed font-medium">
                {detailMotor.definition}
              </p>

              <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Prinsip &amp; Ciri Utama:
                </div>
                <ul className="space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {detailMotor.workingPoints.map((pt, i) => (
                    <li key={i}>• {pt}</li>
                  ))}
                </ul>
              </div>

              {detailMotor.specialNote && (
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
                  <strong>Nota Penting:</strong> {detailMotor.specialNote}
                </div>
              )}

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                <div className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1">
                  Contoh Aplikasi (Nota PDF):
                </div>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {detailMotor.applications.join(' · ')}
                </p>
              </div>

              {detailMotor.category === 'Segerak' && (
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                  <YouTubeVideoCard
                    videoId="Vk2jDXxZIhs"
                    title="Prinsip Kerja Motor Segerak (Synchronous Motor)"
                    subtitle="Tonton penjelasan visual kelajuan segerak Ns = Nr"
                    compact
                  />
                </div>
              )}

              {detailMotor.category === 'Fasa Belah' && (
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                  <YouTubeVideoCard
                    videoId="awrUxv7B-a8"
                    title="Cara Kerja Motor Aruhan Satu Fasa"
                    subtitle="Penerangan belitan pemula, kapasitor & medan magnet berputar"
                    compact
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </SlideModal>
    </div>
  );
};
