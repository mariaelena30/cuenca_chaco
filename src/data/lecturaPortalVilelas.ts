// Lectura copiada a mano del portal Hidroalerta Vilelas
// (Municipalidad de Puerto Vilelas · Consejo de Emergencia).
// NO es una conexión en vivo: hay que actualizar estos valores a mano.
export const LECTURA_PORTAL_VILELAS = {
  estacion: 'Río Paraná en Puerto Barranqueras',
  altura_m: 7.61,
  // Cambio que informa el portal respecto de la lectura anterior.
  cambio_m: 0.01,
  // Hora de actualización que muestra el portal (GMT-3).
  actualizado: '2026-12-19T14:00:00-03:00',
  umbral_alerta_m: 6.0,
  umbral_evacuacion_m: 6.5,
  estado_portal: 'EVACUACIÓN',
  variacion: 'Crece 1 cm desde la lectura anterior (2 h)',
  // Momento en que se copió el dato (GMT-3).
  copiado: '2026-12-19T14:23:00-03:00',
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
  { nombre: 'Tres Bocas · Camino costero', estado: 'CORTADO' },
];

// Río Paraguay en Puerto Bermejo: lectura del 15/12/2026 según la página
// agrofy (que cita INA / Prefectura). No es el portal de Vilelas.
export const LECTURA_PARAGUAY = {
  altura_m: 6.45,
  fecha: '2026-12-15',
  umbral_alerta_m: 6.5,
  umbral_evacuacion_m: 7.0,
  fuente: 'agrofy (cita INA / Prefectura), lectura del 15/12/2026',
  url: 'https://news.agrofy.com.ar/altura-de-los-rios/bermejo',
};

// Devuelve las cuencas con el río Paraná tomado del portal de Vilelas.
export function aplicarLecturaPortal<T extends Record<string, { nivel_actual_m: number | null; umbral_alerta: number | null; umbral_evacuacion: number | null }>>(cuencas: T): T {
  const out: Record<string, { nivel_actual_m: number | null; umbral_alerta: number | null; umbral_evacuacion: number | null }> = { ...cuencas };
  if (cuencas['parana']) {
    out['parana'] = {
      ...cuencas['parana'],
      nivel_actual_m: LECTURA_PORTAL_VILELAS.altura_m,
      umbral_alerta: LECTURA_PORTAL_VILELAS.umbral_alerta_m,
      umbral_evacuacion: LECTURA_PORTAL_VILELAS.umbral_evacuacion_m,
    };
  }
  if (cuencas['paraguay']) {
    out['paraguay'] = {
      ...cuencas['paraguay'],
      nivel_actual_m: LECTURA_PARAGUAY.altura_m,
      umbral_alerta: LECTURA_PARAGUAY.umbral_alerta_m,
      umbral_evacuacion: LECTURA_PARAGUAY.umbral_evacuacion_m,
    };
  }
  return out as T;
}

// Estación de Barranqueras con la lectura del portal (solo el valor actual y los umbrales).
export function aplicarLecturaPortalEstaciones<T extends { id: string; historico?: { fecha: string; altura_m: number }[] }>(estaciones: T[]): T[] {
  return estaciones.map((e) => {
    if (e.id === 'est_barranqueras') {
      const actualizado = LECTURA_PORTAL_VILELAS.actualizado;
      const previas = (e.historico ?? []).filter((h) => new Date(h.fecha).getTime() < new Date(actualizado).getTime());
      return {
        ...e,
        altura_actual_m: LECTURA_PORTAL_VILELAS.altura_m,
        altura_anterior_m: LECTURA_PORTAL_VILELAS.altura_m - LECTURA_PORTAL_VILELAS.cambio_m,
        tendencia_texto: `creciendo (+${LECTURA_PORTAL_VILELAS.cambio_m.toFixed(2)} m, según portal de Vilelas)`,
        nivel_alerta_m: LECTURA_PORTAL_VILELAS.umbral_alerta_m,
        nivel_evacuacion_m: LECTURA_PORTAL_VILELAS.umbral_evacuacion_m,
        timestamp_consulta: LECTURA_PORTAL_VILELAS.copiado,
        historico: [...previas, { fecha: actualizado, altura_m: LECTURA_PORTAL_VILELAS.altura_m }],
      };
    }
    if (e.id === 'est_puerto_bermejo')
      return {
        ...e,
        altura_actual_m: LECTURA_PARAGUAY.altura_m,
        nivel_alerta_m: LECTURA_PARAGUAY.umbral_alerta_m,
        nivel_evacuacion_m: LECTURA_PARAGUAY.umbral_evacuacion_m,
      };
    return e;
  });
}

