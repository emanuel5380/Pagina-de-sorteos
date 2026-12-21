// Contenido de la página. Archivo JS puro (sin JSX) porque también lo usa
// vite.config.js para generar el Schema FAQPage en el HTML.

export const features = [
  { icon: 'Shuffle', title: 'Al azar o a elección', text: 'Tú decides cómo vendes: el sistema asigna números aleatorios sin repetir, o le muestras la tabla al comprador para que escoja los suyos. Lo configuras en cada rifa.' },
  { icon: 'Package', title: 'Paquetes de números', plan: 'Desde el Profesional', text: 'Vende combos de 3, 5 o 10 números con precio especial. Funciona con rifas de 2 hasta 6 cifras, según tu plan, y sube el valor de cada compra.' },
  { icon: 'Zap', title: 'Premios instantáneos', plan: 'Plan Empresarial', text: 'Números con premio inmediato y control de probabilidad, para que la venta siga viva mientras llega el sorteo.' },
  { icon: 'Gauge', title: 'Hecho para alto volumen', plan: 'Plan Empresarial', text: 'Miles de órdenes al día sin que la página se caiga ni se repitan números, incluso en rifas de 5 y 6 cifras.' },
  { icon: 'CreditCard', title: 'Pagos en línea', text: 'Pagos por PSE con confirmación automática a través de una pasarela (desde el Profesional), o transferencias a Nequi y Daviplata con comprobante que apruebas en tu panel.' },
  { icon: 'Ticket', title: 'Encuentra al ganador en segundos', text: 'El día del sorteo miras el resultado de la lotería, buscas ese número en tu panel y ves al instante quién lo compró, con su nombre y celular.' },
  { icon: 'Gift', title: 'Premios anticipados', plan: 'Desde el Profesional', text: 'Anuncia premios intermedios con su fecha para mantener vivas las ventas antes del sorteo principal.' },
  { icon: 'BarChart3', title: 'Barra de progreso y urgencia', text: 'Porcentaje vendido en tiempo real, cuenta regresiva y etiquetas tipo "¡Últimos números!" que impulsan la compra.' },
  { icon: 'LayoutDashboard', title: 'Panel administrativo', text: 'Crea rifas, cambia premios, aprueba pagos manuales, exporta ventas a Excel (desde el Profesional) y mira tus reportes desde el celular.' },
  { icon: 'Search', title: 'Consulta de boletas', text: 'Cada comprador revisa sus números con su cédula o celular y recibe la confirmación por correo o WhatsApp.' },
]

export const lotteries = [
  'Lotería de Medellín', 'Lotería de Bogotá', 'Lotería de Boyacá', 'Lotería de Cundinamarca',
  'Lotería del Valle', 'Lotería de Manizales', 'Lotería de Santander', 'Lotería del Tolima',
  'Lotería de la Cruz Roja', 'Lotería del Huila', 'Lotería del Meta', 'Lotería del Quindío',
  'Lotería de Risaralda', 'Lotería del Cauca', 'Extra de Colombia',
]

// price + unit: precio grande; extra: línea de abajo. setupValue / monthlyValue: números para el Schema.
export const plans = [
  {
    name: 'Esencial',
    tag: 'Para empezar',
    price: '$990.000',
    unit: 'implementación',
    extra: '+ $99.000 al mes',
    setupValue: 990000,
    monthlyValue: 99000,
    desc: 'Para riferos que quieren dejar el cuaderno y el chat de WhatsApp.',
    items: [
      'Página de rifas con tu marca y tu dominio',
      'Rifas de hasta 4 cifras, con números al azar o a elección',
      'Números vendidos bloqueados automáticamente (nunca se repiten)',
      'Pagos por Nequi, Daviplata o transferencia, con comprobante y aprobación desde el panel',
      'Consulta de boletas por cédula o teléfono',
      'Panel administrativo para gestionar pedidos',
      'Hosting, seguridad y mantenimiento básico',
    ],
    featured: false,
    cta: 'Quiero el Esencial',
  },
  {
    name: 'Profesional',
    tag: 'Recomendado',
    price: '$3.500.000',
    unit: 'implementación',
    extra: '+ $199.000 al mes',
    setupValue: 3500000,
    monthlyValue: 199000,
    desc: 'Para riferos que ya venden bien y quieren automatizar.',
    items: [
      'Todo lo del Esencial, con diseño personalizado',
      'Te ayudo a conseguir una pasarela que conoce el negocio de las rifas, sin sorpresas ni cuentas congeladas',
      'Integración de pagos con confirmación automática (sujeta a aprobación de la pasarela)',
      'Rifas de hasta 5 cifras',
      'Premios anticipados y paquetes de números',
      'Reportes de ventas y exportación a Excel',
      'Configuración de infraestructura',
      'Capacitación y mantenimiento preventivo',
    ],
    featured: true,
    cta: 'Quiero el Profesional',
  },
  {
    name: 'Empresarial',
    tag: 'Para operaciones grandes',
    price: 'Desde $3.000.000',
    unit: 'al mes',
    extra: 'Implementación cotizada por separado. Infraestructura facturada aparte.',
    monthlyValue: 3000000,
    desc: 'Para operaciones de rifas grandes que no se pueden caer.',
    items: [
      'Todo lo del Profesional',
      'Rifas de 5 y 6 cifras con miles de órdenes diarias',
      'Premios instantáneos con control de probabilidad',
      'Infraestructura dedicada, administrada y monitoreada',
      'Respaldo de pasarela: si una falla, sigues vendiendo',
      'Atención prioritaria de incidentes',
      'Optimización de rendimiento',
      'Desarrollo de mejoras a la medida',
    ],
    footnote: 'El servidor dedicado se cotiza según el volumen de tu operación.',
    featured: false,
    cta: 'Hablemos de tu operación',
  },
]

