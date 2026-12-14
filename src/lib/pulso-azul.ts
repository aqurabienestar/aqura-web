// Pulso Azul: tipos de pulso-azul.data.json y cálculos que usan el servidor (build) y el navegador.
// Los datos editables viven SOLO en public/pulso-azul/pulso-azul.data.json.

export interface Etapa {
  id: 'lanzamiento' | 'preventa' | 'regular';
  nombre: string;
  precio: number;
  desde?: string;
  hasta?: string;
  cupos?: number;
  texto: string;
}

export interface DatosPulsoAzul {
  evento: {
    nombre: string; lugar: string; inicio: string; fin: string; dias: number; noches: number;
    cuposTotales: number; minimoParaConfirmar: number; fechaMinimo: string; facilitan: string; edad: string;
  };
  etapas: Etapa[];
  precioExalumno2026: number;
  fechaLimitePagoTotal: string;
  hospedaje: { base: string; privadaPorPersona: number; confirmacionPrivada: string };
  pagos: {
    nacional: { titulo: string; titular: string; documento: string; banco: string; tipoCuenta: string; numeroCuenta: string };
    bold: { titulo: string; url: string; nota: string; comision: number; etiqueta: string };
  };
  whatsapp: { numero: string; mostrar: string; mensajeInfo: string; mensajeComprobante: string };
  formUrl: string;
  pixeles: string[];
  deposito: {
    porcentaje: number; porcentajeDesde16Marzo: number; saldoHasta: string; fechaSegundaCuota: string;
    valores: Record<ClaveDeposito, number>;
    valoresConBold: Record<ClaveDeposito, number>;
  };
  facilitan: { nombre: string; etiqueta: string; foto: string; bio: string }[];
}

export type ClaveDeposito = 'lanzamiento' | 'preventa' | 'preventaDesde16Marzo' | 'regular';

/** Respuesta del GET del script (sección 6.4 del brief). */
export interface EstadoEnVivo {
  ok: boolean;
  etapa: string;
  precio: number;
  hasta?: string;
  siguiente?: { etapa: string; precio: number } | null;
  cuposLanzamientoRestantes: number;
  cuposRestantes: number;
}

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** 2990000 → "$2.990.000" */
export function cop(n: number): string {
  return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/** "2027-03-21" → "21 de marzo" (con año si se pide). */
export function fecha(iso: string, conAnio = false): string {
  const [a, m, d] = iso.split('-').map(Number);
  return `${d} de ${MESES[m - 1]}${conAnio ? ` de ${a}` : ''}`;
}

/** Fecha de hoy en Colombia, "aaaa-mm-dd". */
export function hoyBogota(ahora = new Date()): string {
  return new Date(ahora.getTime() - 5 * 3600 * 1000).toISOString().slice(0, 10);
}

/** Etapa vigente según la fecha (respaldo cuando falla el GET). */
export function etapaPorFecha(d: DatosPulsoAzul, hoy: string): Etapa {
  return (
    d.etapas.find((e) => (!e.desde || hoy >= e.desde) && (!e.hasta || hoy <= e.hasta)) ??
    d.etapas[d.etapas.length - 1]
  );
}

/** El script devuelve "Lanzamiento"; el JSON usa "lanzamiento". */
export function etapaPorNombre(d: DatosPulsoAzul, nombre: string): Etapa | undefined {
  const n = nombre.toLowerCase();
  return d.etapas.find((e) => e.id === n || e.nombre.toLowerCase() === n);
}

/** Qué fila de depósito aplica hoy: en preventa, después de la segunda cuota, sube al 50 %. */
export function claveDeposito(d: DatosPulsoAzul, etapa: Etapa, hoy: string): ClaveDeposito {
  if (etapa.id === 'preventa' && hoy > d.deposito.fechaSegundaCuota) return 'preventaDesde16Marzo';
  return etapa.id;
}

/** Edad cumplida en una fecha dada. */
export function edadAl(nacimiento: string, alDia: string): number {
  const [a1, m1, d1] = nacimiento.split('-').map(Number);
  const [a2, m2, d2] = alDia.split('-').map(Number);
  let edad = a2 - a1;
  if (m2 < m1 || (m2 === m1 && d2 < d1)) edad--;
  return edad;
}

export function enlaceWa(numero: string, mensaje: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}
