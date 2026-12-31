// Lectura copiada a mano del portal Hidroalerta Vilelas
// (Municipalidad de Puerto Vilelas · Consejo de Emergencia).
// NO es una conexión en vivo: hay que actualizar estos valores a mano.
export const LECTURA_PORTAL_VILELAS = {
  estacion: 'Río Paraná en Puerto Barranqueras',
  altura_m: 8.07,
  // Cambio que informa el portal respecto de la lectura anterior.
  cambio_m: -0.03,
  // Hora de actualización que muestra el portal (GMT-3).
  actualizado: '2026-12-31T12:00:00-03:00',
  umbral_alerta_m: 6.0,
  umbral_evacuacion_m: 6.5,
  estado_portal: 'EVACUACIÓN',
  variacion: 'Bajó 3 cm desde la lectura anterior (4 h)',
  // Momento en que se copió el dato (GMT-3).
  copiado: '2026-12-31T13:29:00-03:00',
  fuente: 'Hidroalerta Vilelas · Municipalidad de Puerto Vilelas',
  url: 'https://hidrometro.concejovilelas.com/',
};

// Estado de caminos y barrios que muestra el portal (copiado a mano).
export type EstadoZonaPortal = 'CORTADO' | 'ALERTA' | 'EVACUACIÓN';
export const ZONAS_PORTAL_VILELAS: { nombre: string; estado: EstadoZonaPortal }[] = [
  { nombre: 'Isla Soto · Camino', estado: 'CORTADO' },
  { nombre: 'Cinco Bocas · Camino por Carbonilla', estado: 'CORTADO' },
  { nombre: 'Cinco Bocas · Camino costero', estado: 'CORTADO' },
  { nombre: 'Tacuarí · Camino', estado: 'CORTADO' },
  { nombre: 'Paranacito · Camino', estado: 'CORTADO' },
  { nombre: 'Barrio Plomo Norte · Ingreso por el Riacho Arazá', estado: 'EVACUACIÓN' },
  { nombre: 'Tres Bocas · Camino costero', estado: 'CORTADO' },
];

// Río Paraguay: lectura del Comité de Emergencia (publicación del 21/12/2026, 12:30, crece).
// Los umbrales 6,50 / 7,00 vienen de agrofy (que cita INA / Prefectura); el Comité no los publica.
// No es el portal de Vilelas.
export const LECTURA_PARAGUAY = {
  altura_m: 9.05,
  fecha: '2026-12-29',
  umbral_alerta_m: 6.5,
  umbral_evacuacion_m: 7.0,
  fuente: 'Comité de Emergencia, Gobierno del Chaco (29/12/2026 11:00, crece). Umbrales: agrofy (cita INA / Prefectura)',
  url: 'https://www.instagram.com/comitedeemergencia.chaco/',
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
        tendencia_texto: LECTURA_PORTAL_VILELAS.cambio_m > 0
          ? `creciendo (+${LECTURA_PORTAL_VILELAS.cambio_m.toFixed(2)} m, según portal de Vilelas)`
          : 'estacionario (según portal de Vilelas)',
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


// Parte oficial del Comité de Emergencia (Gobierno del Chaco). La publicación no indica fecha.
export const PARTE_COMITE_EMERGENCIA = {
  fuente: 'Comité de Emergencia, Gobierno del Chaco (alerta y localidades, publicación del 29/12/2026, 11:00). Niveles: APA, parte provincial del 31/12/2026',
  alerta: 'ALERTA ROJA por crecida de ríos (29/12, 11:00). Se recomienda evacuar.',
  alertaNaranja: {
    alerta: 'ALERTA NARANJA por crecida de ríos (28/12, 08:30)',
    localidades: ['Resistencia', 'Margarita Belén'],
  },
  rios: [
    { nombre: 'Río Paraná (Barranqueras, 31/12 06:00)', altura_m: 8.10, tendencia: 'Estacionado' },
    { nombre: 'Río Paraguay (Isla del Cerrito, 31/12 00:00)', altura_m: 9.11, tendencia: 'Crece' },
  ],
  localidades: [
    'Antequeras',
    'Isla Santa Rosa',
    'Las Tres Bocas',
    'Cinco Bocas',
    'Isla Soto',
    'Isla del Cerrito',
    'Colonia Tacuarí',
    'El Paranacito',
    'Puerto Vilelas',
    'Barranqueras',
    'Colonia Benítez',
    'Puerto Bermejo',
    'Puerto Bermejo Viejo',
    'Puerto Eva Perón',
    'General Vedia',
    'La Leonesa',
    'Tres Horquetas',
    'Lapacho',
    'Las Palmas',
    'Colonia Cancha Larga',
    'El Palmar',
    'Yatay',
    'La Isla',
    'Luni',
    'Avellaneda',
    'Limita',
    'Florodora',
    'Basail (área rural)',
  ],
};

// Caudal del Paraná según la Entidad Binacional Yacyretá (informado el 27/12/2026).
export const CAUDAL_EBY_27_12 = {
  texto: 'El caudal medio afluente del río Paraná superó en 113% el promedio histórico de diciembre (en lo que va del mes). La EBY anticipa un descenso gradual si no hay nuevas lluvias.',
  fuente: 'Entidad Binacional Yacyretá, informado el 27/12/2026 (vía El Día)',
};

// Río Paraguay en Isla del Cerrito según la APA (medianoche del 31/12/2026). Sin umbrales: no verificados para esta estación.
export const PARAGUAY_ISLA_DEL_CERRITO_31_12 = {
  altura_m: 9.11,
  hora: '31/12/2026, 00:00',
  fuente: 'Administración Provincial del Agua (APA), vía La Voz del Chaco (31/12/2026)',
};

// Último parte oficial de la provincia (31/12/2026), vía La Voz del Chaco y DataChaco.
export const PARTE_CHACO_31_12 = {
  paraguay_las_palmas_m: 8.88,
  paraguay_las_palmas_hora: '03:00',
  evacuados_y_autoevacuados: 3889,
  nuevos_en_24h: 319,
  aislados: 540,
  alojados_en_centros: 674,
  centro_kagiva_puerto_vilelas: 294,
  fuente: 'Gobierno del Chaco, último parte oficial (vía La Voz del Chaco y DataChaco, 31/12/2026)',
};

// Caminos con circulación interrumpida según el Comité (publicación del 22/12/2026).
export const CAMINOS_COMITE_22_12 = {
  fuente: 'Comité de Emergencia, Gobierno del Chaco (alerta por desvíos y circulación, 22/12/2026)',
  tramos: [
    'Ruta Provincial N.º 63 desde RN N.º 16 a Isla del Cerrito',
    'Camino costero desde la Isla del Cerrito a Las Palmas',
    'RP N.º 1 antes del Puente Luzuriaga hasta El Tropezón',
    'RP N.º 62 camino a los parajes Tres y Cinco Bocas',
    'RP N.º 62 camino hacia isla El Soto y balneario El Paranacito',
    'RP N.º 39 antes de intersección con R.P. N.º 63, acceso a puente San Pedro',
    'Barrio Plomo Norte, ingreso por el riacho Arazá',
    'Zona de Camino Costero Colonia Tacuarí',
    'RP N.º 69, corte parcial luego de pasar Colonia Tacuarí',
    'RP N.º 47, segunda acceso a Pampa Almirón',
    'RP N.º 30, entre el acceso a Laguna Limpia y la Estancia Las Tablas',
    'RP N.º 3, Puerto Bermejo Nuevo y Puerto Bermejo Viejo',
  ],
};
