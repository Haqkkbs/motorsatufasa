import React from 'react';
import { MOTOR_PARTS_HOTSPOTS, MotorTypeInfo } from '../data/motorData';

export const MotorSymbolsSvg: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* DC Motor Symbol */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-base font-bold text-slate-900 dark:text-slate-100">Motor Arus Terus (AT)</span>
          <span className="text-sm font-mono font-semibold text-indigo-700 dark:text-indigo-400">DC Motor</span>
        </div>
        <svg viewBox="0 0 260 110" className="w-full h-28 text-slate-900 dark:text-slate-100" role="img" aria-label="Simbol Motor AT (DC Motor)">
          {/* Left Lead */}
          <line x1="25" y1="55" x2="88" y2="55" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          {/* Right Lead */}
          <line x1="172" y1="55" x2="235" y2="55" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          {/* Plus / Minus signs */}
          <text x="50" y="42" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 font-mono text-lg font-bold">+</text>
          <text x="210" y="42" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-lg font-bold">−</text>
          {/* Brush blocks */}
          <rect x="88" y="47" width="8" height="16" rx="1.5" fill="currentColor" />
          <rect x="164" y="47" width="8" height="16" rx="1.5" fill="currentColor" />
          {/* Motor Circle */}
          <circle cx="130" cy="55" r="34" className="fill-indigo-50/70 dark:fill-slate-800/80" stroke="currentColor" strokeWidth="2.5" />
          {/* Letter M and DC bar */}
          <text x="130" y="59" textAnchor="middle" className="fill-current font-display text-2xl font-bold">M</text>
          <line x1="117" y1="70" x2="143" y2="70" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed">
          Terminal bertanda <span className="font-mono font-bold text-slate-900 dark:text-slate-100">+</span> dan <span className="font-mono font-bold text-slate-900 dark:text-slate-100">−</span> dengan garisan lurus di bawah huruf M bagi bekalan arus terus.
        </p>
      </div>

      {/* AC Motor Symbol */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-base font-bold text-slate-900 dark:text-slate-100">Motor Arus Ulang Alik (AU)</span>
          <span className="text-sm font-mono font-semibold text-teal-700 dark:text-teal-400">AC Motor</span>
        </div>
        <svg viewBox="0 0 260 110" className="w-full h-28 text-slate-900 dark:text-slate-100" role="img" aria-label="Simbol Motor AU (AC Motor)">
          {/* Left Lead */}
          <line x1="25" y1="55" x2="96" y2="55" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          {/* Right Lead */}
          <line x1="164" y1="55" x2="235" y2="55" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          {/* L / N signs */}
          <text x="50" y="42" textAnchor="middle" className="fill-teal-600 dark:fill-teal-400 font-mono text-base font-bold">L</text>
          <text x="210" y="42" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-base font-bold">N</text>
          {/* Terminal dots */}
          <circle cx="96" cy="55" r="3.5" fill="currentColor" />
          <circle cx="164" cy="55" r="3.5" fill="currentColor" />
          {/* Motor Circle */}
          <circle cx="130" cy="55" r="34" className="fill-teal-50/70 dark:fill-slate-800/80" stroke="currentColor" strokeWidth="2.5" />
          {/* Letter M and AC Sine wave */}
          <text x="130" y="56" textAnchor="middle" className="fill-current font-display text-2xl font-bold">M</text>
          <path
            d="M 118 71 Q 124 63 130 71 T 142 71"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed">
          Terminal bertanda <span className="font-mono font-bold text-slate-900 dark:text-slate-100">L</span> (Hidup) dan <span className="font-mono font-bold text-slate-900 dark:text-slate-100">N</span> (Neutral) dengan simbol gelombang sinus (~) bagi bekalan AU 240V / 50Hz.
        </p>
      </div>
    </div>
  );
};

interface MotorCutawayProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

