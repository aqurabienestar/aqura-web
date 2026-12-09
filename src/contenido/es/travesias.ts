// Travesías · español (borrador)
// Fuente: docs/handoff.md §4 y §7 (2026-11-19).
import type { PaginaTravesias } from '../tipos';

const pd = '[POR DEFINIR]';

const travesias: PaginaTravesias = {
  meta: {
    titulo: 'Travesías',
    descripcion: 'Travesías de AQURA: viajes, campamentos y retiros de apnea y agua con Sergio Mejía Martínez.',
    whatsapp: 'Hola Sergio, quiero información sobre las travesías.',
  },

  encabezado: {
    antetitulo: 'Viajes, campamentos y retiros',
    titulo: 'Travesías',
    frase: pd,
    foto: 'AQURA_TRAVESIAS_encabezado_01',
  },

  proxima: {
    antetitulo: 'Próxima travesía',
    titulo: 'Pulso Azul 2027',
    datos: [
      { etiqueta: 'Fecha', valor: '2027 · [POR DEFINIR]' },
      { etiqueta: 'Lugar', valor: 'San Andrés Isla' },
      { etiqueta: 'Tipo', valor: 'Campamento' },
    ],
    boton: {
      texto: 'Lista de espera por WhatsApp',
      mensaje: 'Hola Sergio, quiero información sobre Pulso Azul 2027.',
    },
    enlace: { texto: 'Ver Pulso Azul 2027', ruta: '/pulso-azul' },
  },

  // Pedido de Sergio (2026-12-09). Lleva el pixel de Meta en src/pages/pulso-azul.astro.
  proximas: [
    {
      slug: 'pulso-azul',
      ruta: '/pulso-azul',
      nombre: 'Pulso Azul 2027',
      tipo: 'Campamento',
      fecha: '2027 · [POR DEFINIR]',
      lugar: 'San Andrés Isla',
      conQuien: 'Sergio Mejía Martínez y Daniela Zuluaga',
      certificacion: pd,
      queSeHizo: '',
      fotoAlt: 'Fotos de Pulso Azul',
      fotoArchivo: 'AQURA_TRAVESIAS_pulso-azul_01',
      proxima: {
        descripcion: 'Campamento de freediving en San Andrés Isla, con Daniela Zuluaga.',
        bloques: [
          { etiqueta: 'Qué incluye', valor: pd },
          { etiqueta: 'Programa', valor: pd },
          { etiqueta: 'Precio', valor: pd },
          { etiqueta: 'Cupos', valor: pd },
        ],
        // Información de Pulso Azul: WhatsApp de Daniela Zuluaga (pedido de Sergio, 2026-12-09)
        boton: {
          texto: 'Quiero información por WhatsApp',
          mensaje: 'Hola Dani, quiero información sobre Pulso Azul 2027.',
          numero: '573122698808',
        },
      },
    },
  ],

  archivo: {
    titulo: 'Archivo 2026',
    items: [
      {
        slug: 'certificacion-aida-republica-dominicana',
        nombre: 'Certificación AIDA · República Dominicana',
        tipo: 'Certificación',
        fecha: 'Abril de 2026',
        lugar: 'República Dominicana',
        conQuien: pd,
        certificacion: 'Sí, AIDA',
        queSeHizo: pd,
        fotoAlt: 'Fotos de la certificación AIDA en República Dominicana',
        fotoArchivo: 'AQURA_TRAVESIAS_republica-dominicana_01',
      },
      {
        slug: 'azul-sapsurro',
        nombre: 'Azul · residencia oceánica de danza en el agua y apnea',
        tipo: pd,
        fecha: '2026',
        lugar: 'Sapsurro',
        conQuien: 'Geraldine',
        certificacion: pd,
        queSeHizo: pd,
        fotoAlt: 'Fotos de Azul en Sapsurro',
        fotoArchivo: 'AQURA_TRAVESIAS_azul-sapsurro_01',
      },
      {
        slug: 'campamento-san-andres',
        nombre: 'Campamento San Andrés',
        tipo: 'Campamento',
        fecha: 'Agosto de 2026',
        lugar: 'San Andrés',
        conQuien: 'Daniela Zuluaga',
        certificacion: pd,
        queSeHizo: pd,
        fotoAlt: 'Fotos del campamento en San Andrés',
        fotoArchivo: 'AQURA_TRAVESIAS_san-andres_01',
      },
      {
        slug: 'inmersion-pacifico',
        nombre: 'Inmersión Pacífico · Janzu + certificación de apnea',
        tipo: 'Certificación',
        fecha: '2026',
        lugar: 'Pacífico',
        conQuien: pd,
        certificacion: 'Sí, de apnea',
        queSeHizo: pd,
        fotoAlt: 'Fotos de Inmersión Pacífico',
        fotoArchivo: 'AQURA_TRAVESIAS_pacifico_01',
      },
    ],
  },

  etiquetas: {
    tipo: 'Tipo',
    fecha: 'Fecha',
    lugar: 'Lugar',
    conQuien: 'Con quién',
    certificacion: 'Certificación',
    queSeHizo: 'Qué se hizo',
    fotos: 'Fotos',
    volver: 'Todas las travesías',
    ver: 'Ver travesía',
  },

  cierreTravesia: {
    titulo: 'Próxima travesía',
    boton: {
      texto: 'Lista de espera por WhatsApp',
      mensaje: 'Hola Sergio, quiero estar en la lista de espera de la próxima travesía.',
    },
  },
};

export default travesias;
