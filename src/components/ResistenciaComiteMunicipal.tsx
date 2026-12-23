import React from 'react';

const EVACUACION_EN_SECO = [
  'Defensa Zona Norte',
  'Dique Regulador Río Negro',
  'Estación de Bombeo Av. Soberanía Nacional',
  'Canal 16',
  'Dique Regulador Laguna Blanca',
];

const SISTEMAS_DEFENSA = [
  { nombre: 'Sistema Norte', detalle: 'Defensa Norte al río Negro; escurre hacia el Sistema del Dique del Río Negro.' },
  { nombre: 'Recinto Río Negro', detalle: 'Zona delimitada por el Dique Regulador Río Negro.' },
  { nombre: 'Sistema Centro', detalle: 'Entre el río Negro y las vías del ferrocarril; escurre hacia el Sistema del Dique del Río Negro.' },
  { nombre: 'Zona Canal Soberanía', detalle: 'Entre las vías del ferrocarril y el Canal de Av. Soberanía Nacional; escurre hacia el Canal Soberanía.' },
  { nombre: 'Sistema Sur / Canal 16', detalle: 'Entre la Av. Soberanía Nacional y Av. Malvinas Argentinas; escurre hacia el Canal 16.' },
  { nombre: 'Sistema Oeste', detalle: 'Zona Oeste y Ruta Nacional 11; escurre hacia el Canal 16.' },
];

export const ResistenciaComiteMunicipal: React.FC = () => (
  <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4 space-y-4">
    <div>
      <h3 className="text-sm font-bold text-white">Resistencia: Comité de Emergencia Municipal</h3>
      <p className="text-[11px] text-slate-400">Publicación de la Municipalidad de Resistencia del 23/12/2026.</p>
    </div>

    <div className="rounded-lg border border-red-900/60 bg-red-950/40 p-3">
      <div className="text-[11px] font-bold uppercase tracking-wider text-red-300 mb-1">Evacuación en seco urgente</div>
      <p className="text-[11px] text-slate-300 mb-2">Sectores ubicados fuera del anillo de defensa de la ciudad:</p>
      <ul className="text-xs text-slate-100 space-y-0.5 list-disc pl-4">
        {EVACUACION_EN_SECO.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <p className="text-[11px] text-slate-300 mt-2">Equipos municipales recorren los sectores afectados para anunciar la medida.</p>
    </div>

    <div className="rounded-lg border border-amber-900/60 bg-amber-950/30 p-3">
      <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300 mb-1">Nuevo pico de crecida</div>
      <p className="text-xs text-slate-100">Se prevé en las próximas 72 horas, en coincidencia con las fiestas y el fin de año.</p>
    </div>

    <div>
      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">Operativo de guardias</div>
      <ul className="text-xs text-slate-200 space-y-0.5 list-disc pl-4">
        <li>Sistema de bombeo con atención permanente.</li>
        <li>Equipos logísticos en territorio.</li>
        <li>Prevención y control de Tránsito y Guardia Ambiental.</li>
      </ul>
    </div>

    <div>
      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">Sistemas del anillo de defensa</div>
      <ul className="text-[11px] text-slate-300 space-y-1">
        {SISTEMAS_DEFENSA.map((s) => (
          <li key={s.nombre}>
            <span className="font-semibold text-slate-100">{s.nombre}:</span> {s.detalle}
          </li>
        ))}
      </ul>
    </div>

    <p className="text-[11px] text-slate-500">
      Fuente: <a href="https://www.instagram.com/muniresistencia/" target="_blank" rel="noopener noreferrer" className="underline">Municipalidad de Resistencia (@muniresistencia)</a>.
    </p>
  </div>
);

export default ResistenciaComiteMunicipal;
