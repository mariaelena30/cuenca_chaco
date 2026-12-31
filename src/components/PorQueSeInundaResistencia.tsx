import React from 'react';

const TELEFONOS_DEFENSA_CIVIL = [
  { nombre: 'ResiBot (Centro de Atención Digital)', numero: '3624 858825' },
  { nombre: 'Dirección General de Defensa Civil (WhatsApp)', numero: '362 516 2913' },
  { nombre: 'Dirección General de Defensa Civil (WhatsApp)', numero: '362 529 9957' },
];

const PASOS = [
  'El río Paraná sube y supera el nivel de evacuación: en Barranqueras, el umbral es 6,50 m.',
  'La ciudad está protegida por un anillo de defensas (terraplenes). Los sectores fuera de ese anillo son los primeros en quedar bajo agua.',
  'Cuando el río está alto, el agua de lluvia no puede salir sola por gravedad. Por eso hacen falta canales de desagüe y estaciones de bombeo.',
  'Si el nivel sigue subiendo, las zonas de desagüe y los sectores bajos se inundan aunque estén dentro de la ciudad.',
];

export const PorQueSeInundaResistencia: React.FC = () => (
  <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4 space-y-4">
    <div>
      <h3 className="text-sm font-bold text-white">¿Por qué se inunda Resistencia?</h3>
      <p className="text-[11px] text-slate-400">Explicación basada en las publicaciones de la Municipalidad de Resistencia y Defensa Civil (23/12/2026).</p>
    </div>

    <div className="rounded-lg border border-red-900/60 bg-red-950/40 p-3">
      <div className="text-[11px] font-bold uppercase tracking-wider text-red-300 mb-1">Situación del 23/12</div>
      <p className="text-xs text-slate-100">
        Río Paraná en el puerto de Barranqueras: <span className="font-bold">7,91 m</span> a las 02:00 del 23/12
        (+0,06 m en 24 h). Superó el nivel de evacuación de 6,50 m.
      </p>
      <p className="text-xs text-slate-100 mt-1">
        Pronóstico de Defensa Civil (23/12): el río seguiría subiendo, <span className="font-bold">hasta unos 8,00 m hacia el 30/12</span>.
      </p>
    </div>

    <div className="rounded-lg border border-slate-700 bg-slate-950/60 p-3">
      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">Situación al 31/12</div>
      <p className="text-xs text-slate-100">
        Río Paraná en Puerto Barranqueras: <span className="font-bold">8,07 m</span> a las 12:00 del 31/12, según el portal
        de Hidroalerta Vilelas (estacionado, bajó 3 cm desde la lectura anterior). Sigue por encima del nivel de evacuación de 6,50 m.
      </p>
    </div>

    <div>
      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">Qué pasa</div>
      <ol className="text-xs text-slate-200 space-y-1.5 list-decimal pl-4">
        {PASOS.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ol>
    </div>

    <div>
      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">Teléfonos de Defensa Civil</div>
      <ul className="space-y-1.5">
        {TELEFONOS_DEFENSA_CIVIL.map((t) => (
          <li key={t.numero} className="flex items-center justify-between gap-3 rounded-md bg-slate-950/70 border border-slate-800 px-3 py-2">
            <span className="text-[11px] text-slate-300">{t.nombre}</span>
            <a href={`tel:${t.numero.replace(/\D/g, '')}`} className="text-xs font-mono font-bold text-emerald-300 whitespace-nowrap">
              {t.numero}
            </a>
          </li>
        ))}
      </ul>
    </div>

    <p className="text-[11px] text-slate-500">
      Fuente: <a href="https://www.instagram.com/defensacivilresistencia/" target="_blank" rel="noopener noreferrer" className="underline">Defensa Civil Resistencia (@defensacivilresistencia)</a>, nivel tomado de Prefectura Naval Argentina vía copernicus.com.ar.
    </p>
  </div>
);

export default PorQueSeInundaResistencia;
