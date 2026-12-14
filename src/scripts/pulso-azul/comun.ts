// Utilidades del navegador para /pulso-azul
import type { DatosPulsoAzul } from '../../lib/pulso-azul';

export interface Textos {
  errores: Record<string, string>;
  confirmacion: Record<string, string>;
  enviar: string;
  enviando: string;
  copiar: string;
  copiado: string;
  pagarBold: string;
  hospedajeBase: string;
  medioBold: string;
}

export interface Arranque { d: DatosPulsoAzul; t: Textos }

export function arranque(): Arranque {
  const nodo = document.getElementById('pa-datos');
  return JSON.parse(nodo?.textContent || '{}');
}

export const movimientoReducido = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Eventos del pixel de Meta: se envían a los dos píxeles iniciados. */
export function pixel(evento: 'Contact' | 'Lead' | 'InitiateCheckout'): void {
  const fbq = (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq;
  if (typeof fbq === 'function') fbq('track', evento);
}

/** Crea un elemento con atributos e hijos (texto siempre como texto, nunca como HTML). */
export function el(tag: string, attrs: Record<string, string> = {}, ...hijos: (Node | string | null | false)[]): HTMLElement {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  for (const h of hijos) if (h) n.append(h);
  return n;
}

export const limitar = (v: number, a = 0, b = 1): number => Math.min(b, Math.max(a, v));
