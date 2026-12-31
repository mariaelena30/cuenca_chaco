import React, { useEffect, useState } from 'react';
import { LECTURA_PORTAL_VILELAS as L, ZONAS_PORTAL_VILELAS, PARTE_COMITE_EMERGENCIA as PARTE, CAMINOS_COMITE_22_12 as CAMINOS, CAUDAL_EBY_27_12 as CAUDAL_EBY, PARAGUAY_ISLA_DEL_CERRITO_31_12 as PARAG_IDC, PARTE_CHACO_31_12 as PARTE_CHACO } from '../data/lecturaPortalVilelas';

const horasDesde = (iso: string): number => (Date.now() - new Date(iso).getTime()) / 3_600_000;

const fechaCorta = (iso: string): string =>
  new Date(iso).toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Argentina/Buenos_Aires' });

const coma = (n: number): string => n.toFixed(2).replace('.', ',');

const estiloEstado = (estado: string): string =>
  estado === 'EVACUACIÓN'
    ? 'border-red-600 bg-red-950 text-red-200'
    : estado === 'CORTADO'
    ? 'border-red-500/70 bg-red-900/40 text-red-200'
    : 'border-amber-500/70 bg-amber-900/30 text-amber-200';

const CADA_HORAS = 2;

export const LecturaPortalVilelas: React.FC = () => {
  const [ahora, setAhora] = useState<number>(Date.now());
  const [avisado, setAvisado] = useState<boolean>(false);
  const horas = horasDesde(L.actualizado);
  const horasCopiado = (ahora - new Date(L.copiado).getTime()) / 3_600_000;
  const hayQueVerificar = horasCopiado >= CADA_HORAS;

  // Revisa cada 5 minutos si ya pasó el intervalo para verificar con el portal.
  useEffect(() => {
    const id = window.setInterval(() => setAhora(Date.now()), 5 * 60 * 1000);
    return () => window.clearInterval(id);
  }, []);

  // Notificación del navegador (si el usuario dio permiso), una vez por ciclo.
  useEffect(() => {
    if (!hayQueVerificar || avisado) return;
    setAvisado(true);
    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      new Notification('Verificar umbral en portal de Vilelas', {
        body: 'Pasaron 2 horas desde la última carga. Revisá altura y umbrales en hidrometro.concejovilelas.com',
      });
    }
  }, [hayQueVerificar, avisado]);

  const pedirPermiso = () => {
    if (typeof Notification !== 'undefined') void Notification.requestPermission().then(() => setAhora(Date.now()));
  };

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

      <div className="mt-4 rounded-lg border border-slate-600 bg-slate-800/60 p-3">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">Parte del Comité de Emergencia</h3>
        <p className="text-[11px] font-bold text-yellow-300 mb-1">{PARTE.alerta}</p>
        <ul className="text-xs text-slate-200 space-y-0.5">
          {PARTE.rios.map((r) => (
            <li key={r.nombre}>{r.nombre}: {coma(r.altura_m)} m ({r.tendencia.toLowerCase()})</li>
          ))}
        </ul>
        <p className="text-[11px] text-slate-400 mt-2">Localidades y parajes afectados:</p>
        <p className="text-[11px] text-slate-300 leading-relaxed">{PARTE.localidades.join(' · ')}</p>
        {PARTE.alertaNaranja && (
          <div className="mt-2 border-t border-slate-600 pt-2">
            <p className="text-[11px] font-bold text-orange-300 mb-1">{PARTE.alertaNaranja.alerta}</p>
            <p className="text-[11px] text-slate-300 leading-relaxed">{PARTE.alertaNaranja.localidades.join(' · ')}</p>
          </div>
        )}
        <div className="mt-2 border-t border-slate-600 pt-2">
          <p className="text-[11px] font-bold text-violet-300 mb-1">Río Paraguay en Isla del Cerrito</p>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            {coma(PARAG_IDC.altura_m)} m a las {PARAG_IDC.hora.split(', ')[1]} del {PARAG_IDC.hora.split(', ')[0]}.
          </p>
          <p className="text-[11px] text-slate-300 leading-relaxed mt-1">
            Las Palmas: {coma(PARTE_CHACO.paraguay_las_palmas_m)} m a las {PARTE_CHACO.paraguay_las_palmas_hora}.
          </p>
          <p className="text-[11px] text-slate-500 mt-1">Fuente: {PARAG_IDC.fuente}.</p>
        </div>
        <div className="mt-2 border-t border-slate-600 pt-2">
          <p className="text-[11px] font-bold text-amber-300 mb-1">Personas afectadas en Chaco (último parte oficial)</p>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            {PARTE_CHACO.evacuados_y_autoevacuados.toLocaleString('es-AR')} evacuados y autoevacuados
            (+{PARTE_CHACO.nuevos_en_24h} en las últimas 24 h). {PARTE_CHACO.aislados} personas aisladas.
            {' '}{PARTE_CHACO.alojados_en_centros} alojadas en centros de la provincia.
            {' '}En Puerto Vilelas (centro Kagiva): {PARTE_CHACO.centro_kagiva_puerto_vilelas} personas.
          </p>
          <p className="text-[11px] text-slate-500 mt-1">Fuente: {PARTE_CHACO.fuente}.</p>
        </div>
        <div className="mt-2 border-t border-slate-600 pt-2">
          <p className="text-[11px] font-bold text-sky-300 mb-1">Caudal del Paraná (Yacyretá)</p>
          <p className="text-[11px] text-slate-300 leading-relaxed">{CAUDAL_EBY.texto}</p>
          <p className="text-[11px] text-slate-500 mt-1">Fuente: {CAUDAL_EBY.fuente}.</p>
        </div>
        <p className="text-[11px] text-slate-500 mt-2">Fuente: {PARTE.fuente}.</p>
      </div>

      <div className="mt-3 rounded-lg border border-slate-600 bg-slate-800/60 p-3">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">Caminos con circulación interrumpida (Comité, 22/12)</h3>
        <ul className="text-[11px] text-slate-200 space-y-0.5 list-disc pl-4">
          {CAMINOS.tramos.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="text-[11px] text-slate-300 mt-2">
          Más reciente (La Voz del Chaco, 29/12): caminos intransitables en Puerto Vilelas, Colonia Benítez, Isla del
          Cerrito, Puerto Eva Perón, Basail, Villa Ángela y Campo Largo.
        </p>
        <p className="text-[11px] text-slate-500 mt-2">Fuente: {CAMINOS.fuente}.</p>
      </div>

      <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mt-4 mb-2">Zonas y caminos (según el portal)</h3>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
        {ZONAS_PORTAL_VILELAS.map((z) => (
          <li key={z.nombre} className={`flex items-center justify-between gap-2 rounded-md border px-2 py-1 ${estiloEstado(z.estado)}`}>
            <span className="text-[11px] leading-tight truncate" title={z.nombre}>{z.nombre}</span>
            <span className="text-[10px] font-bold uppercase whitespace-nowrap">{z.estado}</span>
          </li>
        ))}
      </ul>

      {hayQueVerificar && (
        <div className="mt-3 rounded-lg border border-red-500/70 bg-red-900/40 p-2 text-xs text-red-200">
          <span className="font-bold">Verificar el umbral y la altura en el portal de Vilelas.</span>{' '}
          Pasaron {Math.floor(horasCopiado)} h desde la última carga.{' '}
          <a href={L.url} target="_blank" rel="noopener noreferrer" className="underline">Abrir portal</a>
        </div>
      )}
      {typeof Notification !== 'undefined' && Notification.permission === 'default' && (
        <button type="button" onClick={pedirPermiso} className="mt-2 text-[11px] text-sky-400 underline">
          Activar aviso del navegador cada 2 h
        </button>
      )}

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
