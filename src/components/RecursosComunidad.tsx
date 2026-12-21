import React from 'react';
import { GuiaAccionInundacion, NumerosUtilesEmergencia } from './GuiaAccionInundacion';
import { PrimerosAuxiliosAnimales } from './PrimerosAuxiliosAnimales';
import { Localidad } from '../types';
import { CONTACTOS_MUNICIPALES } from '../data/contactosEmergencia';

interface RecursosComunidadProps {
  // Se conserva la prop para no tocar App.tsx, aunque esta pestaña ya no la usa.
  localidades?: Record<string, Localidad>;
}

/**
 * Pestana "Recursos": todo lo que no es monitoreo en vivo pero es util
 * para la comunidad (guia de que hacer/no hacer ante una inundacion,
 * telefonos y primeros auxilios ante animales venenosos). Se separo de
 * "Monitoreo & Cuencas" porque hacia esa pantalla principal demasiado
 * larga para una emergencia real.
 *
 * Se quito la seccion de pueblos originarios (04/11/2026).
 */
const soloDigitos = (texto: string): string => texto.replace(/\D/g, '');

const Seccion: React.FC<{ titulo: string; children: React.ReactNode }> = ({ titulo, children }) => (
  <section className="space-y-3">
    <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">{titulo}</h2>
    {children}
  </section>
);

export const RecursosComunidad: React.FC<RecursosComunidadProps> = () => {
  const municipales = CONTACTOS_MUNICIPALES.filter((c) => c.localidad === 'barranqueras' && c.confirmado);

  return (
    <div className="space-y-6 pb-10">
      <Seccion titulo="Teléfonos de la Municipalidad de Barranqueras">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {municipales.map((c) => (
            <a
              key={c.id}
              href={`tel:${soloDigitos(c.telefono)}`}
              className="flex items-center justify-between gap-3 bg-slate-950/70 border border-slate-800 hover:border-slate-600 rounded-xl p-3 transition-colors"
            >
              <div>
                <div className="text-sm font-bold text-white">{c.nombre}</div>
                <div className="text-[11px] text-slate-400">{c.descripcion}</div>
              </div>
              <span className="text-sm font-mono font-bold text-emerald-300 whitespace-nowrap">{c.telefono}</span>
            </a>
          ))}
        </div>
      </Seccion>
      <Seccion titulo="Qué hacer ante una inundación"><GuiaAccionInundacion /></Seccion>
      <Seccion titulo="Números útiles"><NumerosUtilesEmergencia /></Seccion>
      <Seccion titulo="Primeros auxilios ante animales"><PrimerosAuxiliosAnimales /></Seccion>
    </div>
  );
};
