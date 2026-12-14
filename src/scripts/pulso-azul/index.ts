// Entrada del JS de /pulso-azul. El contenido y los precios ya están en el HTML:
// esto solo agrega datos en vivo, formulario y movimiento.
import { arranque } from './comun';
import { cargar } from './vivo';
import { iniciarCopiar, iniciarFormulario } from './formulario';
import { iniciarMovimiento } from './movimiento';
import { iniciarPulso } from './pulso';

// Fotos bajo el pliegue: se descargan al acercarse (no le quitan ancho de banda al hero)
const fotos = document.querySelectorAll<HTMLImageElement>('img[data-src]');
const cargarFoto = (img: HTMLImageElement) => { img.src = img.dataset.src!; img.removeAttribute('data-src'); };
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { cargarFoto(e.target as HTMLImageElement); io.unobserve(e.target); }
  }), { rootMargin: '600px 0px' });
  fotos.forEach((f) => io.observe(f));
} else fotos.forEach(cargarFoto);

const { d, t } = arranque();
cargar(d);
iniciarFormulario(d, t);
iniciarCopiar();

// El movimiento no puede retrasar el contenido (brief 4b): arranca cuando la página ya cargó
// y el navegador está libre. Antes de eso la página se ve completa, con un fondo por sección.
const diferir = (fn: () => void) => {
  const ir = () => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 2500 }) : setTimeout(fn, 300));
  if (document.readyState === 'complete') ir(); else addEventListener('load', ir, { once: true });
};
diferir(() => { iniciarPulso(); iniciarMovimiento(); });

// Saltos internos (#inscripcion, #cancelacion…): las secciones se dibujan al acercarse (content-visibility),
// así que antes de saltar se dibuja todo y luego se baja con la posición exacta.
const html = document.documentElement;
const saltar = (id: string, suave: boolean) => {
  const destino = document.getElementById(id);
  if (!destino) return;
  html.classList.add('pa-listo');
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
    destino.scrollIntoView({ behavior: suave && !reducido ? 'smooth' : 'auto', block: 'start' });
  }));
};
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
  const id = a?.getAttribute('href')?.slice(1);
  if (!a || !id || !document.getElementById(id)) return;
  e.preventDefault();
  history.replaceState(null, '', `#${id}`);
  saltar(id, true);
});
if (location.hash.length > 1) addEventListener('load', () => saltar(decodeURIComponent(location.hash.slice(1)), false), { once: true });
