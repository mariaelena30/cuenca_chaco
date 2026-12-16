import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';

// Centro aproximado de Barranqueras, Puerto Vilelas y Resistencia
const CENTRO: [number, number] = [-27.475, -58.96];

// Capas cargadas desde /public/mapas/
// areas_afectadas.geojson: áreas inundadas por la crecida (pendiente, sale del procesamiento SAR)
const CAPAS = [
  { url: '/mapas/chaco.geojson', nombre: 'Provincia del Chaco', estilo: { color: '#334155', weight: 1, fillOpacity: 0.03 } },
  { url: '/mapas/zona_20km_limite_chaco.geojson', nombre: 'Zona a 20 km del límite', estilo: { color: '#f59e0b', weight: 1, dashArray: '4 4', fillColor: '#fde68a', fillOpacity: 0.25 } },
  { url: '/mapas/cuarteles_chaco_20km.geojson', nombre: 'Cuarteles de bomberos', estilo: {} },
  { url: '/mapas/areas_afectadas.geojson', nombre: 'Áreas afectadas por la crecida', estilo: { color: '#1d4ed8', weight: 1, fillColor: '#2563eb', fillOpacity: 0.55 } },
];

export const MapaAreasAfectadas: React.FC = () => {
  const contenedorRef = useRef<HTMLDivElement>(null);
  const mapaRef = useRef<L.Map | null>(null);
  const [areasDisponibles, setAreasDisponibles] = useState(false);

  useEffect(() => {
    if (!contenedorRef.current || mapaRef.current) return;
    const mapa = L.map(contenedorRef.current, { center: CENTRO, zoom: 10 });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
    }).addTo(mapa);
    mapaRef.current = mapa;

    // Recalcula el tamaño del mapa cuando cambia el ancho de la pantalla
    const observador = new ResizeObserver(() => mapa.invalidateSize());
    observador.observe(contenedorRef.current);

    CAPAS.forEach((capa) => {
      fetch(capa.url)
        .then((r) => {
          if (!r.ok) throw new Error('no disponible');
          return r.json();
        })
        .then((geojson) => {
          const capaLeaflet = L.geoJSON(geojson, {
            style: capa.estilo,
            pointToLayer: (_feature, latlng) =>
              L.circleMarker(latlng, { radius: 6, color: '#ffffff', weight: 1, fillColor: '#b91c1c', fillOpacity: 1 }),
            onEachFeature: (feature, layer) => {
              const nombre = feature.properties?.nombre;
              if (nombre) layer.bindTooltip(String(nombre));
            },
          });
          capaLeaflet.addTo(mapa);
          if (capa.url.includes('cuarteles')) capaLeaflet.bringToFront();
          if (capa.url.includes('areas_afectadas')) setAreasDisponibles(true);
        })
        .catch(() => {
          /* capa aún no generada: se omite sin romper el mapa */
        });
    });

    return () => {
      observador.disconnect();
      mapa.remove();
      mapaRef.current = null;
    };
  }, []);

  return (
    <section style={{ padding: '16px', boxSizing: 'border-box', width: '100%', maxWidth: '100%', overflowX: 'hidden' }}>
      <h2 style={{ fontSize: 'clamp(1.05rem, 4vw, 1.25rem)', fontWeight: 700, marginBottom: '6px', lineHeight: 1.3 }}>
        Mapas de áreas afectadas: Barranqueras, Puerto Vilelas y Resistencia
      </h2>
      <p style={{ fontSize: 'clamp(0.8rem, 3.5vw, 0.9rem)', marginBottom: '10px', lineHeight: 1.4 }}>
        {areasDisponibles
          ? 'PRELIMINAR, SIN VALIDAR: agua nueva estimada con Sentinel-1 (19/09/2026 y 25/10/2026). No usar para decisiones operativas hasta su validación.'
          : 'Áreas afectadas: pendiente de procesamiento con imágenes Sentinel-1. Se mostrarán acá cuando estén cargadas.'}
      </p>
      <div
        ref={contenedorRef}
        style={{ height: 'clamp(320px, 60vh, 560px)', width: '100%', maxWidth: '100%', borderRadius: '12px', overflow: 'hidden', boxSizing: 'border-box' }}
      />
    </section>
  );
};

export default MapaAreasAfectadas;
