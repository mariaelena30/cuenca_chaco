import React, { useMemo, useState } from 'react';

// Herramienta de tendencia lineal. NO es un pronóstico: solo extiende la
// tendencia de lecturas oficiales que carga la persona. Los umbrales y las
// lecturas deben copiarse de una fuente oficial (INA / Prefectura / APA).

interface Lectura {
  hora: string; // ISO local, ej. 2026-12-15T08:00
  altura: string; // metros, texto para permitir cargar mientras se escribe
}

const MIN_LECTURAS = 3;

const horasEntre = (a: Date, b: Date): number => (b.getTime() - a.getTime()) / 3_600_000;

const regresion = (xs: number[], ys: number[]) => {
  const n = xs.length;
  const mx = xs.reduce((s, v) => s + v, 0) / n;
  const my = ys.reduce((s, v) => s + v, 0) / n;
  let num = 0;
  let den = 0;
  for (let i = 0; i < n; i++) {
    num += (xs[i] - mx) * (ys[i] - my);
    den += (xs[i] - mx) ** 2;
  }
  const pendiente = den === 0 ? 0 : num / den; // m por hora
  return { pendiente, intercepto: my - pendiente * mx, ultimoX: xs[n - 1] };
};

const formatoHoras = (h: number): string => {
  if (h < 1) return `${Math.round(h * 60)} min`;
  if (h < 48) return `${h.toFixed(1)} h`;
  return `${(h / 24).toFixed(1)} días`;
};

export const ProyeccionCrecida: React.FC = () => {
  const [lecturas, setLecturas] = useState<Lectura[]>([
    { hora: '', altura: '' },
    { hora: '', altura: '' },
    { hora: '', altura: '' },
  ]);
  const [umbralAlerta, setUmbralAlerta] = useState('');
  const [umbralEvac, setUmbralEvac] = useState('');
  const [fuente, setFuente] = useState('');

  const actualizar = (i: number, campo: keyof Lectura, valor: string) =>
    setLecturas((prev) => prev.map((l, idx) => (idx === i ? { ...l, [campo]: valor } : l)));

  const resultado = useMemo(() => {
    const validas = lecturas
      .map((l) => ({ fecha: new Date(l.hora), altura: Number(l.altura) }))
      .filter((l) => !isNaN(l.fecha.getTime()) && Number.isFinite(l.altura))
      .sort((a, b) => a.fecha.getTime() - b.fecha.getTime());
    if (validas.length < MIN_LECTURAS) return { error: `Cargá al menos ${MIN_LECTURAS} lecturas con fecha y altura.` as const };

    const base = validas[0].fecha;
    const xs = validas.map((l) => horasEntre(base, l.fecha));
    const ys = validas.map((l) => l.altura);
    const { pendiente, ultimoX, intercepto } = regresion(xs, ys);
    const alturaActual = intercepto + pendiente * ultimoX;

    const cruce = (umbral: number) => {
      if (pendiente <= 0) return 'sin tendencia de ascenso';
      if (alturaActual >= umbral) return 'ya superado en la última lectura';
      return `en ${formatoHoras((umbral - alturaActual) / pendiente)}`;
    };

    const alerta = Number(umbralAlerta);
    const evac = Number(umbralEvac);
    return {
      pendiente,
      alturaActual,
      cruceAlerta: Number.isFinite(alerta) && umbralAlerta !== '' ? cruce(alerta) : null,
      cruceEvac: Number.isFinite(evac) && umbralEvac !== '' ? cruce(evac) : null,
    };
  }, [lecturas, umbralAlerta, umbralEvac]);

  const inputClase =
    'w-full px-2 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 text-xs focus:outline-none focus:border-sky-500';

  return (
    <section className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/60" style={{ boxSizing: 'border-box', maxWidth: '100%' }}>
      <h2 className="text-base font-bold text-white mb-1">Tendencia de altura del río (cálculo lineal)</h2>
      <p className="text-xs text-amber-300 mb-3">
        No es un pronóstico. Extiende en línea recta las lecturas que cargues. Usá solo datos de una fuente oficial
        (INA, Prefectura, APA) y tomá las decisiones con las autoridades competentes.
      </p>

      <div className="space-y-2">
        {lecturas.map((l, i) => (
          <div key={i} className="grid grid-cols-2 gap-2">
            <input
              type="datetime-local"
              aria-label={`Fecha y hora de la lectura ${i + 1}`}
              value={l.hora}
              onChange={(e) => actualizar(i, 'hora', e.target.value)}
              className={inputClase}
            />
            <input
              type="number"
              step="0.01"
              placeholder="Altura (m)"
              aria-label={`Altura de la lectura ${i + 1}`}
              value={l.altura}
              onChange={(e) => actualizar(i, 'altura', e.target.value)}
              className={inputClase}
            />
          </div>
        ))}
        <button
          type="button"
          onClick={() => setLecturas((prev) => [...prev, { hora: '', altura: '' }])}
          className="text-xs text-sky-400 underline"
        >
          + Agregar lectura
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-3">
        <label className="text-xs text-slate-300">
          Umbral de alerta (m)
          <input type="number" step="0.01" value={umbralAlerta} onChange={(e) => setUmbralAlerta(e.target.value)} className={inputClase} />
        </label>
        <label className="text-xs text-slate-300">
          Umbral de evacuación (m)
          <input type="number" step="0.01" value={umbralEvac} onChange={(e) => setUmbralEvac(e.target.value)} className={inputClase} />
        </label>
      </div>
      <label className="block text-xs text-slate-300 mt-2">
        Fuente de los datos y umbrales
        <input type="text" value={fuente} onChange={(e) => setFuente(e.target.value)} placeholder="Ej.: INA, reporte diario del 15/12/2026" className={inputClase} />
      </label>

      <div className="mt-3 text-xs text-slate-200 space-y-1">
        {'error' in resultado ? (
          <p className="text-slate-400">{resultado.error}</p>
        ) : (
          <>
            <p>Tendencia: {resultado.pendiente >= 0 ? '+' : ''}{(resultado.pendiente * 24).toFixed(2)} m/día</p>
            <p>Altura estimada en la última lectura: {resultado.alturaActual.toFixed(2)} m</p>
            {resultado.cruceAlerta && <p>Umbral de alerta: {resultado.cruceAlerta}</p>}
            {resultado.cruceEvac && <p>Umbral de evacuación: {resultado.cruceEvac}</p>}
          </>
        )}
        {fuente && <p className="text-slate-500">Fuente: {fuente}</p>}
      </div>
    </section>
  );
};

export default ProyeccionCrecida;
