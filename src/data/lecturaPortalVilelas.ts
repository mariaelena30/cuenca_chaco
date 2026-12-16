// Lectura copiada a mano del portal Hidroalerta Vilelas
// (Municipalidad de Puerto Vilelas · Consejo de Emergencia).
// NO es una conexión en vivo: hay que actualizar estos valores a mano.
export const LECTURA_PORTAL_VILELAS = {
  estacion: 'Río Paraná en Puerto Barranqueras',
  altura_m: 6.75,
  // Hora de actualización que muestra el portal (GMT-3).
  actualizado: '2026-12-16T06:00:00-03:00',
  umbral_alerta_m: 6.0,
  umbral_evacuacion_m: 6.5,
  estado_portal: 'EVACUACIÓN',
  variacion: 'Estacionado desde la lectura anterior (2 h)',
  // Momento en que se copió el dato (GMT-3).
  copiado: '2026-12-16T07:40:00-03:00',
  fuente: 'Hidroalerta Vilelas · Municipalidad de Puerto Vilelas',
  url: 'https://hidrometro.concejovilelas.com/',
};

// Estado de caminos y barrios que muestra el portal (copiado a mano).
export type EstadoZonaPortal = 'CORTADO' | 'ALERTA' | 'EVACUACIÓN';
export const ZONAS_PORTAL_VILELAS: { nombre: string; estado: EstadoZonaPortal }[] = [
  { nombre: 'Isla Soto · Camino', estado: 'CORTADO' },
  { nombre: 'Cinco Bocas · Camino por Carbonilla', estado: 'CORTADO' },
  { nombre: 'Cinco Bocas · Camino costero', estado: 'CORTADO' },
  { nombre: 'Tacuarí · Camino', estado: 'ALERTA' },
  { nombre: 'Paranacito · Camino', estado: 'CORTADO' },
  { nombre: 'Barrio Plomo Norte · Ingreso por el Riacho Arazá', estado: 'EVACUACIÓN' },
  { nombre: 'Tres Bocas · Camino costero', estado: 'ALERTA' },
];

// Devuelve las cuencas con el río Paraná tomado del portal de Vilelas.
export function aplicarLecturaPortal<T extends Record<string, { nivel_actual_m: number | null; umbral_alerta: number | null; umbral_evacuacion: number | null }>>(cuencas: T): T {
  const parana = cuencas['parana'];
  if (!parana) return cuencas;
  return {
    ...cuencas,
    parana: {
      ...parana,
      nivel_actual_m: LECTURA_PORTAL_VILELAS.altura_m,
      umbral_alerta: LECTURA_PORTAL_VILELAS.umbral_alerta_m,
      umbral_evacuacion: LECTURA_PORTAL_VILELAS.umbral_evacuacion_m,
    },
  };
}

// Estación de Barranqueras con la lectura del portal (solo el valor actual y los umbrales).
export function aplicarLecturaPortalEstaciones<T extends { id: string; altura_actual_m: number; nivel_alerta_m: number; nivel_evacuacion_m: number }>(estaciones: T[]): T[] {
  return estaciones.map((e) =>
    e.id === 'est_barranqueras'
      ? {
          ...e,
          altura_actual_m: LECTURA_PORTAL_VILELAS.altura_m,
          nivel_alerta_m: LECTURA_PORTAL_VILELAS.umbral_alerta_m,
          nivel_evacuacion_m: LECTURA_PORTAL_VILELAS.umbral_evacuacion_m,
        }
      : e
  );
}
