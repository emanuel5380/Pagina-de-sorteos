// Contenido de la página. Archivo JS puro (sin JSX) porque también lo usa
// vite.config.js para generar el Schema FAQPage en el HTML.

export const lotteries = [
  'Lotería de Medellín', 'Lotería de Bogotá', 'Lotería de Boyacá', 'Lotería de Cundinamarca',
  'Lotería del Valle', 'Lotería de Manizales', 'Lotería de Santander', 'Lotería del Tolima',
  'Lotería de la Cruz Roja', 'Lotería del Huila', 'Lotería del Meta', 'Lotería del Quindío',
  'Lotería de Risaralda', 'Lotería del Cauca', 'Extra de Colombia',
]

// price + unit: precio grande (mensualidad); extra: línea de abajo. setupValue / monthlyValue: números para el Schema.
export const plans = [
  {
    name: 'Esencial',
    tag: 'Para empezar',
    price: '$199.000',
    unit: 'al mes',
    extra: '+ $990.000 de instalación única',
    setupValue: 990000,
    monthlyValue: 199000,
    desc: 'Para dejar el cuaderno y el chat de WhatsApp, y empezar a vender desde tu propia página.',
    items: [
      'Rifas de 2 y 3 cifras, hasta 1.000 números',
      'Página web personalizada con tu marca',
      'Panel para crear y manejar tus rifas tú mismo',
      'Compradores y pedidos en un solo lugar, con descarga a Excel',
      'Pagos por transferencia, con el comprobante en cada pedido',
      'Las reservas sin pagar se liberan solas',
      'Hosting, base de datos, certificado SSL y copias de seguridad',
      'Actualizaciones y soporte técnico',
    ],
    featured: false,
    cta: 'Quiero empezar',
  },
  {
    name: 'Profesional',
    tag: 'Recomendado',
    price: '$399.000',
    unit: 'al mes',
    extra: '+ $3.500.000 de instalación única',
    setupValue: 3500000,
    monthlyValue: 399000,
    desc: 'Para organizadores que ya venden bien y no quieren revisar pagos uno por uno.',
    items: [
      'Todo lo del Esencial',
      'Rifas de hasta 4 cifras, hasta 10.000 números',
      'Conexión con una pasarela de pagos aliada que acepta rifas',
      'El pago se confirma solo y los números se asignan al instante',
      'Números bendecidos y premios anticipados',
      'Paquetes y promociones de boletas',
      'Estadísticas, reportes y porcentaje vendido de cada rifa',
      'Historial y gestión avanzada de compradores',
      'Meta Pixel para medir tus anuncios',
      'Soporte técnico prioritario',
    ],
    featured: true,
    cta: 'Quiero automatizar mis rifas',
  },
  {
    name: 'Empresarial',
    tag: 'Para operaciones grandes',
    price: 'Desde $4.000.000',
    unit: 'al mes',
    extra: '+ implementación, según cotización',
    monthlyValue: 4000000,
    desc: 'Para grandes organizadores que no se pueden caer en plena venta.',
    items: [
      'Todo lo del Profesional',
      'Rifas de 5 y 6 cifras, hasta 1.000.000 de números',
      'Infraestructura del tamaño de tu operación, que crece contigo',
      'Preparada para campañas de alto tráfico',
      'Monitoreo permanente',
      'Atención de incidentes críticos 24/7',
      'Acompañamiento técnico en cada lanzamiento',
      'Integraciones avanzadas',
      'Mejora continua del rendimiento',
      'Atención personalizada y directa',
    ],
    featured: false,
    cta: 'Hablar con un especialista',
  },
]

// Tabla comparativa debajo de los planes: [fila, Esencial, Profesional, Empresarial]
export const compare = [
  ['Comisión por ventas', '0%', '0%', '0%'],
  ['Números por rifa', 'Hasta 1.000', 'Hasta 10.000', 'Hasta 1.000.000'],
  ['Cómo te pagan', 'Transferencia con comprobante', 'Pasarela, confirmación automática', 'Pasarela, confirmación automática'],
  ['Números bendecidos y paquetes', '—', 'Sí', 'Sí'],
  ['Estadísticas avanzadas y Meta Pixel', '—', 'Sí', 'Sí'],
  ['Servidor', 'Hosting incluido', 'Hosting incluido', 'A la medida y monitoreado'],
  ['Soporte', 'Estándar', 'Prioritario', 'Incidentes críticos 24/7'],
]

export const steps = [
  { title: 'Hablamos por WhatsApp', text: 'Me cuentas qué rifas haces, cómo cobras hoy y qué te gustaría automatizar. Te recomiendo el plan que de verdad necesitas.' },
  { title: 'Diseño con tu marca', text: 'Armo tu página con tus colores, logo y premios. Revisas una versión de prueba antes de publicar.' },
  { title: 'Conecto tus pagos', text: 'En el Esencial dejo listas tus cuentas para recibir transferencias. Desde el Profesional te acompaño en el trámite con una pasarela que acepta rifas y pruebo compras reales.' },
  { title: 'Lanzamos y te capacito', text: 'Publico la página en tu dominio, te enseño a crear tus rifas desde el panel y quedo disponible para soporte.' },
]