// Tabla comparativa debajo de los planes: [fila, Esencial, Profesional, Empresarial]
export const compare = [
  ['Tamaño de la rifa', 'Hasta 4 cifras', 'Hasta 5 cifras', '5 y 6 cifras'],
  ['Cómo te pagan', 'Comprobante que apruebas', 'PSE automático', 'PSE automático'],
  ['Pasarela que acepta rifas', '—', 'Te ayudo a conseguirla', 'Con pasarela de respaldo'],
  ['Paquetes y premios anticipados', '—', 'Sí', 'Sí'],
  ['Premios instantáneos', '—', '—', 'Sí'],
  ['Diseño', 'Con tu marca', 'Personalizado', 'Personalizado'],
  ['Servidor', 'Hosting incluido', 'Configurado para tu rifa', 'Dedicado y monitoreado'],
  ['Soporte', 'Mantenimiento básico', 'Mantenimiento preventivo', 'Atención prioritaria'],
]

export const steps = [
  { title: 'Hablamos por WhatsApp', text: 'Me cuentas qué rifas haces, cómo cobras hoy y qué te gustaría automatizar. Te recomiendo el plan que de verdad necesitas.' },
  { title: 'Diseño con tu marca', text: 'Armo tu página con tus colores, logo y premios. Revisas una versión de prueba antes de publicar.' },
  { title: 'Te consigo la pasarela', text: 'Te acompaño en el trámite con una pasarela que acepta rifas, la conecto y pruebo compras reales de principio a fin.' },
  { title: 'Lanzamos y te capacito', text: 'Publico la página en tu dominio, te enseño a usar el panel y quedo disponible para soporte.' },
]

export const faqs = [
  {
    q: '¿Cuánto cuesta una página web para rifas?',
    a: 'Desde $990.000 de implementación más $99.000 mensuales en el plan Esencial. El Profesional cuesta $3.500.000 más $199.000 al mes, y el Empresarial se cotiza según el volumen de tu operación. Los precios están en la sección de planes.',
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
    a: 'En línea, pagos por PSE con confirmación automática mediante una pasarela a tu nombre; es el medio que normalmente aprueban las pasarelas para rifas. Trabajo con una pasarela que conoce el negocio, así tu cuenta se aprueba sabiendo lo que vendes. También puedes recibir transferencias a Nequi, Daviplata o cuenta bancaria con comprobante, que apruebas desde tu panel.',
  },
  {
    q: '¿Cómo se sabe quién ganó la rifa?',
    a: 'En tu rifa anuncias con qué lotería y en qué fecha juega. Ese día miras el resultado oficial, buscas el número ganador en tu panel y ves al instante quién lo compró, con su nombre y celular. No hay que conectar ni configurar nada con la lotería.',
  },
  {
    q: '¿Puedo administrar la página yo mismo?',
    a: 'Claro. Te entrego un panel sencillo donde creas rifas, cambias premios e imágenes, apruebas pagos y descargas reportes de ventas, sin saber programar. Además te capacito en una sesión en vivo.',
  },
  {
    q: '¿Necesito algún permiso para hacer rifas en Colombia?',
    a: 'Sí. Las rifas en Colombia están reguladas: según su alcance debes tramitar autorización ante la alcaldía o ante Coljuegos. Yo me encargo de la parte tecnológica y te oriento para que tu página muestre la información legal que corresponda. Antes de conectar la pasarela te pido la autorización de tu rifa, porque la pasarela también la va a solicitar.',
  },
  {
    q: '¿Y si la pasarela me congela la cuenta?',
    a: 'Muchas pasarelas comerciales tratan las rifas como riesgo alto y congelan la cuenta cuando detectan la actividad. Por eso trabajo con una pasarela que conoce el negocio y aprueba tu cuenta sabiendo lo que vendes. En el plan Empresarial además dejo una pasarela de respaldo: si una falla, sigues vendiendo.',
  },
  {
    q: '¿Qué incluye la mensualidad?',
    a: 'El hosting de tu página, el certificado de seguridad, las copias de seguridad, el soporte y las actualizaciones del sistema. Tu página se mantiene en línea y al día sin que tengas que preocuparte por la parte técnica.',
  },
  {
    q: '¿Aguanta rifas de 5 o 6 cifras?',
    a: 'Sí. El plan Profesional maneja rifas de hasta 5 cifras y el Empresarial rifas de 5 y 6 cifras con miles de órdenes diarias, sobre infraestructura dedicada y monitoreada para que la página no se caiga en los picos de venta.',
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