// Localidades que dependen de la estación de Barranqueras: usan la misma lectura.
export function aplicarLecturaPortalLocalidades<T extends { estacion_hidrometrica_asociada?: string; nivel_metros: number | null; umbral_alerta: number | null; umbral_evacuacion: number | null; estado: string; fuente: string }>(localidades: Record<string, T>): Record<string, T> {
  const out: Record<string, T> = {};
  for (const [k, loc] of Object.entries(localidades)) {
    if (loc.estacion_hidrometrica_asociada === 'Barranqueras') {
      const altura = LECTURA_PORTAL_VILELAS.altura_m;
      out[k] = {
        ...loc,
        nivel_metros: altura,
        umbral_alerta: LECTURA_PORTAL_VILELAS.umbral_alerta_m,
        umbral_evacuacion: LECTURA_PORTAL_VILELAS.umbral_evacuacion_m,
        estado: altura >= LECTURA_PORTAL_VILELAS.umbral_evacuacion_m ? 'EVACUACION' : altura >= LECTURA_PORTAL_VILELAS.umbral_alerta_m ? 'ALERTA' : loc.estado,
        fuente: 'Hidroalerta Vilelas (portal), carga manual',
      };
    } else {
      out[k] = loc;
    }
  }
  return out;
}

// Pronóstico que el portal de Vilelas cita de un aviso del INA (publicado el 14/12/2026).
// Es un pronóstico de terceros, no una medición ni un dato propio del sitio.
export const AVISO_INA_CITADO = {
  emitido: '2026-12-14T18:06:00-03:00',
  texto:
    'Según Informe del INA (Instituto Nacional del Agua), el Río Paraná podrá alcanzar los 6,46 m en Barranqueras el 15/12/26 y 7,37 m para el 22 de diciembre.',
  fuente: 'Hidroalerta Vilelas, sección "Avisos oficiales" (cita al INA)',
  url: 'https://hidrometro.concejovilelas.com/',
  pronostico: [
    { fecha: '2026-12-15', altura_m: 6.46 },
    { fecha: '2026-12-22', altura_m: 7.37 },
  ],
};

// Parte oficial del Comité de Emergencia (Gobierno del Chaco). La publicación no indica fecha.
export const PARTE_COMITE_EMERGENCIA = {
  fuente: 'Comité de Emergencia, Gobierno del Chaco (publicación sin fecha visible)',
  rios: [
    { nombre: 'Río Paraná', altura_m: 7.59, tendencia: 'Estacionario' },
    { nombre: 'Río Paraguay', altura_m: 8.51, tendencia: 'Estacionario' },
  ],
  localidades: [
    'Antequeras', 'Isla Santa Rosa', 'Las Tres Bocas', 'Cinco Bocas', 'Isla Soto', 'Isla del Cerrito',
    'Colonia Tacuarí', 'El Paranacito', 'Puerto Vilelas', 'Barranqueras', 'Puerto Bermejo',
    'Puerto Bermejo Viejo', 'Colonia Benítez', 'Puerto Eva Perón', 'General Vedia', 'La Leonesa',
    'Tres Horquetas', 'Lapacho', 'Las Palmas', 'Colonia Cancha Larga', 'El Palmar', 'Yatay', 'La Isla',
    'Luni', 'Avellaneda', 'Limita', 'Florodora', 'Basail (área rural)',
  ],
};
