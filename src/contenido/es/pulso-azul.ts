// Pulso Azul 2027 · textos de la página /pulso-azul
// Fuente: BRIEF_pulso-azul.md v2 (2026-12-14). Precios, fechas de pago, cuenta, links y bios
// NO van aquí: están en public/pulso-azul/pulso-azul.data.json.
// [[CONFIRMAR]]: textos provisionales que Sergio y Daniela deben revisar.

const F = '/pulso-azul/fotos/';

const pulsoAzul = {
  meta: {
    titulo: 'Pulso Azul 2027 · Campamento de apnea en San Andrés Isla',
    descripcion:
      'Ocho días de apnea en el Caribe: inmersiones, respiración, apnea estática y buena compañía. 21–28 de mayo de 2027. Facilitan Daniela Zuluaga y Sergio Mejía.',
  },

  hero: {
    etiqueta: 'San Andrés Isla · 21–28 mayo 2027',
    titulo: 'Pulso Azul 2027.',
    frase: 'Escucha tu pulso bajo el agua.',
    texto:
      'Ocho días para aprender, compartir y descubrirte en el agua: inmersiones en el Caribe, respiración, apnea estática y buena compañía.',
    cupo: 'Quiero mi cupo',
    escribir: 'Escríbenos',
    facilitan: 'Facilitan Daniela Zuluaga y Sergio Mejía',
    fotoAlt: 'Dos apneístas bajo la luz del sol en el mar',
  },

  queEs: {
    nombre: 'Qué es',
    titulo: 'El pulso del corazón, el pulso del océano',
    texto:
      'Cuando la cara toca el agua y contenemos la respiración, el corazón baja el ritmo: es el reflejo de inmersión, una memoria antigua del cuerpo. Afuera late otro pulso, el del océano. Pulso Azul es el encuentro de esos dos ritmos: ocho días para respirar, soltar y descender; para jugar, contemplar y conocernos a través de la apnea.',
    puntos: ['Aprender', 'Compartir', 'Descubrirte'],
    nota: 'Es para principiantes y para quienes ya practican. No es un curso de certificación.',
    foto: { src: F + 'que-es.webp', alt: 'Dos personas saludan desde el mar al atardecer', w: 1120, h: 1400 },
    pulso: {
      boton: 'Mantén presionado y contén la respiración',
      soltar: 'Eso que sentiste es el reflejo de inmersión. Imagínalo en el Caribe.',
      auto: 'Respira. Con eso basta por ahora.',
      aviso: 'Hazlo con calma y sin forzar. Es una simulación.',
      etiqueta: 'Escucha tu pulso',
    },
  },

  destino: {
    nombre: 'Destino',
    titulo: 'San Andrés Isla',
    texto:
      'Aguas cristalinas del Caribe colombiano, arrecifes, estatuas sumergidas, un naufragio y profundidades accesibles en apnea. El lugar ideal para empezar o para profundizar.',
    siloeTitulo: 'Siloe Cove',
    // [[CONFIRMAR: una línea sobre Siloe y si la primera inmersión es a pasos de la habitación]]
    siloe:
      'Nos quedamos en Siloe Cove, frente al mar: un lugar tranquilo para descansar entre una práctica y otra, con el agua siempre cerca.',
    fotos: [
      { src: F + 'destino-naufragio.webp', alt: 'Apneísta sobre el naufragio', w: 1200, h: 1200 },
      { src: F + 'destino-estatua.webp', alt: 'Estatua sumergida en San Andrés', w: 1120, h: 1400 },
      { src: F + 'destino-arrecife.webp', alt: 'Apneísta sobre el arrecife con rayos de sol', w: 1120, h: 1400 },
      { src: F + 'destino-amanecer.webp', alt: 'Amanecer en San Andrés', w: 1120, h: 1400 },
    ],
  },

  dias: {
    nombre: 'Los ocho días',
    titulo: 'Una semana como una inmersión',
    texto:
      'Cada día tiene un nombre y una intención. Bajamos poco a poco, subimos a respirar a mitad de semana y volvemos a la luz.',
    // [[CONFIRMAR: itinerario 2027]]
    nota: 'El itinerario puede ajustarse según el clima y el mar.',
    // profundidad: 0 (superficie) a 1 (lo más hondo), para el perfil de inmersión
    items: [
      { n: 1, fecha: 'vie 21', nombre: 'Llegada', intencion: 'Llegar. Dejar la prisa en tierra.', practicas: 'Bienvenida y círculo de intención', fondo: 'arena', profundidad: 0.08, foto: 'dia1-llegada', alt: 'Círculo de respiración junto a la piscina, de noche' },
      { n: 2, fecha: 'sáb 22', nombre: 'Reconocimiento', intencion: 'Conocer el agua y conocerte en ella.', practicas: 'Introducción a la apnea, teoría y práctica, primera inmersión', fondo: 'niebla', profundidad: 0.28, foto: 'dia2-reconocimiento', alt: 'Calentamiento en la playa' },
      { n: 3, fecha: 'dom 23', nombre: 'Confianza', intencion: 'Confiar en el cuerpo, en la línea y en quien te acompaña.', practicas: 'Boya y línea, respiración, compensación', fondo: 'aqua', profundidad: 0.48, foto: 'dia3-confianza', alt: 'Apneístas en la línea, de a dos' },
      { n: 4, fecha: 'lun 24', nombre: 'Calma', intencion: 'El pulso baja. La mente también.', practicas: 'Apnea estática, paddle al atardecer', fondo: 'turquesa', profundidad: 0.68, foto: 'dia4-calma', alt: 'Paddle entre manglares' },
      { n: 5, fecha: 'mar 25', nombre: 'Profundidad', intencion: 'Bajar sin forzar.', practicas: 'Profundización con acompañamiento, recuperación', fondo: 'hondo', profundidad: 1, foto: 'dia5-profundidad', alt: 'Apneísta subiendo por la línea' },
      { n: 6, fecha: 'mié 26', nombre: 'Pausa', intencion: 'Subir a respirar. Jugar.', practicas: 'Inmersión libre en las estatuas, relajación', fondo: 'aqua', profundidad: 0.42, foto: 'dia6-pausa', alt: 'Apneísta nadando libre sobre el arrecife' },
      { n: 7, fecha: 'jue 27', nombre: 'Misterio', intencion: 'Lo desconocido, con calma.', practicas: 'Naufragio y cueva, según el mar', fondo: 'abismo', profundidad: 0.74, foto: 'dia7-misterio', alt: 'Apneísta en la entrada de una cueva' },
      // [[CONFIRMAR: noche de la cena de cierre]]
      { n: 8, fecha: 'vie 28', nombre: 'Despedida', intencion: 'Volver a la luz con algo nuevo.', practicas: 'Círculo de cierre y regreso. La cena de cierre es la última noche juntos.', fondo: 'coral', profundidad: 0.04, foto: 'dia8-despedida', alt: 'Atardecer sobre el mar' },
    ],
  },

  vivir: {
    nombre: 'Qué vas a vivir',
    titulo: 'Qué vas a vivir',
    items: [
      { icono: 'ola', texto: 'Sesiones de apnea en el mar: estatuas, naufragio y cueva' },
      { icono: 'calma', texto: 'Apnea estática en aguas tranquilas' },
      { icono: 'respira', texto: 'Talleres de respiración, relajación y compensación' },
      { icono: 'sol', texto: 'Paddle al atardecer' },
      { icono: 'camara', texto: 'Registro de foto y video bajo el agua' },
      { icono: 'regalo', texto: 'Kit Pulso Azul y cena de cierre' },
    ],
    banda: { src: F + 'compartir-circulo.webp', alt: 'Grupo de apneístas en círculo alrededor de la boya, visto desde abajo', w: 1600, h: 1200 },
  },

  incluye: {
    tituloIncluye: 'Incluye',
    incluye: [
      'Hospedaje compartido en el bungalow de Siloe Cove (7 noches) con desayuno',
      'Almuerzos durante el campamento',
      'Sesiones en el mar y en aguas tranquilas',
      'Talleres',
      'Paddle al atardecer',
      'Transporte interno entre prácticas',
      'Seguro de asistencia en viaje',
      'Acompañamiento y seguridad',
      'Registro de foto y video',
      'Kit Pulso Azul',
      'Cena de cierre',
    ],
    tituloNo: 'No incluye',
    noIncluye: [
      'Tiquetes aéreos',
      'Tarjeta de turismo de San Andrés',
      'Traslados aeropuerto–alojamiento–aeropuerto',
      'Cenas (excepto la de cierre)',
      'Almuerzo del día de llegada y del día de salida',
      'Equipo personal',
      'Habitación privada (suplemento, ver hospedaje)',
    ],
    foto: { src: F + 'incluye-almuerzo.webp', alt: 'Almuerzo en grupo en Siloe Cove', w: 1400, h: 1050 },
  },

  facilitan: {
    nombre: 'Facilitan',
    etiqueta: 'Facilitan',
    frase: 'Dos formas de vivir el agua, un mismo pulso.',
    banda: { src: F + 'facilitan-juntos.webp', alt: 'Daniela y Sergio sonríen en el mar al atardecer', w: 1800, h: 1013 },
    alts: {
      'Daniela Zuluaga': 'Daniela Zuluaga descansando en la boya',
      'Sergio Mejía': 'Sergio Mejía en la línea de profundidad',
    } as Record<string, string>,
  },

  precio: {
    nombre: 'Precio',
    titulo: 'Precio y pagos',
    ahora: 'Ahora',
    nota: 'Tu precio se congela al pagar el depósito.',
    exalumno: '¿Estuviste en 2026? Tienes precio de lanzamiento todo el año.',
    comoPagasTitulo: 'Cómo pagas',
    tablaDeposito: 'Depósito',
    tablaBold: 'Con Bold',
    filasDeposito: {
      lanzamiento: 'Lanzamiento',
      preventa: 'Preventa (hasta el {segundaCuota})',
      preventaDesde16Marzo: 'Preventa (desde el {despuesSegunda})',
      regular: 'Regular',
    },
    formasTitulo: 'Formas de pago',
    copiar: 'Copiar número de cuenta',
    copiado: '¡Copiado!',
    depositoBold: 'Depósito con Bold:',
    pagarBold: 'Pagar con Bold',
    comprobante: 'Envía tu comprobante por WhatsApp a Daniela.',
    comprobanteBoton: 'Enviar comprobante',
  },

  hospedaje: {
    nombre: 'Hospedaje',
    titulo: 'Dormir cerca del mar, convivir en grupo',
    texto:
      'Nos quedamos en el bungalow de Siloe Cove, compartido y mixto. Convivir y cuidarnos como grupo es parte de la experiencia.',
    parejaTitulo: '¿Vienes en pareja?',
    foto: { src: F + 'hospedaje-siloe.webp', alt: 'Piscina y jardín de Siloe Cove', w: 1120, h: 1400 },
  },

  requisitos: {
    nombre: 'Requisitos',
    titulo: 'Requisitos y recomendaciones',
    bloques: [
      {
        titulo: 'Requisitos',
        texto:
          'Mayores de 18 años, o de 14 a 17 con autorización firmada de madre, padre o acudiente. Saber nadar y sentirte a gusto en el agua. Llenar la declaración médica (te la enviamos al inscribirte). Si tienes una condición de salud, cuéntanos en el formulario.',
      },
      {
        titulo: 'No es certificación',
        texto:
          'Es un espacio para aprender y disfrutar la apnea sin la presión de un examen. Si quieres certificarte (AIDA 1–4), lo organizamos aparte.',
      },
      {
        titulo: 'Lleva',
        texto:
          'Máscara, snorkel y aletas (si no tienes, te orientamos), traje de neopreno o lycra, protector solar amigable con el arrecife y botella reutilizable.',
      },
    ],
  },

  cancelacion: {
    nombre: 'Cancelación',
    titulo: 'Política de cancelación',
    intro:
      'Sabemos que los planes cambian. Por eso tu cupo siempre se puede ceder, y mientras más temprano nos avises, más te devolvemos.',
    siCancelasTitulo: 'Si cancelas tú',
    siCancelas: [
      { cuando: 'Hasta el 21 de marzo de 2027', aclaracion: 'más de 60 días antes', texto: 'Te devolvemos todo lo que hayas pagado, menos el depósito. Si prefieres, guardamos el 100 % como crédito para Pulso Azul 2028.' },
      { cuando: 'Del 22 de marzo al 21 de abril', aclaracion: 'entre 60 y 30 días antes', texto: 'Te devolvemos el 50 % de lo pagado, sin contar el depósito, o guardamos el 100 % como crédito para Pulso Azul 2028.' },
      { cuando: 'Desde el 22 de abril', aclaracion: 'menos de 30 días antes', texto: 'No hay devolución ni crédito, porque el hospedaje y la logística ya están pagados. Puedes ceder tu cupo.' },
    ],
    ceder: { titulo: 'Ceder tu cupo', texto: 'Puedes pasárselo a otra persona sin costo hasta 7 días antes del campamento. Solo necesitamos sus datos y su formulario de inscripción.' },
    mas: [
      { titulo: 'Si cancelamos nosotros', texto: 'Si no llegamos al mínimo de 6 personas al 21 de marzo, o si por seguridad no podemos hacer el campamento, te devolvemos el 100 % de lo pagado.' },
      { titulo: 'Fuerza mayor', texto: 'Si cierran vuelos o la isla, o hay una emergencia sanitaria o de orden público, reprogramamos el campamento o te damos el 100 % como crédito.' },
      { titulo: 'Salud', texto: 'Si una razón médica te impide venir y nos envías el certificado antes del campamento, guardamos el 100 % de lo pagado como crédito para Pulso Azul 2028.' },
      { titulo: 'El mar manda', texto: 'Si las condiciones no son seguras, cambiamos el plan del día (piscina, estática, talleres, otro sitio). Estos cambios no dan lugar a devolución: tu seguridad va primero.' },
      { titulo: 'Llegadas tarde, salidas antes o no presentarse', texto: 'No tienen devolución.' },
      { titulo: 'Cómo devolvemos', texto: 'Por el mismo medio de pago, en máximo 15 días hábiles. Las comisiones bancarias o de la pasarela no son reembolsables.' },
      { titulo: 'Seguro de viaje', texto: 'Te recomendamos un seguro de viaje con cobertura de cancelación: el seguro incluido es de asistencia durante el campamento.' },
    ],
    masResumen: 'Más condiciones',
    acepta: 'Al pagar tu depósito aceptas estas condiciones.',
  },

  inscripcion: {
    nombre: 'Inscripción',
    titulo: 'Inscríbete',
    intro: 'Te toma unos minutos. Al enviarlo verás tu precio, tu depósito y cómo pagar.',
    enviar: 'Enviar inscripción',
    enviando: 'Enviando…',
    privacidad: 'Usamos tus datos solo para organizar el campamento. Nunca los vendemos.',
    obligatorio: 'Obligatorio',
    errores: {
      requerido: 'Este campo es obligatorio.',
      correo: 'Escribe un correo válido, por ejemplo nombre@correo.com.',
      telefono: 'Escribe un número con indicativo, por ejemplo +57 300 000 0000.',
      fecha: 'Escribe una fecha válida.',
      menor14: 'Pulso Azul es para personas de 14 años o más.',
      casilla: 'Necesitamos que marques esta casilla para continuar.',
      revisa: 'Revisa los campos marcados.',
      red: 'No pudimos enviar tu inscripción. Revisa tu conexión o escríbenos por WhatsApp.',
    },
    completo: { titulo: 'Cupos completos', texto: 'Únete a la lista de espera.', boton: 'Lista de espera por WhatsApp' },
    confirmacion: {
      titulo: '¡Listo, {nombre}! Tu lugar en Pulso Azul está apartado.',
      precio: 'Tu precio:',
      separar: 'Para separar tu cupo:',
      segunda: 'Segunda cuota:',
      saldo: 'Saldo:',
      antesDe: 'antes del',
      boldTexto: 'Tu depósito con Bold (incluye el 5 %):',
      transferencia: 'Transfiere a esta cuenta:',
      comprobante: 'Envía tu comprobante a Daniela',
      correo: 'Te enviamos todo esto a tu correo. El precio se congela al pagar el depósito.',
      menor: 'Te enviamos por WhatsApp el formato de autorización para que lo firme tu acudiente.',
      error: 'Escríbenos por WhatsApp',
    },
    campos: {
      nombre: 'Nombre completo',
      tipoDocumento: 'Tipo de documento',
      tiposDocumento: ['Cédula', 'Pasaporte', 'Cédula de extranjería'],
      documento: 'Número de documento (para el seguro)',
      fechaNacimiento: 'Fecha de nacimiento',
      acudienteNombre: 'Nombre de madre, padre o acudiente',
      acudienteTelefono: 'Teléfono del acudiente',
      acudienteAviso: 'Como tendrás menos de 18 años en el campamento, necesitamos los datos de tu acudiente.',
      pais: 'País',
      ciudad: 'Ciudad',
      whatsapp: 'WhatsApp con indicativo',
      correo: 'Correo',
      instagram: 'Instagram',
      experiencia: 'Experiencia en apnea',
      experiencias: ['Nunca he hecho apnea', 'He practicado algo', 'Tengo certificación'],
      certificacion: '¿Cuál certificación y nivel?',
      natacion: '¿Cómo te sientes nadando?',
      nataciones: ['Nado con comodidad', 'Nado, pero me cuesta'],
      salud: '¿Alguna condición de salud, lesión o medicamento que debamos saber?',
      emergenciaNombre: 'Contacto de emergencia: nombre',
      emergenciaTelefono: 'Contacto de emergencia: teléfono',
      talla: 'Talla de camiseta para tu kit',
      tallas: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      alimentacion: 'Alimentación',
      alimentaciones: ['Sin restricciones', 'Vegetariana', 'Vegana', 'Otra (detalla en salud)'],
      hospedaje: 'Hospedaje',
      // Valores exactos que compara el script
      hospedajes: ['Bungalow compartido', 'Habitación privada en pareja: doble', 'Habitación privada en pareja: Mangle o Palmas'],
      pareja: 'Nombre de tu pareja',
      medioPago: '¿Cómo vas a pagar?',
      mediosPago: ['Transferencia (Colombia)', 'Link Bold (tarjeta o PSE)'],
      exalumno: 'Estuve en el campamento 2026',
      comoSeEntero: '¿Cómo te enteraste?',
      comoSeEnteroOpciones: ['Instagram', 'Anuncio', 'Una amistad', 'WhatsApp', 'Otro'],
      elige: 'Elige una opción',
      aceptaPolitica: ['Leí y acepto la ', 'política de cancelación', '.'],
      autorizaDatos: ['Autorizo el tratamiento de mis datos personales para la organización del campamento, según la ', 'política de privacidad de AQURA', '.'],
    },
    grupos: ['Tus datos', 'Contacto', 'En el agua', 'Tu estadía', 'Pago y autorizaciones'],
  },

  preguntas: {
    nombre: 'Preguntas',
    titulo: 'Preguntas frecuentes',
    items: [
      { pregunta: '¿Necesito experiencia?', respuesta: 'No. Pulso Azul es para principiantes y para quienes ya practican: cada persona avanza a su ritmo.' },
      { pregunta: '¿Es una certificación?', respuesta: 'No. Si quieres certificarte, lo organizamos aparte.' },
      { pregunta: '¿Qué pasa si no nado muy bien?', respuesta: 'Necesitas saber nadar y sentirte a gusto en el agua. Si tienes dudas, escríbenos y lo conversamos.' },
      { pregunta: '¿Puedo ir sin compañía?', respuesta: 'Claro. La mayoría llega así y se va con un grupo.' },
      { pregunta: '¿Pueden ir menores de edad?', respuesta: 'Sí, de 14 a 17 años, con autorización firmada de madre, padre o acudiente.' },
      { pregunta: '¿El hospedaje es compartido?', respuesta: 'Sí, compartido y mixto, en el bungalow de Siloe Cove. Si vienes en pareja, puedes pedir habitación privada con suplemento.' },
      { pregunta: '¿Qué equipo necesito?', respuesta: 'Máscara, snorkel, aletas y traje. Si no tienes, te orientamos.' },
      { pregunta: '¿Cómo llego a San Andrés?', respuesta: 'En avión desde las principales ciudades de Colombia. La tarjeta de turismo se paga al viajar. Los traslados al aeropuerto no están incluidos.' },
      { pregunta: '¿Qué pasa si el mar no está bueno?', respuesta: 'Cambiamos el plan del día. Tu seguridad va primero.' },
      { pregunta: '¿Es lo mismo que el buceo libre?', respuesta: 'Sí. Apnea, buceo libre y freediving son nombres para la misma práctica: descender con una sola respiración.' },
      { pregunta: '¿Y si tengo que cancelar?', respuesta: 'Revisa la política de cancelación: siempre puedes ceder tu cupo.' },
    ],
  },

  cierre: {
    nombre: 'Cierre',
    frase: 'Nos vemos bajo la superficie.',
    // [[CONFIRMAR con Sergio y Daniela]]
    travesia: ['Pulso Azul es una ', 'travesía de AQURA', '.'],
    foto: { src: F + 'cierre.webp', alt: 'Apneísta en el azul profundo bajo los rayos del sol', w: 1200, h: 1600 },
  },

  profundimetro: 'Profundidad',
};

export default pulsoAzul;
export type ContenidoPulsoAzul = typeof pulsoAzul;
