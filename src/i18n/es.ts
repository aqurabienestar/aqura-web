// Textos de interfaz en español. El contenido de cada página va en su propio archivo.
const es = {
  meta: {
    tituloSitio: 'AQURA',
    descripcion:
      'Apnea, terapia acuática y bienestar con Sergio Mejía Martínez, AIDA Master Instructor. Pereira, Colombia.',
  },
  nav: {
    apnea: 'Apnea',
    cursosAida: 'Cursos AIDA',
    sesiones: 'Sesiones',
    terapia: 'Terapia Acuática',
    travesias: 'Travesías',
    equipos: 'Equipos',
    bitacora: 'Bitácora',
    contacto: 'Contacto',
    privacidad: 'Privacidad',
  },
  ui: {
    saltarContenido: 'Saltar al contenido',
    inicio: 'AQURA, ir al inicio',
    menuPrincipal: 'Menú principal',
    abrirMenu: 'Abrir menú',
    cerrarMenu: 'Cerrar menú',
    submenuApnea: 'Mostrar opciones de Apnea',
    pestanaNueva: '(se abre en una pestaña nueva)',
    idioma: 'Idioma',
    whatsapp: 'WhatsApp',
    whatsappFlotante: 'Escribir por WhatsApp',
  },
  whatsapp: {
    mensajePorDefecto: 'Hola Sergio, quiero información sobre AQURA.',
  },
  noEncontrada: {
    titulo: 'Esta página no existe',
    texto: 'Puede que el enlace haya cambiado o que la página aún no esté lista.',
    inicio: 'Ir al inicio',
  },
  footer: {
    lema: 'Apnea, terapia acuática y bienestar.',
    ubicacion: 'Pereira, Colombia',
    creador: 'AQURA es creación de',
    masSergio: 'Más sobre Sergio',
    tituloNavegacion: 'Explora',
    tituloContacto: 'Conversemos',
    instagram: 'Instagram',
    derechos: 'Todos los derechos reservados.',
  },
};

export type Diccionario = typeof es;
export default es;
