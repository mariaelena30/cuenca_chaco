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
];
