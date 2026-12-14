// Entrada del JS de /pulso-azul. El contenido y los precios ya están en el HTML:
// esto solo agrega datos en vivo, formulario y movimiento.
import { arranque } from './comun';
import { cargar } from './vivo';
import { iniciarCopiar, iniciarFormulario } from './formulario';
import { iniciarMovimiento } from './movimiento';

// Fotos bajo el pliegue: se descargan al acercarse (no le quitan ancho de banda al hero)
const fotos = Array.from(document.querySelectorAll<HTMLImageElement>('img[data-src]'));
const cargarFoto = (img: HTMLImageElement) => { if (img.dataset.src) { img.src = img.dataset.src; img.removeAttribute('data-src'); } };
const carrusel = document.querySelector<HTMLElement>('[data-pa-carrusel]');
const pista = carrusel?.querySelector<HTMLElement>('[data-pa-pista]');
if ('IntersectionObserver' in window) {
  // Fotos sueltas: al acercarse en el scroll
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { cargarFoto(e.target as HTMLImageElement); io.unobserve(e.target); }
  }), { rootMargin: '600px 0px' });
  fotos.filter((f) => !carrusel?.contains(f)).forEach((f) => io.observe(f));
  // Carrusel: cuando se acerca, carga las fotos que están a menos de una pantalla de distancia dentro de la pista
  if (carrusel && pista) {
    const cerca = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      cerca.disconnect();
      const lado = new IntersectionObserver((xs) => xs.forEach((x) => {
        if (x.isIntersecting) { cargarFoto(x.target as HTMLImageElement); lado.unobserve(x.target); }
      }), { root: pista, rootMargin: '0px 120% 0px 120%' });
      pista.querySelectorAll<HTMLImageElement>('img[data-src]').forEach((f) => lado.observe(f));
    }, { rootMargin: '600px 0px' });
    cerca.observe(carrusel);
  }
} else fotos.forEach(cargarFoto);

// Botones del carrusel (sin JS se desliza con el dedo o con el scroll)
if (carrusel && pista) {
  const botones = carrusel.querySelector<HTMLElement>('[data-pa-botones]')!;
  const [atras, adelante] = Array.from(botones.querySelectorAll<HTMLButtonElement>('[data-pa-mover]'));
  const reducido = matchMedia('(prefers-reduced-motion: reduce)');
  const estado = () => {
    atras.disabled = pista.scrollLeft < 8;
    adelante.disabled = pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 8;
  };
  botones.hidden = false;
  botones.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('[data-pa-mover]');
    if (!b) return;
    const paso = (pista.firstElementChild as HTMLElement).getBoundingClientRect().width + 12;
    pista.scrollBy({ left: Number(b.dataset.paMover) * paso, behavior: reducido.matches ? 'auto' : 'smooth' });
  });
  pista.addEventListener('scroll', estado, { passive: true });
  addEventListener('resize', estado, { passive: true });
  estado();
}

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
diferir(() => iniciarMovimiento());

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
