// Formulario de inscripción (brief 6.2 y 6.3)
import { cop, edadAl, enlaceWa, fecha, type DatosPulsoAzul } from '../../lib/pulso-azul';
import { el, pixel, type Textos } from './comun';

interface Respuesta {
  ok: boolean;
  error?: string;
  etapa?: string;
  precio?: number;
  plan?: { nombre: string; deposito: number; segunda: number; saldo: number };
  pago?: { boldUrl: string; cuentaColombia: string; whatsapp: string };
}

/** Error que viene del script (mensaje para mostrar tal cual). */
class ErrorServidor extends Error {}

const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function iniciarFormulario(d: DatosPulsoAzul, t: Textos): void {
  const form = document.querySelector<HTMLFormElement>('[data-pa-form]');
  if (!form) return;
  const estado = form.querySelector<HTMLElement>('[data-pa-estado]')!;
  const boton = form.querySelector<HTMLButtonElement>('[data-pa-enviar]')!;
  let intentado = false;

  /* ---------- Campos condicionales ---------- */
  const mostrar = (clave: string, si: boolean) => {
    form.querySelectorAll<HTMLElement>(`[data-pa-si="${clave}"]`).forEach((b) => {
      b.hidden = !si;
      b.querySelectorAll<HTMLInputElement>('input, select, textarea').forEach((c) => (c.disabled = !si));
    });
  };
  const esMenor = (): boolean => {
    const v = (form.elements.namedItem('fechaNacimiento') as HTMLInputElement).value;
    if (!v) return false;
    const edad = edadAl(v, d.evento.inicio);
    return edad >= 14 && edad < 18;
  };
  const actualizar = () => {
    mostrar('menor', esMenor());
    mostrar('certificado', valor('experiencia') === 'Tengo certificación');
    mostrar('pareja', !!valor('hospedaje') && valor('hospedaje') !== t.hospedajeBase);
  };
  const valor = (n: string): string => {
    const c = form.elements.namedItem(n);
    if (c instanceof RadioNodeList) return c.value;
    return c instanceof HTMLInputElement || c instanceof HTMLSelectElement || c instanceof HTMLTextAreaElement ? c.value.trim() : '';
  };
  form.addEventListener('change', () => { actualizar(); if (intentado) validar(false); });
  form.addEventListener('input', () => { if (intentado) validar(false); });
  actualizar();

  /* ---------- Validación con mensajes junto a cada campo ---------- */
  function validar(enfocar: boolean): boolean {
    const errores = new Map<string, string>();
    const nombres = new Set<string>();
    for (const c of Array.from(form!.elements) as HTMLInputElement[]) {
      if (!c.name || c.disabled || c.name === 'website' || nombres.has(c.name)) continue;
      nombres.add(c.name);
      const v = valor(c.name);
      if (c.type === 'checkbox') {
        if (c.required && !c.checked) errores.set(c.name, t.errores.casilla);
        continue;
      }
      if (c.required && !v) { errores.set(c.name, t.errores.requerido); continue; }
      if (!v) continue;
      if (c.type === 'email' && !CORREO.test(v)) errores.set(c.name, t.errores.correo);
      if (c.type === 'tel' && v.replace(/\D/g, '').length < 7) errores.set(c.name, t.errores.telefono);
      if (c.type === 'date') {
        const ok = /^\d{4}-\d{2}-\d{2}$/.test(v) && v >= '1930-01-01' && v <= new Date().toISOString().slice(0, 10);
        if (!ok) errores.set(c.name, t.errores.fecha);
        else if (edadAl(v, d.evento.inicio) < 14) errores.set(c.name, t.errores.menor14);
      }
    }
    for (const n of nombres) {
      const msg = errores.get(n) ?? '';
      const p = document.getElementById(`pa-e-${n}`);
      if (p) p.textContent = msg;
      form!.querySelectorAll<HTMLInputElement>(`[name="${n}"]`).forEach((c) => {
        if (msg) c.setAttribute('aria-invalid', 'true'); else c.removeAttribute('aria-invalid');
      });
    }
    if (enfocar && errores.size) {
      const primero = form!.querySelector<HTMLElement>('[aria-invalid="true"]');
      primero?.focus();
      estado.textContent = t.errores.revisa;
    } else if (!errores.size) estado.textContent = '';
    return errores.size === 0;
  }

  /* ---------- Envío (petición simple, sin preflight CORS) ---------- */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    intentado = true;
    if (!validar(true)) return;
    const menor = esMenor();
    const medio = valor('medioPago');
    const nombre = valor('nombre').split(/\s+/)[0];
    boton.disabled = true;
    boton.textContent = t.enviando;
    estado.textContent = '';
    try {
      const res = await fetch(d.formUrl, { method: 'POST', body: new URLSearchParams(new FormData(form) as unknown as Record<string, string>) });
      const r = (await res.json()) as Respuesta;
      if (!r.ok || !r.plan) throw new ErrorServidor(r.error || t.errores.red);
      pixel('Lead');
      confirmar(r, nombre, medio, menor);
    } catch (err) {
      estado.textContent = err instanceof ErrorServidor ? err.message : t.errores.red;
      if (!estado.querySelector('a')) {
        estado.append(' ', el('a', { href: enlaceWa(d.whatsapp.numero, d.whatsapp.mensajeInfo), target: '_blank', rel: 'noopener' }, t.confirmacion.error));
      }
      boton.disabled = false;
      boton.textContent = t.enviar;
    }
  });

  /* ---------- Confirmación con montos y datos de pago ---------- */
  function confirmar(r: Respuesta, nombre: string, medio: string, menor: boolean): void {
    const c = t.confirmacion;
    const caja = document.querySelector<HTMLElement>('[data-pa-confirmacion]')!;
    const plan = r.plan!;
    const b = (texto: string) => el('b', {}, texto);
    const cuotas = el('ul', {}, el('li', {}, `${c.separar} `, b(cop(plan.deposito))));
    if (plan.segunda) cuotas.append(el('li', {}, `${c.segunda} `, b(cop(plan.segunda)), ` ${c.antesDe} ${fecha(d.deposito.fechaSegundaCuota, true)}`));
    if (plan.saldo) cuotas.append(el('li', {}, `${c.saldo} `, b(cop(plan.saldo)), ` ${c.antesDe} ${fecha(d.deposito.saldoHasta, true)}`));

    let pago: HTMLElement;
    if (medio === t.medioBold) {
      const url = r.pago?.boldUrl || d.pagos.bold.url;
      pago = el('div', {},
        el('p', {}, `${c.boldTexto} `, b(cop(Math.round(plan.deposito * (1 + d.pagos.bold.comision))))),
        el('a', { class: 'pa-boton pa-boton--coral', href: url, target: '_blank', rel: 'noopener', 'data-pa-coral': '' }, t.pagarBold));
    } else {
      const n = d.pagos.nacional;
      pago = el('div', { class: 'pa-forma pa-superficie pa-superficie--espuma' },
        el('p', { class: 'pa-forma__dato' }, c.transferencia),
        el('p', { class: 'pa-forma__dato' }, `${n.titular} · ${n.documento}`),
        el('p', { class: 'pa-forma__dato' }, `${n.banco} — ${n.tipoCuenta}`),
        el('p', { class: 'pa-forma__cuenta' }, n.numeroCuenta),
        el('button', { type: 'button', class: 'pa-boton pa-boton--oscuro', 'data-pa-copiar': n.numeroCuenta, 'data-copiado': t.copiado }, t.copiar));
    }

    const partes: (HTMLElement | null)[] = [
      el('h3', {}, c.titulo.replace('{nombre}', nombre)),
      el('p', {}, `${c.precio} `, b(cop(r.precio ?? 0)), ` (${r.etapa ?? ''}).`),
      cuotas,
      pago,
      el('div', { class: 'pa-confirmacion__botones' },
        el('a', { class: 'pa-boton pa-boton--borde', href: enlaceWa(r.pago?.whatsapp || d.whatsapp.numero, d.whatsapp.mensajeComprobante), target: '_blank', rel: 'noopener' }, c.comprobante)),
      el('p', {}, c.correo),
      menor ? el('p', {}, b(c.menor)) : null,
    ];
    caja.replaceChildren(...partes.filter((x): x is HTMLElement => x !== null));
    form!.hidden = true;
    caja.hidden = false;
    // Se dibuja toda la página antes de bajar (las secciones usan content-visibility)
    document.documentElement.classList.add('pa-listo');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      caja.focus({ preventScroll: true });
      caja.scrollIntoView({ block: 'start' });
    }));
  }
}

/** Botones "Copiar número de cuenta" (en Precio y en la confirmación). */
export function iniciarCopiar(): void {
  document.addEventListener('click', async (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-pa-copiar]');
    if (!btn) return;
    const texto = btn.dataset.paCopiar || '';
    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      const area = el('textarea', { readonly: '' }) as HTMLTextAreaElement;
      area.value = texto;
      document.body.append(area); area.select(); document.execCommand('copy'); area.remove();
    }
    const original = btn.textContent;
    btn.textContent = btn.dataset.copiado || '¡Copiado!';
    setTimeout(() => (btn.textContent = original), 2200);
    pixel('InitiateCheckout');
  });
}
