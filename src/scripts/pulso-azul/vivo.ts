// Datos en vivo (brief 6.4): GET al script → etapa vigente y cupos.
// Si falla, se queda con lo calculado desde pulso-azul.data.json según la fecha.
import { claveDeposito, cop, etapaPorFecha, etapaPorNombre, fecha, hoyBogota, type DatosPulsoAzul, type Etapa, type EstadoEnVivo } from '../../lib/pulso-azul';

export interface EstadoPagina { etapa: Etapa; vivo?: EstadoEnVivo }

export function aplicar(d: DatosPulsoAzul, { etapa, vivo }: EstadoPagina): void {
  const hoy = hoyBogota();
  const i = d.etapas.findIndex((e) => e.id === etapa.id);

  document.querySelectorAll<HTMLElement>('[data-pa-etapa]').forEach((card) => {
    const j = d.etapas.findIndex((e) => e.id === card.dataset.paEtapa);
    card.classList.toggle('pa-etapa--ahora', j === i);
    card.classList.toggle('pa-etapa--pasada', j < i);
  });

  const clave = claveDeposito(d, etapa, hoy);
  document.querySelectorAll<HTMLElement>('[data-pa-fila]').forEach((f) => f.classList.toggle('pa-fila--ahora', f.dataset.paFila === clave));
  const bold = document.querySelector('[data-pa-deposito-bold]');
  if (bold) bold.textContent = cop(d.deposito.valoresConBold[clave]);

  const lanz = vivo && etapa.id === 'lanzamiento' ? vivo.cuposLanzamientoRestantes : null;
  const aviso = document.querySelector('[data-pa-aviso]');
  if (aviso) {
    if (etapa.id === 'lanzamiento') {
      aviso.textContent = lanz != null
        ? `Precio de lanzamiento ${cop(etapa.precio)} · ${lanz === 1 ? 'queda 1 cupo' : `quedan ${lanz} cupos`}`
        : `Precio de lanzamiento ${cop(etapa.precio)} · ${etapa.texto.toLowerCase()}`;
    } else if (etapa.hasta) {
      aviso.textContent = `${etapa.nombre} ${cop(etapa.precio)} hasta el ${fecha(etapa.hasta)}`;
    } else {
      aviso.textContent = `Precio ${cop(etapa.precio)}`;
    }
  }
  const cupos = document.querySelector('[data-pa-cupos]');
  if (cupos) cupos.textContent = lanz ? `Quedan ${lanz} ${lanz === 1 ? 'cupo' : 'cupos'} a precio de lanzamiento.` : '';

  if (vivo && vivo.cuposRestantes <= 0) {
    document.querySelector<HTMLElement>('[data-pa-form]')?.setAttribute('hidden', '');
    document.querySelector<HTMLElement>('[data-pa-completo]')?.removeAttribute('hidden');
  }
}

export async function cargar(d: DatosPulsoAzul): Promise<void> {
  const respaldo = etapaPorFecha(d, hoyBogota());
  aplicar(d, { etapa: respaldo });
  try {
    const ctrl = new AbortController();
    const espera = setTimeout(() => ctrl.abort(), 9000);
    const res = await fetch(d.formUrl, { signal: ctrl.signal });
    clearTimeout(espera);
    const vivo = (await res.json()) as EstadoEnVivo;
    if (!vivo || !vivo.ok) return;
    aplicar(d, { etapa: etapaPorNombre(d, vivo.etapa) ?? respaldo, vivo });
  } catch {
    /* sin conexión con el script: se quedan los valores del JSON */
  }
}
