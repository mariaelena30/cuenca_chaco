import React from 'react';

const FUENTES_EXTERNAS = [
  {
    nombre: 'Google Flood Hub (pronóstico de ríos, incluye Argentina)',
    url: 'https://sites.research.google/floodforecasting',
    detalle: 'Pronóstico de niveles de ríos hasta 7 días.',
  },
  {
    nombre: 'GloFAS (Copernicus, pronóstico de caudal)',
    url: 'https://ewds.climate.copernicus.eu/datasets/cems-glofas-forecast',
    detalle: 'Pronóstico de caudal de hasta 30 días.',
  },
  {
    nombre: 'Copernicus GFM (mapas de inundación con Sentinel-1)',
    url: 'https://www.dlr.de/en/eoc/latest/news/2021/globaler-sentinel-1-hochwasserservice-fur-copernicus-gestartet',
    detalle: 'Mapas satelitales de agua, casi en tiempo real.',
  },
  {
    nombre: 'SNIH (Sistema Nacional de Información Hídrica)',
    url: 'https://snih.hidricosargentina.gob.ar/Filtros.aspx',
    detalle: 'Red hidrológica nacional. Requiere filtros para ver datos.',
  },
  {
    nombre: 'Servicio Meteorológico Nacional (alertas)',
    url: 'https://www.smn.gob.ar',
    detalle: 'Alertas amarillas, naranjas y rojas por tormentas y lluvias.',
  },
];

export const FuentesYMetodo: React.FC = () => (
  <div className="space-y-4">
    <div className="rounded-lg border border-slate-700 bg-slate-900/60 p-4 space-y-2">
      <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Cómo se arma esta información</h3>
      <ul className="text-[12px] text-slate-300 space-y-1 list-disc pl-4">
        <li><span className="font-semibold text-emerald-300">Oficial:</span> Hidroalerta Vilelas (Municipalidad de Puerto Vilelas) y publicaciones del Comité de Emergencia (Gobierno del Chaco).</li>
        <li><span className="font-semibold text-amber-300">Carga manual:</span> las lecturas se copian del portal y del Comité, con fecha y hora de cada dato.</li>
        <li><span className="font-semibold text-red-300">Preliminar:</span> el mapa de áreas afectadas se calcula con Sentinel-1 y no está validado.</li>
        <li><span className="font-semibold text-slate-400">No publicado:</span> cualquier dato sin fuente o sin fecha se oculta.</li>
      </ul>
    </div>

    <div className="rounded-lg border border-slate-700 bg-slate-900/60 p-4 space-y-2">
      <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Pronóstico y fuentes externas</h3>
      <ul className="space-y-2">
        {FUENTES_EXTERNAS.map((f) => (
          <li key={f.url}>
            <a
              href={f.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-md border border-slate-800 bg-slate-950/60 hover:border-slate-600 px-3 py-2 transition-colors"
            >
              <div className="text-xs font-semibold text-sky-300">{f.nombre} ↗</div>
              <div className="text-[11px] text-slate-400">{f.detalle}</div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default FuentesYMetodo;