export const faqs = [
  {
    q: '¿Cuánto cuesta una página web para rifas?',
    a: 'El plan Esencial cuesta $199.000 al mes más $990.000 de instalación, que se paga una sola vez. El Profesional cuesta $399.000 al mes más $3.500.000 de instalación. El Empresarial va desde $4.000.000 al mes y su implementación se cotiza según tu operación.',
  },
  {
    q: '¿Cobras comisión por cada venta?',
    a: 'No. En todos los planes pagas la instalación y la mensualidad, vendas lo que vendas. Si usas una pasarela, ella sí cobra su propia tarifa por cada pago, y esa tarifa no pasa por mí.',
  },
  {
    q: '¿En cuánto tiempo está lista mi página de rifas?',
    a: 'El plan Esencial queda listo en pocos días hábiles. El Profesional depende también de que la pasarela apruebe tu cuenta, y siempre incluye pruebas de compra reales antes del lanzamiento. El Empresarial toma un poco más porque monto la infraestructura según tu volumen.',
  },
  {
    q: '¿Los números se asignan al azar o el cliente los escoge?',
    a: 'Como prefieras. En modo al azar el comprador solo elige cuántos números quiere y el sistema se los asigna sin repetir apenas se confirma el pago; es el más rápido y el que muchos compradores consideran más transparente. En modo tabla, el comprador ve los números disponibles y escoge los suyos. Puedes usar un modo distinto en cada rifa.',
  },
  {
    q: '¿Qué medios de pago puedo recibir?',
    a: 'Desde el plan Profesional, pagos en línea por PSE con confirmación automática mediante una pasarela a tu nombre; es el medio que normalmente aprueban las pasarelas para rifas. Trabajo con una pasarela que conoce el negocio, así tu cuenta se aprueba sabiendo lo que vendes. En todos los planes puedes recibir transferencias a Nequi, Daviplata o cuenta bancaria con comprobante, que apruebas desde tu panel.',
  },
  {
    q: '¿Cómo se sabe quién ganó la rifa?',
    a: 'En tu rifa anuncias con qué lotería y en qué fecha juega. Ese día miras el resultado oficial, buscas el número ganador en tu panel y ves al instante quién lo compró, con su nombre y celular. No hay que conectar ni configurar nada con la lotería.',
  },
  {
    q: '¿Puedo administrar la página yo mismo?',
    a: 'Claro. Te entrego un panel donde creas una rifa en minutos: pones el título, el premio, los números y el precio, y la publicas. Desde ahí mismo subes las fotos, apruebas pagos y descargas tus compradores en Excel, sin saber programar. Además te capacito en una sesión en vivo.',
  },
  {
    q: '¿Necesito algún permiso para hacer rifas en Colombia?',
    a: 'Sí. Las rifas en Colombia están reguladas: según su alcance debes tramitar autorización ante la alcaldía o ante Coljuegos. Yo me encargo de la parte tecnológica y te oriento para que tu página muestre la información legal que corresponda. Antes de conectar la pasarela te pido la autorización de tu rifa, porque la pasarela también la va a solicitar.',
  },
  {
    q: '¿Y si la pasarela me congela la cuenta?',
    a: 'Muchas pasarelas comerciales tratan las rifas como riesgo alto y congelan la cuenta cuando detectan la actividad. Por eso trabajo con una pasarela que conoce el negocio y aprueba tu cuenta sabiendo lo que vendes.',
  },
  {
    q: '¿Qué incluye la mensualidad?',
    a: 'El hosting de tu página, el certificado de seguridad, las copias de seguridad, el soporte y las actualizaciones del sistema. Tu página se mantiene en línea y al día sin que tengas que preocuparte por la parte técnica.',
  },
  {
    q: '¿Aguanta rifas de 5 o 6 cifras?',
    a: 'Sí. El plan Empresarial maneja rifas de 5 y 6 cifras, hasta un millón de números, sobre infraestructura del tamaño de tu operación y monitoreada para los picos de venta. El Esencial llega a 3 cifras y el Profesional a 4.',
  },
  {
    q: 'Si dejo de pagar, ¿de quién son el dominio y los datos?',
    a: 'Tuyos. El dominio queda registrado a tu nombre y la cuenta de la pasarela también. Si decides irte, te entrego la base de datos de tus compradores y ventas.',
  },
  {
    q: '¿La página aparece en Google?',
    a: 'Sí. Cada página se entrega optimizada para SEO: carga rápida, diseño adaptado a celulares, etiquetas meta, datos estructurados y sitemap, para que tus rifas se puedan encontrar en buscadores y se vean bien al compartirlas en WhatsApp y redes.',
  },
]
