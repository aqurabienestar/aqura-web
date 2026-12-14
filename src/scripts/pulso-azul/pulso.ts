// "Escucha tu pulso" (brief 4b, punto 7): mantener presionado y contener la respiración.
// El pulso baja de ~72 a ~50 latidos simulados, la pantalla se tiñe de azul y corre un contador.
// Con movimiento reducido solo corre el contador.
import { limitar, movimientoReducido } from './comun';

export function iniciarPulso(): void {
  const raiz = document.querySelector<HTMLElement>('[data-pa-pulso]');
  if (!raiz) return;
  const boton = raiz.querySelector<HTMLButtonElement>('.pa-pulso__boton')!;
  const lienzo = raiz.querySelector<HTMLCanvasElement>('canvas')!;
  const contador = raiz.querySelector<HTMLElement>('[data-pa-contador]')!;
  const bpmTxt = raiz.querySelector<HTMLElement>('[data-pa-bpm]')!;
  const mensaje = raiz.querySelector<HTMLElement>('[data-pa-mensaje]')!;
  const tinte = document.querySelector<HTMLElement>('[data-pa-tinte]');
  const ctx = lienzo.getContext('2d');
  const MAX = 30;

  let activo = false;
  let inicio = 0;
  let ultimoLatido = 0;
  let raf = 0;
  let muestras: number[] = [];
  let cola: number[] = []; // forma del próximo latido por dibujar
  const LATIDO = [0, .1, .2, .1, 0, -.15, 1, -.55, 0, 0, .12, .22, .26, .2, .08, 0];

  const medir = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    lienzo.width = Math.round(lienzo.clientWidth * dpr);
    lienzo.height = Math.round(lienzo.clientHeight * dpr);
    muestras = new Array(Math.ceil(lienzo.width / (3 * dpr))).fill(0);
  };

  const dibujar = () => {
    if (!ctx) return;
    const { width: w, height: h } = lienzo;
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 2.5 * (w / lienzo.clientWidth);
    ctx.strokeStyle = '#78D6E8';
    ctx.shadowColor = 'rgba(120,214,232,.7)';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    const paso = w / (muestras.length - 1);
    muestras.forEach((v, i) => {
      const y = h * 0.62 - v * h * 0.5;
      if (i === 0) ctx.moveTo(0, y); else ctx.lineTo(i * paso, y);
    });
    ctx.stroke();
  };

  const tick = (ahora: number) => {
    if (!activo) return;
    const s = (ahora - inicio) / 1000;
    const bpm = 72 - 22 * limitar(s / 20);
    contador.textContent = `${Math.floor(s)} s`;
    bpmTxt.textContent = `${Math.round(bpm)} lpm`;
    if (!movimientoReducido()) {
      if (ahora - ultimoLatido >= 60000 / bpm) { cola = LATIDO.slice(); ultimoLatido = ahora; }
      muestras.push(cola.length ? cola.shift()! : (Math.random() - .5) * .02);
      muestras.shift();
      dibujar();
      if (tinte) tinte.style.opacity = String(0.55 * limitar(s / 14));
    }
    if (s >= MAX) { soltar(true); return; }
    raf = requestAnimationFrame(tick);
  };

  const presionar = () => {
    if (activo) return;
    activo = true;
    boton.setAttribute('aria-pressed', 'true');
    mensaje.textContent = '';
    medir();
    inicio = performance.now();
    ultimoLatido = inicio - 1000;
    raf = requestAnimationFrame(tick);
  };

  function soltar(auto = false) {
    if (!activo) return;
    activo = false;
    cancelAnimationFrame(raf);
    boton.setAttribute('aria-pressed', 'false');
    if (tinte) tinte.style.opacity = '0';
    const s = Math.floor((performance.now() - inicio) / 1000);
    mensaje.textContent = auto ? raiz!.dataset.auto || '' : s >= 2 ? raiz!.dataset.soltar || '' : '';
  }

  boton.addEventListener('pointerdown', (e) => { e.preventDefault(); boton.setPointerCapture(e.pointerId); presionar(); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((ev) => boton.addEventListener(ev, () => soltar()));
  boton.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); presionar(); } });
  boton.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') soltar(); });
  boton.addEventListener('blur', () => soltar());
  boton.addEventListener('contextmenu', (e) => e.preventDefault());
  addEventListener('resize', () => { if (!activo) { medir(); dibujar(); } });
  medir();
  dibujar();
}
