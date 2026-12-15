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
      { etiqueta: 'Fecha', valor: '21–28 de mayo de 2027' },
      { etiqueta: 'Lugar', valor: 'San Andrés Isla' },
      { etiqueta: 'Tipo', valor: 'Campamento' },
    ],
    boton: {
      texto: 'Preguntar por WhatsApp',
      mensaje: 'Hola Sergio, quiero información sobre Pulso Azul 2027.',
    },
    enlace: { texto: 'Inscripciones abiertas', ruta: '/pulso-azul' },
  },

  // Pulso Azul · Freediving Camp 2027: página propia en /pulso-azul (datos de pago en pulso-azul.data.json)
  proximas: [
    {
      slug: 'pulso-azul',
      ruta: '/pulso-azul',
      nombre: 'Pulso Azul · Freediving Camp 2027',
      tipo: 'Campamento',
      fecha: '21–28 de mayo de 2027',
      lugar: 'San Andrés Isla',
      conQuien: 'Daniela Zuluaga y Sergio Mejía',
      certificacion: 'No',
      queSeHizo: '',
      fotoAlt: 'Dos personas saludan desde el mar al atardecer',
      fotoArchivo: '',
      imagen: { src: '/pulso-azul/fotos/que-es.webp', alt: 'Dos personas saludan desde el mar al atardecer', w: 1120, h: 1400 },
    },
  ],

  tituloProximas: 'Próximas travesías',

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
        nombre: 'Inmersión Pacífico · Terapia Acuática + certificación de apnea',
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
    titulo: 'Próxima travesía: Pulso Azul 2027',
    boton: {
      texto: 'Preguntar por WhatsApp',
      mensaje: 'Hola Sergio, quiero información sobre Pulso Azul 2027.',
    },
    enlace: { texto: 'Inscripciones abiertas', ruta: '/pulso-azul' },
  },
};

export default travesias;
