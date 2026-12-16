import React from 'react';
import { LECTURA_PORTAL_VILELAS as L, ZONAS_PORTAL_VILELAS } from '../data/lecturaPortalVilelas';

const horasDesde = (iso: string): number => (Date.now() - new Date(iso).getTime()) / 3_600_000;

const fechaCorta = (iso: string): string =>
  new Date(iso).toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Argentina/Buenos_Aires' });

const coma = (n: number): string => n.toFixed(2).replace('.', ',');

const colorEstado = (estado: string): string =>
  estado === 'EVACUACIÓN' || estado === 'CORTADO'
    ? 'bg-red-900/60 text-red-300 border-red-500/60'
    : estado === 'ALERTA'
    ? 'bg-amber-900/50 text-amber-300 border-amber-500/60'
    : 'bg-slate-800 text-slate-300 border-slate-600';

export const LecturaPortalVilelas: React.FC = () => {
  const horas = horasDesde(L.actualizado);
  const sobreEvacuacion = L.altura_m >= L.umbral_evacuacion_m;
  const sobreAlerta = L.altura_m >= L.umbral_alerta_m;
  const desactualizada = horas > 2;

  return (
    <section className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/60" style={{ boxSizing: 'border-box', maxWidth: '100%' }}>
      <h2 className="text-base font-bold text-white mb-1">Puerto Vilelas: río y zonas afectadas</h2>
      <p className="text-xs text-slate-400 mb-3">
        Fuente principal: Hidroalerta Vilelas (se actualiza cada 2 horas). Carga manual, no es en vivo.
        Respaldo: INA, que a veces no responde los fines de semana y puede estar desactualizado.
      </p>

      {/* Umbrales al frente */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="rounded-lg border border-amber-500/60 bg-amber-900/30 p-2">
          <div className="text-[11px] text-amber-300 font-bold uppercase">Alerta desde</div>
          <div className="text-xl font-black font-mono text-amber-200">{coma(L.umbral_alerta_m)} m</div>
        </div>
        <div className="rounded-lg border border-red-500/60 bg-red-900/30 p-2">
          <div className="text-[11px] text-red-300 font-bold uppercase">Evacuación desde</div>
          <div className="text-xl font-black font-mono text-red-200">{coma(L.umbral_evacuacion_m)} m</div>
        </div>
      </div>

      <p className="text-sm text-slate-200">
        <span className="font-semibold">{L.estacion}:</span>{' '}
        <span className="text-2xl font-black text-white">{coma(L.altura_m)} m</span>
      </p>
      <p className={`text-xs font-bold mt-1 ${sobreEvacuacion ? 'text-red-400' : sobreAlerta ? 'text-amber-400' : 'text-emerald-400'}`}>
        Estado según el portal: {L.estado_portal}
      </p>
      <p className="text-xs text-slate-400 mt-1">{L.variacion}</p>

      <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mt-4 mb-2">Zonas y caminos (según el portal)</h3>
      <ul className="space-y-1.5">
        {ZONAS_PORTAL_VILELAS.map((z) => (
          <li key={z.nombre} className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${colorEstado(z.estado)}`}>
            <span className="text-slate-100">{z.nombre}</span>
            <span className="font-bold whitespace-nowrap">{z.estado}</span>
          </li>
        ))}
      </ul>

      <p className="text-[11px] text-slate-500 mt-3">
        Actualizado por el portal: {fechaCorta(L.actualizado)} · Copiado aquí: {fechaCorta(L.copiado)}
      </p>
      {desactualizada && (
        <p className="text-[11px] text-amber-300 mt-1">
          Dato de hace {Math.floor(horas)} h: puede estar desactualizado. Revisar el portal.
        </p>
      )}
      <p className="text-[11px] text-slate-500 mt-1">
        Fuente: {L.fuente} ·{' '}
        <a href={L.url} target="_blank" rel="noopener noreferrer" className="underline text-sky-400">
          ver portal
        </a>
      </p>
    </section>
  );
};

export default LecturaPortalVilelas;
