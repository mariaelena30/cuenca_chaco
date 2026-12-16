import React from 'react';
import { LECTURA_PORTAL_VILELAS as L } from '../data/lecturaPortalVilelas';

const horasDesde = (iso: string): number => (Date.now() - new Date(iso).getTime()) / 3_600_000;

const fechaCorta = (iso: string): string =>
  new Date(iso).toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Argentina/Buenos_Aires' });

export const LecturaPortalVilelas: React.FC = () => {
  const horas = horasDesde(L.actualizado);
  const sobreEvacuacion = L.altura_m >= L.umbral_evacuacion_m;
  const sobreAlerta = L.altura_m >= L.umbral_alerta_m;
  const desactualizada = horas > 2;

  return (
    <section className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/60" style={{ boxSizing: 'border-box', maxWidth: '100%' }}>
      <h2 className="text-base font-bold text-white mb-1">Lectura del portal de Puerto Vilelas</h2>
      <p className="text-xs text-slate-400 mb-3">
        Fuente principal: Hidroalerta Vilelas (se actualiza cada 2 horas). Carga manual, no es en vivo.
        Respaldo: INA, que a veces no responde los fines de semana y puede estar desactualizado.
      </p>

      <p className="text-sm text-slate-200">
        <span className="font-semibold">{L.estacion}:</span>{' '}
        <span className="text-2xl font-black text-white">{L.altura_m.toFixed(2).replace('.', ',')} m</span>
      </p>
      <p className="text-xs text-slate-300 mt-1">
        Alerta desde {L.umbral_alerta_m.toFixed(2).replace('.', ',')} m · Evacuación desde {L.umbral_evacuacion_m.toFixed(2).replace('.', ',')} m
      </p>
      <p className={`text-xs font-bold mt-2 ${sobreEvacuacion ? 'text-red-400' : sobreAlerta ? 'text-amber-400' : 'text-emerald-400'}`}>
        Estado según el portal: {L.estado_portal}
        {sobreEvacuacion ? ' (altura por encima del umbral de evacuación)' : sobreAlerta ? ' (altura por encima del umbral de alerta)' : ''}
      </p>
      <p className="text-xs text-slate-400 mt-1">{L.variacion}</p>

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
