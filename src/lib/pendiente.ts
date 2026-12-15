// Los textos que faltan se marcan con "[POR DEFINIR]" en src/contenido/. El sitio publicado no los muestra:
// al escribir el texto real en el contenido, el espacio aparece solo.
import bitacora from '../contenido/es/bitacora';

export const definido = (texto?: string): boolean => Boolean(texto) && !texto!.includes('[POR DEFINIR]');

/** Entradas con el texto completo. Mientras no haya ninguna, la Bitácora no se enlaza ni se publica. */
export const entradasListas = bitacora.entradas.filter((e) => e.cuerpo.every(definido));
export const bitacoraLista = entradasListas.length > 0;
