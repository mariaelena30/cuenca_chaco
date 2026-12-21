// Teléfonos de emergencia por localidad.
// REGLA: el portal solo muestra los contactos con confirmado: true.
// Para sumar otra localidad, copiá un bloque, cambiá los datos y dejá
// confirmado en false hasta haber llamado una vez para comprobar el número.

export interface ContactoMunicipal {
  id: string;
  localidad: string; // clave de la localidad, igual que en el backend
  nombre: string;
  telefono: string;
  descripcion: string;
  confirmado: boolean;
  fuente: string;
  fecha: string; // cuándo se recibió o se verificó el dato
}

export const LOCALIDADES_AYUDA: { clave: string; nombre: string }[] = [
  { clave: 'barranqueras', nombre: 'Barranqueras' },
  { clave: 'resistencia', nombre: 'Resistencia' },
  { clave: 'puerto_vilelas', nombre: 'Puerto Vilelas' },
  { clave: 'isla_del_cerrito', nombre: 'Isla del Cerrito' },
  { clave: 'el_sauzalito', nombre: 'El Sauzalito' },
  { clave: 'puerto_bermejo', nombre: 'Puerto Bermejo' },
  { clave: 'pampa_del_indio', nombre: 'Pampa del Indio' },
  { clave: 'villa_rio_bermejito', nombre: 'Villa Río Bermejito' },
  { clave: 'fuerte_esperanza', nombre: 'Fuerte Esperanza' },
  { clave: 'la_leonesa', nombre: 'La Leonesa' },
];

export const CONTACTOS_MUNICIPALES: ContactoMunicipal[] = [
  {
    id: 'barranqueras_asistencia_1',
    localidad: 'barranqueras',
    nombre: 'Municipalidad de Barranqueras (asistencia)',
    telefono: '3625730602',
    descripcion: 'Número para requerir asistencia ante la crecida.',
    confirmado: true,
    fuente: 'Municipalidad de Barranqueras (publicación del 21/12/2026, verificado por la usuaria)',
    fecha: '2026-12-21',
  },
  {
    id: 'barranqueras_asistencia_2',
    localidad: 'barranqueras',
    nombre: 'Municipalidad de Barranqueras (asistencia)',
    telefono: '3625730601',
    descripcion: 'Número para requerir asistencia ante la crecida.',
    confirmado: true,
    fuente: 'Municipalidad de Barranqueras (publicación del 21/12/2026, verificado por la usuaria)',
    fecha: '2026-12-21',
  },
  {
    id: 'barranqueras_traslado_bienes',
    localidad: 'barranqueras',
    nombre: 'Municipalidad de Barranqueras (traslado de bienes muebles)',
    telefono: '3624022468',
    descripcion: 'Para requerir el traslado de bienes muebles ante situaciones de riesgo por la crecida.',
    confirmado: true,
    fuente: 'Municipalidad de Barranqueras (publicación del 21/12/2026, verificado por la usuaria)',
    fecha: '2026-12-21',
  },
  {
    id: 'vilelas_sala_situacion',
    localidad: 'puerto_vilelas',
    nombre: 'Sala de Situación (Puerto Vilelas)',
    telefono: '3625322091',
    descripcion: 'Sala de Situación de Puerto Vilelas.',
    confirmado: true,
    fuente: 'Hidroalerta Vilelas, portal oficial de la Municipalidad de Puerto Vilelas (21/12/2026)',
    fecha: '2026-12-21',
  },
  {
    id: 'vilelas_guardia_urbana',
    localidad: 'puerto_vilelas',
    nombre: 'Guardia Urbana (Puerto Vilelas)',
    telefono: '3624163740',
    descripcion: 'Guardia Urbana de Puerto Vilelas.',
    confirmado: true,
    fuente: 'Hidroalerta Vilelas, portal oficial de la Municipalidad de Puerto Vilelas (21/12/2026)',
    fecha: '2026-12-21',
  },
  {
    id: 'vilelas_bomberos',
    localidad: 'puerto_vilelas',
    nombre: 'Bomberos Vilelas',
    telefono: '3794861563',
    descripcion: 'Bomberos de Puerto Vilelas.',
    confirmado: true,
    fuente: 'Hidroalerta Vilelas, portal oficial de la Municipalidad de Puerto Vilelas (21/12/2026)',
    fecha: '2026-12-21',
  },
];
