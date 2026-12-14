// "La página es una inmersión" (brief 4b). Vanilla JS, requestAnimationFrame e IntersectionObserver.
import { limitar, movimientoReducido, pixel } from './comun';


export function iniciarMovimiento(): void {
  const raiz = document.querySelector<HTMLElement>('.pa')!;
  const reducido = movimientoReducido();
  const ahorro = (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData === true;
  const escritorio = matchMedia('(min-width: 960px)');
  const fino = matchMedia('(pointer: fine)');
  // Lo que ya está en pantalla no se vuelve a esconder al activar las animaciones
  raiz.querySelectorAll<HTMLElement>('.pa-emerge, .pa-aparece').forEach((n) => {
    if (n.getBoundingClientRect().top < innerHeight) n.classList.add('pa-visible');
  });
  raiz.classList.add('pa-js');

  /* ---------- 2. Profundímetro (el oscurecimiento del agua lo hace el CSS) ---------- */
  const nombrados = Array.from(raiz.querySelectorAll<HTMLElement>('[data-nombre]'));
  const medidor = document.querySelector<HTMLElement>('[data-pa-profundimetro]')!;
  const barra = medidor.querySelector<HTMLElement>('.pa-profundimetro__barra')!;
  const punto = medidor.querySelector<HTMLElement>('.pa-profundimetro__punto')!;
  const metros = punto.querySelector('b')!;
  const seccionTxt = punto.querySelector('span span') as HTMLElement;
  let inicioPa = 0, finPa = 1;

  const medir = () => {
    const sy = scrollY;
    const r = raiz.getBoundingClientRect();
    inicioPa = r.top + sy;
    finPa = Math.max(inicioPa + 1, r.bottom + sy - innerHeight);
  };

  let progreso = 0;
  const alDesplazar = () => {
    progreso = limitar((scrollY - inicioPa) / (finPa - inicioPa));
    barra.style.transform = `scaleX(${progreso})`;
    punto.style.top = `${progreso * 100}%`;
    metros.textContent = `${Math.round(progreso * 30)} m`;
    const actual = nombrados.filter((s) => s.getBoundingClientRect().top <= innerHeight / 2).pop();
    if (actual) seccionTxt.textContent = actual.dataset.nombre || '';

    if (listo && !reducido) { const op = opacidades(); caus.style.opacity = String(op.c); part.style.opacity = String(op.p); }
    perfil();
    paralaje();
    despertarLienzos();
  };

  /* ---------- 3. Cáusticos + 4. partículas (canvas 2D, 30 fps, en pausa si no se ven) ---------- */
  const caus = document.querySelector<HTMLCanvasElement>('[data-pa-causticos]')!;
  const part = document.querySelector<HTMLCanvasElement>('[data-pa-particulas]')!;
  const cc = caus.getContext('2d');
  const pc = part.getContext('2d');
  let imagen: ImageData | null = null;
  let radio: Float32Array = new Float32Array(0);
  let listo = false; // los lienzos arrancan cuando la página ya cargó y el navegador está libre
  let corriendo = false;
  let ultimo = 0;
  const N = escritorio.matches ? 40 : 20;
  const particulas = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), r: .8 + Math.random() * 1.8, v: .008 + Math.random() * .02, z: .3 + Math.random() * .7 }));

  const dimensionar = () => {
    const div = escritorio.matches ? 9 : 12;
    caus.width = Math.ceil(innerWidth / div);
    caus.height = Math.ceil(innerHeight / div);
    imagen = cc ? cc.createImageData(caus.width, caus.height) : null;
    radio = new Float32Array(caus.width * caus.height);
    for (let y = 0; y < caus.height; y++) for (let x = 0; x < caus.width; x++) radio[y * caus.width + x] = Math.hypot(x - caus.width / 2, y + 30) * .17;
    if (imagen) for (let i = 0; i < imagen.data.length; i += 4) imagen.data[i] = imagen.data[i + 1] = imagen.data[i + 2] = 255;
    const dpr = Math.min(1.5, devicePixelRatio || 1);
    part.width = Math.round(innerWidth * dpr);
    part.height = Math.round(innerHeight * dpr);
  };

  const opacidades = () => ({ c: limitar(1 - progreso / .26) * .9, p: limitar((progreso - .38) / .15) });

  const cuadro = (ahora: number) => {
    if (!corriendo) return;
    requestAnimationFrame(cuadro);
    if (ahora - ultimo < 33) return; // máximo 30 fps
    ultimo = ahora;
    const op = opacidades();
    caus.style.opacity = String(op.c);
    part.style.opacity = String(op.p);
    const t = ahora / 1000;
    if (op.c > 0.01 && cc && imagen) {
      const { width: w, height: h, data } = imagen;
      const sx = new Float32Array(w), sy = new Float32Array(h), sd = new Float32Array(w + h);
      for (let x = 0; x < w; x++) sx[x] = Math.sin(x * .19 + t * .9);
      for (let y = 0; y < h; y++) sy[y] = Math.sin(y * .23 - t * .7);
      for (let k = 0; k < w + h; k++) sd[k] = Math.sin(k * .13 + t * 1.1);
      const tr = t * .8;
      for (let y = 0, j = 0; y < h; y++) {
        for (let x = 0; x < w; x++, j++) {
          const v = sx[x] + sy[y] + sd[x + y] + Math.sin(radio[j] - tr);
          let b = 1 - Math.abs(Math.sin(v * 1.15));
          b = b * b * b; b = b * b * (1 - Math.abs(v) * .05);
          data[j * 4 + 3] = b * 80;
        }
      }
      cc.putImageData(imagen, 0, 0);
    }
    if (op.p > 0.01 && pc) {
      const { width: w, height: h } = part;
      pc.clearRect(0, 0, w, h);
      pc.fillStyle = 'rgba(169,199,211,.35)';
      const s = scrollY;
      for (const q of particulas) {
        q.y -= q.v / 30;
        if (q.y < -.05) { q.y = 1.05; q.x = Math.random(); }
        const yy = (((q.y * h - s * q.z * .15) % h) + h) % h;
        pc.beginPath();
        pc.arc(q.x * w + Math.sin(t * .5 + q.y * 9) * 6, yy, q.r * (w / innerWidth), 0, Math.PI * 2);
        pc.fill();
      }
    }
    if (op.c <= 0.01 && op.p <= 0.01) corriendo = false;
  };
  function despertarLienzos() {
    if (!listo || reducido || ahorro || document.hidden || corriendo) return;
    const op = opacidades();
    if (op.c > .01 || op.p > .01) { corriendo = true; requestAnimationFrame(cuadro); }
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) corriendo = false; else despertarLienzos(); });

  /* ---------- 5. Títulos que emergen (y fotos que aparecen) ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('pa-visible'); io.unobserve(e.target); }
  }), { threshold: .15, rootMargin: '0px 0px -8% 0px' });
  raiz.querySelectorAll('.pa-emerge, .pa-aparece').forEach((n) => io.observe(n));

  /* ---------- 6. Perfil de inmersión ---------- */
  const caja = raiz.querySelector<HTMLElement>('[data-pa-perfil]');
  const trazo = raiz.querySelector<SVGPathElement>('[data-pa-trazo]');
  const buzo = raiz.querySelector<SVGCircleElement>('[data-pa-buzo]');
  const nodos = Array.from(raiz.querySelectorAll<SVGGElement>('[data-pa-nodo]'));
  const largo = trazo ? trazo.getTotalLength() : 0;
  const tarjetas = new Map(Array.from(raiz.querySelectorAll<HTMLElement>('[data-pa-dia]')).map((n) => [n.dataset.paDia!, n]));
  const activar = (n: string) => tarjetas.forEach((t, k) => t.classList.toggle('pa-dia--activo', k === n));
  if (trazo) { trazo.style.strokeDasharray = `${largo}`; trazo.style.strokeDashoffset = `${largo}`; }
  let ultimoActivo = '';
  function perfil() {
    if (!caja || !trazo || !buzo || !escritorio.matches) return;
    const r = (caja.closest('section') as HTMLElement).getBoundingClientRect();
    const q = reducido ? 1 : limitar((innerHeight * .7 - r.top) / (r.height * .75));
    trazo.style.strokeDashoffset = String(largo * (1 - q));
    const p = trazo.getPointAtLength(largo * q);
    buzo.setAttribute('cx', String(p.x));
    buzo.setAttribute('cy', String(p.y));
    let encendido = '';
    nodos.forEach((g) => {
      const c = g.querySelector('circle')!;
      const on = Number(c.getAttribute('cx')) <= p.x + .5;
      g.classList.toggle('pa-encendido', on);
      if (on) encendido = g.dataset.paNodo!;
    });
    if (encendido && encendido !== ultimoActivo && q < 1) { ultimoActivo = encendido; activar(encendido); }
  }
  nodos.forEach((g) => {
    const abrir = () => {
      const n = g.dataset.paNodo!;
      activar(n); ultimoActivo = n;
      tarjetas.get(n)?.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'center' });
    };
    g.addEventListener('click', abrir);
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(); } });
  });

  /* ---------- Paralaje leve en Quiénes facilitan ---------- */
  const paralajes = Array.from(raiz.querySelectorAll<HTMLElement>('[data-pa-parallax]'));
  function paralaje() {
    if (reducido) return;
    for (const n of paralajes) {
      const r = n.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue;
      const d = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      n.style.transform = `translateY(${(limitar(d, -1, 1) * 26).toFixed(1)}px)`;
    }
  }

  /* ---------- 9. Botón boya "Quiero mi cupo" (uno solo coral en pantalla) ---------- */
  const boya = document.querySelector<HTMLElement>('[data-pa-boya]')!;
  const hero = raiz.querySelector<HTMLElement>('.pa-hero')!;
  const inscripcion = raiz.querySelector<HTMLElement>('#inscripcion');
  const visibles = new Set<Element>();
  let heroVisible = true;
  const actualizarBoya = () => {
    const ver = !heroVisible && visibles.size === 0;
    boya.classList.toggle('pa-boya--visible', ver);
    boya.tabIndex = ver ? 0 : -1;
    boya.setAttribute('aria-hidden', String(!ver));
  };
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; actualizarBoya(); }, { threshold: .05 }).observe(hero);
  const ioCoral = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
    actualizarBoya();
  });
  raiz.querySelectorAll('[data-pa-coral]').forEach((n) => { if (n !== boya) ioCoral.observe(n); });
  if (inscripcion) ioCoral.observe(inscripcion);

  /* ---------- Burbujas al tocar un botón coral + 8. ondas al hacer clic (escritorio) ---------- */
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a, button');
    if (a instanceof HTMLAnchorElement) {
      if (a.href.includes('wa.me/')) pixel('Contact');
      if (a.href.includes('checkout.bold.co')) pixel('InitiateCheckout');
    }
    if (reducido || !a?.matches('[data-pa-coral], .pa-boya')) return;
    const n = 5 + Math.floor(Math.random() * 4);
    for (let i = 0; i < n; i++) {
      const b = document.createElement('span');
      b.className = 'pa-burbuja';
      b.style.left = `${e.clientX - 4 + (Math.random() - .5) * 30}px`;
      b.style.top = `${e.clientY - 4}px`;
      b.style.setProperty('--t', `${5 + Math.random() * 8}px`);
      b.style.setProperty('--dx', `${(Math.random() - .5) * 40}px`);
      b.style.animationDelay = `${i * 60}ms`;
      document.body.append(b);
      setTimeout(() => b.remove(), 1800);
    }
  });
  document.addEventListener('pointerdown', (e) => {
    if (reducido || !fino.matches || e.pointerType !== 'mouse') return;
    const o = document.createElement('span');
    o.className = 'pa-onda';
    o.style.left = `${e.clientX}px`;
    o.style.top = `${e.clientY}px`;
    document.body.append(o);
    setTimeout(() => o.remove(), 1300);
  });

  /* ---------- Hero: video, logo animado y logo que sigue el mouse o la inclinación ---------- */
  const logo = raiz.querySelector<HTMLElement>('[data-pa-logo]');
  const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) || /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  const libre = (fn: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(() => fn(), { timeout: 4000 }) : setTimeout(fn, 1500));
  const despuesDeCargar = (fn: () => void) => {
    const ir = () => setTimeout(() => libre(fn), 1200);
    if (document.readyState === 'complete') ir(); else addEventListener('load', ir, { once: true });
  };
  despuesDeCargar(() => { listo = true; despertarLienzos(); });

  if (!reducido && !ahorro) {
    despuesDeCargar(() => {
      // Video del hero en el hueco visible (móvil: fondo; escritorio: marco vertical)
      const hueco = Array.from(raiz.querySelectorAll<HTMLElement>('[data-pa-video-hueco]')).find((h) => h.offsetParent !== null);
      if (hueco) {
        const v = document.createElement('video');
        Object.assign(v, { muted: true, loop: true, autoplay: true, playsInline: true });
        v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
        v.poster = '/pulso-azul/video/hero-loop-movil-poster.webp';
        v.src = '/pulso-azul/video/hero-loop-movil.mp4';
        v.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover';
        hueco.append(v);
        v.play().catch(() => v.remove());
        new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }).observe(hero);
      }
      // Logo animado (WebM con transparencia), solo en escritorio: en celular decodificarlo es caro y queda el SVG.
      // Safari no muestra la transparencia del WebM: ahí también se queda el SVG.
      if (logo && escritorio.matches && !apple && document.createElement('video').canPlayType('video/webm; codecs="vp9"')) {
        const lv = document.createElement('video');
        Object.assign(lv, { muted: true, loop: true, autoplay: true, playsInline: true });
        lv.setAttribute('aria-hidden', 'true');
        lv.src = '/pulso-azul/marca/PulsoAzul_logo_animado_transparente.webm';
        lv.addEventListener('playing', () => logo.classList.add('pa-animado'), { once: true });
        logo.append(lv);
        lv.play().catch(() => lv.remove());
      }
    });

    if (logo) {
      const mover = (x: number, y: number) => { logo.style.transform = `translate(${(x * 8).toFixed(1)}px, ${(y * 5).toFixed(1)}px) rotate(${(x * 1.2).toFixed(2)}deg)`; };
      hero.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') mover(e.clientX / innerWidth - .5, e.clientY / innerHeight - .5); });
      addEventListener('deviceorientation', (e) => { if (e.gamma != null && e.beta != null) mover(limitar(e.gamma / 30, -1, 1) * .5, limitar((e.beta - 45) / 30, -1, 1) * .5); });
    }
  }

  /* ---------- Arranque ---------- */
  dimensionar();
  medir();
  alDesplazar();
  let pendiente = false;
  addEventListener('scroll', () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => { pendiente = false; alDesplazar(); });
  }, { passive: true });
  addEventListener('resize', () => { dimensionar(); medir(); alDesplazar(); });
  addEventListener('load', () => { medir(); alDesplazar(); });
  new ResizeObserver(() => { medir(); alDesplazar(); }).observe(raiz);
}