export const MotorCutawayDiagram: React.FC<MotorCutawayProps> = ({ selectedId, onSelect }) => {
  const isSelected = (id: string) => selectedId === id;

  return (
    <div className="relative w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-5 sm:p-6 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
          Klik mana-mana nombor atau komponen pada keratan rentas untuk melihat fungsi terperinci.
        </p>
        <span className="text-sm font-mono font-semibold text-indigo-700 dark:text-indigo-400">Rajah Keratan Motor AU 1 Fasa</span>
      </div>

      <svg
        viewBox="0 0 800 420"
        className="w-full h-auto select-none"
        role="img"
        aria-label="Rajah interaktif keratan rentas binaan asas motor elektrik satu fasa"
      >
        {/* Subtle grid backdrop */}
        <defs>
          <pattern id="techGrid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" className="text-slate-200/70 dark:text-slate-800/70" strokeWidth="1" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="800" height="420" rx="12" fill="url(#techGrid)" />

        {/* Mounting feet / Base */}
        <path
          d="M 275 348 L 560 348 L 575 372 L 260 372 Z"
          className="fill-slate-300 dark:fill-slate-700 stroke-slate-500 dark:stroke-slate-500"
          strokeWidth="2"
        />
        <rect x="290" y="355" width="36" height="9" rx="3" className="fill-slate-100 dark:fill-slate-900" />
        <rect x="508" y="355" width="36" height="9" rx="3" className="fill-slate-100 dark:fill-slate-900" />

        {/* Outer Frame / Yoke (Kuk) */}
        <g
          onClick={() => onSelect('kuk')}
          className="cursor-pointer interactive-transition"
        >
          <rect
            x="215"
            y="88"
            width="420"
            height="262"
            rx="28"
            className={
              isSelected('kuk')
                ? 'fill-blue-100/80 dark:fill-blue-950/70 stroke-blue-600 dark:stroke-blue-400'
                : 'fill-slate-200/90 dark:fill-slate-800/90 stroke-slate-500 dark:stroke-slate-600 hover:stroke-blue-500'
            }
            strokeWidth={isSelected('kuk') ? '3' : '2'}
          />
          {/* Cooling fins on frame bottom */}
          {[312, 322, 332].map((yPos) => (
            <line
              key={yPos}
              x1="270"
              y1={yPos}
              x2="580"
              y2={yPos}
              className="stroke-slate-400 dark:stroke-slate-600"
              strokeWidth="2"
            />
          ))}
        </g>

        {/* Rear Cover (Penutup belakang) */}
        <path
          d="M 620 96 C 690 96 710 135 710 219 C 710 303 690 342 620 342 Z"
          onClick={() => onSelect('kuk')}
          className="cursor-pointer fill-slate-300/80 dark:fill-slate-800 stroke-slate-500 dark:stroke-slate-600"
          strokeWidth="2"
        />

        {/* Front Cover (Penutup depan) */}
        <path
          d="M 228 96 C 180 100 168 135 168 219 C 168 303 180 338 228 342 Z"
          onClick={() => onSelect('kuk')}
          className="cursor-pointer fill-slate-300/80 dark:fill-slate-800 stroke-slate-500 dark:stroke-slate-600"
          strokeWidth="2"
        />

        {/* Terminal Box (Kotak punca) */}
        <g onClick={() => onSelect('kotak-punca')} className="cursor-pointer">
          <rect
            x="290"
            y="26"
            width="124"
            height="64"
            rx="8"
            className={
              isSelected('kotak-punca')
                ? 'fill-blue-100 dark:fill-blue-900/80 stroke-blue-600 dark:stroke-blue-400'
                : 'fill-slate-200 dark:fill-slate-800 stroke-slate-500 dark:stroke-slate-500 hover:stroke-blue-500'
            }
            strokeWidth={isSelected('kotak-punca') ? '3' : '2'}
          />
          {/* Terminal studs inside box */}
          {[316, 342, 368, 392].map((cx) => (
            <circle key={cx} cx={cx} cy={58} r="6" className="fill-amber-500/90 stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.5" />
          ))}
        </g>

        {/* Internal Cavity */}
        <rect
          x="245"
          y="108"
          width="365"
          height="222"
          rx="12"
          className="fill-white dark:fill-slate-950 stroke-slate-300 dark:stroke-slate-700"
          strokeWidth="1.5"
        />

        {/* Stator Core & Windings (Pemegun) */}
        <g onClick={() => onSelect('pemegun')} className="cursor-pointer">
          {/* Top Stator Stack */}
          <rect
            x="305"
            y="112"
            width="210"
            height="42"
            rx="4"
            className={
              isSelected('pemegun')
                ? 'fill-blue-200 dark:fill-blue-900 stroke-blue-600 dark:stroke-blue-400'
                : 'fill-slate-300 dark:fill-slate-700 stroke-slate-500 dark:stroke-slate-500 hover:stroke-blue-500'
            }
            strokeWidth={isSelected('pemegun') ? '3' : '1.8'}
          />
          {/* Bottom Stator Stack */}
          <rect
            x="305"
            y="284"
            width="210"
            height="42"
            rx="4"
            className={
              isSelected('pemegun')
                ? 'fill-blue-200 dark:fill-blue-900 stroke-blue-600 dark:stroke-blue-400'
                : 'fill-slate-300 dark:fill-slate-700 stroke-slate-500 dark:stroke-slate-500 hover:stroke-blue-500'
            }
            strokeWidth={isSelected('pemegun') ? '3' : '1.8'}
          />
          {/* Copper End-Windings (Belitan Pemula & Larian) */}
          <rect x="275" y="116" width="32" height="36" rx="10" className="fill-amber-500/85 dark:fill-amber-600/85 stroke-amber-800 dark:stroke-amber-300" strokeWidth="1.5" />
          <rect x="513" y="116" width="32" height="36" rx="10" className="fill-amber-500/85 dark:fill-amber-600/85 stroke-amber-800 dark:stroke-amber-300" strokeWidth="1.5" />
          <rect x="275" y="286" width="32" height="36" rx="10" className="fill-amber-500/85 dark:fill-amber-600/85 stroke-amber-800 dark:stroke-amber-300" strokeWidth="1.5" />
          <rect x="513" y="286" width="32" height="36" rx="10" className="fill-amber-500/85 dark:fill-amber-600/85 stroke-amber-800 dark:stroke-amber-300" strokeWidth="1.5" />
        </g>

        {/* Shaft (Aci) */}
        <g onClick={() => onSelect('aci')} className="cursor-pointer">
          <rect
            x="55"
            y="206"
            width="625"
            height="26"
            rx="4"
            className={
              isSelected('aci')
                ? 'fill-blue-200 dark:fill-blue-800 stroke-blue-600 dark:stroke-blue-400'
                : 'fill-slate-300 dark:fill-slate-600 stroke-slate-500 dark:stroke-slate-400 hover:stroke-blue-500'
            }
            strokeWidth={isSelected('aci') ? '3' : '1.8'}
          />
          {/* Keyway on output shaft */}
          <rect x="70" y="212" width="52" height="6" rx="2" className="fill-slate-500 dark:fill-slate-900" />
        </g>

        {/* Squirrel Cage Rotor (Pemutar) */}
        <g onClick={() => onSelect('pemutar')} className="cursor-pointer">
          <rect
            x="318"
            y="162"
            width="184"
            height="114"
            rx="6"
            className={
              isSelected('pemutar')
                ? 'fill-sky-100 dark:fill-sky-900/70 stroke-blue-600 dark:stroke-blue-400'
                : 'fill-slate-200 dark:fill-slate-700 stroke-slate-500 dark:stroke-slate-400 hover:stroke-blue-500'
            }
            strokeWidth={isSelected('pemutar') ? '3' : '2'}
          />
          {/* Laminated Steel Lines & Copper/Aluminium Conductor Bars */}
          {[178, 196, 214, 232, 250, 264].map((yBar) => (
            <line
              key={yBar}
              x1="326"
              y1={yBar}
              x2="494"
              y2={yBar}
              className="stroke-amber-600 dark:stroke-amber-400"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          ))}
          {/* End shorting rings */}
          <rect x="314" y="166" width="9" height="106" rx="2" className="fill-amber-500 dark:fill-amber-500" />
          <rect x="497" y="166" width="9" height="106" rx="2" className="fill-amber-500 dark:fill-amber-500" />
        </g>

        {/* Centrifugal Switch (Suis Empar) */}
        <g onClick={() => onSelect('suis-empar')} className="cursor-pointer">
          <rect
            x="534"
            y="182"
            width="48"
            height="74"
            rx="8"
            className={
              isSelected('suis-empar')
                ? 'fill-emerald-100 dark:fill-emerald-900/70 stroke-emerald-600 dark:stroke-emerald-400'
                : 'fill-emerald-50 dark:fill-emerald-950/60 stroke-emerald-600/80 dark:stroke-emerald-500/70 hover:stroke-emerald-500'
            }
            strokeWidth={isSelected('suis-empar') ? '3' : '2'}
          />
          {/* Contacts illustration inside */}
          <circle cx="558" cy="198" r="5" className="fill-emerald-600 dark:fill-emerald-400" />
          <circle cx="558" cy="240" r="5" className="fill-emerald-600 dark:fill-emerald-400" />
          <line x1="558" y1="203" x2="558" y2="235" className="stroke-emerald-700 dark:stroke-emerald-300" strokeWidth="3" />
        </g>

        {/* Ball Bearings (Galas Bebola) */}
        <g onClick={() => onSelect('galas-bebola')} className="cursor-pointer">
          {/* Front bearing */}
          <rect
            x="212"
            y="186"
            width="28"
            height="66"
            rx="4"
            className={
              isSelected('galas-bebola')
                ? 'fill-blue-100 dark:fill-blue-900 stroke-blue-600 dark:stroke-blue-400'
                : 'fill-slate-100 dark:fill-slate-800 stroke-slate-500 dark:stroke-slate-400'
            }
            strokeWidth={isSelected('galas-bebola') ? '3' : '1.8'}
          />
          <circle cx="226" cy="197" r="5" className="fill-slate-500 dark:fill-slate-300" />
          <circle cx="226" cy="241" r="5" className="fill-slate-500 dark:fill-slate-300" />
          {/* Rear bearing */}
          <rect
            x="596"
            y="186"
            width="28"
            height="66"
            rx="4"
            className={
              isSelected('galas-bebola')
                ? 'fill-blue-100 dark:fill-blue-900 stroke-blue-600 dark:stroke-blue-400'
                : 'fill-slate-100 dark:fill-slate-800 stroke-slate-500 dark:stroke-slate-400'
            }
            strokeWidth={isSelected('galas-bebola') ? '3' : '1.8'}
          />
          <circle cx="610" cy="197" r="5" className="fill-slate-500 dark:fill-slate-300" />
          <circle cx="610" cy="241" r="5" className="fill-slate-500 dark:fill-slate-300" />
        </g>

        {/* Cooling Fan (Kipas) */}
        <g onClick={() => onSelect('kipas')} className="cursor-pointer">
          <rect
            x="644"
            y="148"
            width="22"
            height="142"
            rx="6"
            className={
              isSelected('kipas')
                ? 'fill-blue-200 dark:fill-blue-900 stroke-blue-600 dark:stroke-blue-400'
                : 'fill-slate-300 dark:fill-slate-700 stroke-slate-500 dark:stroke-slate-400 hover:stroke-blue-500'
            }
            strokeWidth={isSelected('kipas') ? '3' : '2'}
          />
          {[164, 184, 254, 274].map((fy) => (
            <line key={fy} x1="646" y1={fy} x2="664" y2={fy} className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="2" />
          ))}
        </g>

        {/* Interactive Numbered Hotspot Pins */}
        {MOTOR_PARTS_HOTSPOTS.map((part, index) => {
          const cx = (part.x / 100) * 800;
          const cy = (part.y / 100) * 420;
          const active = selectedId === part.id;
          return (
            <g
              key={part.id}
              onClick={() => onSelect(part.id)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={`Pilih bahagian ${part.name}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(part.id);
                }
              }}
            >
              {active && (
                <circle
                  cx={cx}
                  cy={cy}
                  r="21"
                  className="fill-blue-500/20 stroke-blue-500"
                  strokeWidth="1.5"
                />
              )}
              <circle
                cx={cx}
                cy={cy}
                r="14"
                className={
                  active
                    ? 'fill-blue-600 dark:fill-blue-500 stroke-white dark:stroke-slate-950'
                    : part.category === 'utama'
                      ? 'fill-slate-900 dark:fill-slate-100 stroke-white dark:stroke-slate-950'
                      : 'fill-slate-600 dark:fill-slate-400 stroke-white dark:stroke-slate-950'
                }
                strokeWidth="2.5"
              />
              <text
                x={cx}
                y={cy + 4.5}
                textAnchor="middle"
                className={
                  active
                    ? 'fill-white font-mono text-xs font-bold'
                    : 'fill-white dark:fill-slate-950 font-mono text-xs font-bold'
                }
              >
                {index + 1}
              </text>
            </g>
          );
        })}

        {/* Clean Non-Overlapping Legend Bar at Bottom of SVG */}
        <g transform="translate(20, 396)">
          <circle cx="8" cy="-4" r="5" className="fill-slate-900 dark:fill-slate-100" />
          <text x="20" y="0" className="fill-slate-600 dark:fill-slate-400 text-xs font-sans">Bahagian Utama (1–3)</text>
          <circle cx="178" cy="-4" r="5" className="fill-slate-500 dark:fill-slate-400" />
          <text x="190" y="0" className="fill-slate-600 dark:fill-slate-400 text-xs font-sans">Bahagian Sokongan (4–8)</text>
          <circle cx="366" cy="-4" r="5" className="fill-blue-600 dark:fill-blue-500" />
          <text x="378" y="0" className="fill-slate-600 dark:fill-slate-400 text-xs font-sans">Bahagian Dipilih</text>
        </g>
      </svg>
    </div>
  );
};

interface CircuitSchematicProps {
  circuitKey: MotorTypeInfo['circuitKey'];
}

export const MotorCircuitSchematic: React.FC<CircuitSchematicProps> = ({ circuitKey }) => {
  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-4">
      <svg
        viewBox="0 0 380 210"
        className="w-full h-44 text-slate-900 dark:text-slate-100"
        role="img"
        aria-label={`Skematik litar ${circuitKey}`}
      >
        {(circuitKey === 'split_resistance' ||
          circuitKey === 'split_cap_start' ||
          circuitKey === 'split_perm_cap' ||
          circuitKey === 'split_cap_start_run') && (
          <>
            {/* Supply terminals */}
            <circle cx="34" cy="54" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="34" cy="176" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
            <text x="16" y="114" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-sans">Bekalan</text>
            <text x="16" y="128" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono">AU 240V</text>

            {/* Top bus to Main Winding */}
            <line x1="40" y1="54" x2="178" y2="54" stroke="currentColor" strokeWidth="2" />
            {/* Main Winding Coil (Belitan Utama) */}
            <path
              d="M 178 54 C 182 38, 194 38, 198 54 C 202 38, 214 38, 218 54 C 222 38, 234 38, 238 54 C 242 38, 254 38, 258 54 C 262 38, 274 38, 278 54"
              fill="none"
              className="stroke-blue-600 dark:stroke-blue-400"
              strokeWidth="2.5"
            />
            <text x="228" y="30" textAnchor="middle" className="fill-blue-700 dark:fill-blue-300 text-[11px] font-semibold">
              Belitan Utama (Larian)
            </text>
            {/* Right return rail */}
            <polyline points="278,54 330,54 330,176 40,176" fill="none" stroke="currentColor" strokeWidth="2" />

            {/* Rotor Circle */}
            <circle cx="242" cy="118" r="38" className="fill-white dark:fill-slate-900 stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.2" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={deg}
                  cx={242 + Math.cos(rad) * 30}
                  cy={118 + Math.sin(rad) * 30}
                  r="3"
                  className="fill-amber-500"
                />
              );
            })}
            <text x="242" y="122" textAnchor="middle" className="fill-current text-xs font-semibold">Rotor</text>

            {/* Aux Branch vertical drop */}
            <line x1="126" y1="54" x2="126" y2="70" stroke="currentColor" strokeWidth="2" />
            {/* Aux Winding (Belitan Tambahan) */}
            <path
              d="M 126 70 C 142 74, 142 84, 126 88 C 142 92, 142 102, 126 106 C 142 110, 142 120, 126 124"
              fill="none"
              className="stroke-amber-600 dark:stroke-amber-400"
              strokeWidth="2.5"
            />
            <text x="78" y="94" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-semibold">
              Belitan
            </text>
            <text x="78" y="106" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-semibold">
              Tambahan
            </text>

            {/* Variant-specific branch below Aux Winding */}
            {circuitKey === 'split_resistance' && (
              <>
                <line x1="126" y1="124" x2="126" y2="142" stroke="currentColor" strokeWidth="2" />
                <circle cx="126" cy="145" r="3.5" fill="none" stroke="currentColor" strokeWidth="2" />
                <line x1="126" y1="149" x2="138" y2="165" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" />
                <circle cx="126" cy="166" r="3.5" fill="none" stroke="currentColor" strokeWidth="2" />
                <line x1="126" y1="170" x2="126" y2="176" stroke="currentColor" strokeWidth="2" />
                <text x="150" y="160" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-semibold">Suis Empar</text>
              </>
            )}

            {circuitKey === 'split_cap_start' && (
              <>
                <line x1="126" y1="124" x2="126" y2="136" stroke="currentColor" strokeWidth="2" />
                {/* Capacitor */}
                <line x1="114" y1="136" x2="138" y2="136" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2.5" />
                <line x1="114" y1="143" x2="138" y2="143" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2.5" />
                <text x="86" y="143" textAnchor="middle" className="fill-blue-700 dark:fill-blue-300 text-[10px] font-semibold">Pemuat</text>
                <line x1="126" y1="143" x2="126" y2="152" stroke="currentColor" strokeWidth="2" />
                {/* Switch */}
                <circle cx="126" cy="154" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <line x1="126" y1="157" x2="137" y2="168" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.3" />
                <circle cx="126" cy="169" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <line x1="126" y1="172" x2="126" y2="176" stroke="currentColor" strokeWidth="2" />
                <text x="148" y="166" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-semibold">Suis Empar</text>
              </>
            )}

            {circuitKey === 'split_perm_cap' && (
              <>
                <line x1="126" y1="124" x2="126" y2="144" stroke="currentColor" strokeWidth="2" />
                <line x1="112" y1="144" x2="140" y2="144" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2.8" />
                <line x1="112" y1="153" x2="140" y2="153" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2.8" />
                <line x1="126" y1="153" x2="126" y2="176" stroke="currentColor" strokeWidth="2" />
                <text x="148" y="152" className="fill-blue-700 dark:fill-blue-300 text-[10px] font-semibold">Pemuat Kekal</text>
                <text x="148" y="164" className="fill-slate-500 dark:fill-slate-400 text-[9px]">(Tiada Suis Empar)</text>
              </>
            )}

            {circuitKey === 'split_cap_start_run' && (
              <>
                {/* Split into two parallel capacitor branches */}
                <line x1="126" y1="124" x2="126" y2="132" stroke="currentColor" strokeWidth="2" />
                <line x1="100" y1="132" x2="162" y2="132" stroke="currentColor" strokeWidth="2" />
                {/* Left branch: Start Cap + Centrifugal Switch */}
                <line x1="100" y1="132" x2="100" y2="140" stroke="currentColor" strokeWidth="2" />
                <line x1="90" y1="140" x2="110" y2="140" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2.4" />
                <line x1="90" y1="146" x2="110" y2="146" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2.4" />
                <line x1="100" y1="146" x2="100" y2="154" stroke="currentColor" strokeWidth="2" />
                <line x1="100" y1="154" x2="110" y2="166" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.2" />
                <line x1="100" y1="168" x2="100" y2="176" stroke="currentColor" strokeWidth="2" />
                <text x="58" y="152" textAnchor="middle" className="fill-blue-700 dark:fill-blue-300 text-[9px] font-mono">C1 Mula</text>
                <text x="58" y="164" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[9px]">+ Suis Empar</text>
                {/* Right branch: Run Cap (3-6 uF) */}
                <line x1="162" y1="132" x2="162" y2="148" stroke="currentColor" strokeWidth="2" />
                <line x1="152" y1="148" x2="172" y2="148" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.4" />
                <line x1="152" y1="154" x2="172" y2="154" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.4" />
                <line x1="162" y1="154" x2="162" y2="176" stroke="currentColor" strokeWidth="2" />
                <text x="196" y="154" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9px] font-mono">C2 Larian</text>
                <text x="196" y="165" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono">3–6 µF</text>
              </>
            )}
          </>
        )}

        {circuitKey === 'repulsion' && (
          <>
            {/* Stator outer ring */}
            <circle cx="190" cy="95" r="70" fill="none" stroke="currentColor" strokeWidth="2.5" />
            {/* Left N pole & Right S pole */}
            <path d="M 122 65 L 148 72 L 148 118 L 122 125" fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="3" />
            <path d="M 258 65 L 232 72 L 232 118 L 258 125" fill="none" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="3" />
            <text x="135" y="100" textAnchor="middle" className="fill-blue-700 dark:fill-blue-300 font-mono text-sm font-bold">N</text>
            <text x="245" y="100" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 font-mono text-sm font-bold">S</text>
            {/* Wound Rotor with brushes */}
            <circle cx="190" cy="95" r="32" className="fill-white dark:fill-slate-900 stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.5" />
            <text x="190" y="92" textAnchor="middle" className="fill-current text-[10px] font-semibold">Pemutar</text>
            <text x="190" y="105" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px]">Berbelit + Berus</text>
            {/* Shorted brushes across commutator */}
            <line x1="168" y1="73" x2="212" y2="117" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" strokeDasharray="4 3" />
            {/* AC Source */}
            <circle cx="190" cy="186" r="14" className="fill-white dark:fill-slate-900 stroke-current" strokeWidth="2" />
            <path d="M 183 186 Q 186.5 180 190 186 T 197 186" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="135" y1="125" x2="135" y2="186" stroke="currentColor" strokeWidth="1.8" />
            <line x1="135" y1="186" x2="176" y2="186" stroke="currentColor" strokeWidth="1.8" />
            <line x1="245" y1="125" x2="245" y2="186" stroke="currentColor" strokeWidth="1.8" />
            <line x1="204" y1="186" x2="245" y2="186" stroke="currentColor" strokeWidth="1.8" />
            <text x="315" y="88" textAnchor="middle" className="fill-blue-700 dark:fill-blue-300 text-[11px] font-semibold">N tolak N</text>
            <text x="315" y="104" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">Tork Tolakan</text>
          </>
        )}

        {circuitKey === 'universal' && (
          <>
            {/* Series AC/DC source left */}
            <circle cx="80" cy="105" r="24" className="fill-white dark:fill-slate-900 stroke-current" strokeWidth="2.2" />
            <path d="M 70 100 Q 75 92 80 100 T 90 100" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="70" y1="112" x2="90" y2="112" stroke="currentColor" strokeWidth="2" />
            <text x="80" y="148" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono">AC / DC</text>

            {/* Series Loop */}
            <polyline points="80,81 80,36 260,36 260,52" fill="none" stroke="currentColor" strokeWidth="2" />
            {/* Field Coil Top */}
            <path
              d="M 260 52 C 276 55, 276 64, 260 67 C 276 70, 276 79, 260 82"
              fill="none"
              className="stroke-blue-600 dark:stroke-blue-400"
              strokeWidth="2.5"
            />
            <text x="320" y="70" textAnchor="middle" className="fill-blue-700 dark:fill-blue-300 text-[10px] font-semibold">Gelung Medan</text>

            {/* Armature with brushes */}
            <rect x="253" y="84" width="14" height="5" fill="currentColor" />
            <circle cx="260" cy="108" r="19" className="fill-white dark:fill-slate-900 stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.4" />
            <text x="260" y="112" textAnchor="middle" className="fill-current text-[10px] font-bold">Angker</text>
            <rect x="253" y="127" width="14" height="5" fill="currentColor" />

            {/* Field Coil Bottom */}
            <path
              d="M 260 132 C 276 135, 276 144, 260 147 C 276 150, 276 159, 260 162"
              fill="none"
              className="stroke-blue-600 dark:stroke-blue-400"
              strokeWidth="2.5"
            />
            <text x="320" y="150" textAnchor="middle" className="fill-blue-700 dark:fill-blue-300 text-[10px] font-semibold">Gelung Medan</text>
            <polyline points="260,162 260,178 80,178 80,129" fill="none" stroke="currentColor" strokeWidth="2" />
          </>
        )}

        {circuitKey === 'shaded_pole' && (
          <>
            {/* AC Supply */}
            <circle cx="48" cy="105" r="18" className="fill-white dark:fill-slate-900 stroke-current" strokeWidth="2" />
            <path d="M 40 105 Q 44 98 48 105 T 56 105" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="66" y1="105" x2="96" y2="105" stroke="currentColor" strokeWidth="2" />
            {/* Left Stator Pole with main winding */}
            <path d="M 142 64 L 98 64 L 98 146 L 142 146" fill="none" stroke="currentColor" strokeWidth="10" strokeLinejoin="round" />
            {/* Shading Copper Ring */}
            <rect x="130" y="54" width="18" height="22" rx="4" className="fill-amber-500 stroke-amber-800 dark:stroke-amber-200" strokeWidth="2" />
            <text x="138" y="42" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-semibold">Gelang Tembaga</text>

            {/* Right Stator Pole */}
            <path d="M 244 64 L 288 64 L 288 146 L 244 146" fill="none" stroke="currentColor" strokeWidth="10" strokeLinejoin="round" />
            <rect x="238" y="134" width="18" height="22" rx="4" className="fill-amber-500 stroke-amber-800 dark:stroke-amber-200" strokeWidth="2" />

            {/* Flux arrows */}
            <path d="M 148 82 Q 193 66 238 82" fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2" strokeDasharray="5 3" />
            <path d="M 148 128 Q 193 144 238 128" fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2" strokeDasharray="5 3" />
            <text x="193" y="56" textAnchor="middle" className="fill-blue-700 dark:fill-blue-300 text-[10px] font-semibold">Fluks Terlewat Fasa</text>

            {/* Squirrel cage rotor */}
            <circle cx="193" cy="105" r="32" className="fill-white dark:fill-slate-900 stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.4" />
            <text x="193" y="109" textAnchor="middle" className="fill-current text-[11px] font-semibold">Rotor</text>
            <text x="193" y="182" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">Medan berputar lemah memulakan rotor sangkar tupai</text>
          </>
        )}

        {circuitKey === 'synchronous' && (
          <>
            {/* Stator Rotating Field */}
            <circle cx="190" cy="100" r="66" fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="3" strokeDasharray="10 6" />
            <text x="190" y="24" textAnchor="middle" className="fill-blue-700 dark:fill-blue-300 text-[11px] font-semibold">
              Medan Magnet Berputar Pemegun (Ns)
            </text>
            {/* Rotor Locked Pole */}
            <rect x="158" y="76" width="64" height="48" rx="10" className="fill-white dark:fill-slate-900 stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.4" />
            <text x="174" y="105" textAnchor="middle" className="fill-blue-600 dark:fill-blue-400 font-mono text-sm font-bold">N</text>
            <text x="206" y="105" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-mono text-sm font-bold">S</text>
            <line x1="190" y1="78" x2="190" y2="122" stroke="currentColor" strokeWidth="1.5" />
            <text x="190" y="190" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 font-mono text-xs font-semibold">
              Terkunci Segerak: Ns = Nr (Kelajuan Malar)
            </text>
          </>
        )}
      </svg>
    </div>
  );
};
