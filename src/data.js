// Contenido de la página. Archivo JS puro (sin JSX) porque también lo usa
// vite.config.js para generar el Schema FAQPage en el HTML.

export const features = [
  { icon: 'Shuffle', title: 'Al azar o a elección', text: 'Tú decides cómo vendes: el sistema asigna números aleatorios sin repetir, o le muestras la tabla al comprador para que escoja los suyos. Lo configuras en cada rifa.' },
  { icon: 'Package', title: 'Paquetes de números', text: 'Vende combos de 3, 5 o 10 números con precio especial. Funciona con rifas de 2, 3 o 4 cifras y sube el valor de cada compra.' },
  { icon: 'CreditCard', title: 'Pagos en línea', text: 'Pagos por PSE con confirmación automática a través de una pasarela, o transferencias a Nequi y Daviplata con comprobante que apruebas en tu panel.' },
  { icon: 'Ticket', title: 'Encuentra al ganador en segundos', text: 'El día del sorteo miras el resultado de la lotería, buscas ese número en tu panel y ves al instante quién lo compró, con su nombre y celular.' },
  { icon: 'Gift', title: 'Premios anticipados', text: 'Anuncia premios intermedios con su fecha para mantener vivas las ventas antes del sorteo principal.' },
  { icon: 'BarChart3', title: 'Barra de progreso y urgencia', text: 'Porcentaje vendido en tiempo real, cuenta regresiva y etiquetas tipo "¡Últimos números!" que impulsan la compra.' },
  { icon: 'LayoutDashboard', title: 'Panel administrativo', text: 'Crea rifas, cambia premios, aprueba pagos manuales, exporta ventas a Excel y mira tus reportes desde el celular.' },
  { icon: 'Search', title: 'Consulta de boletas', text: 'Cada comprador revisa sus números con su cédula o celular y recibe la confirmación por correo o WhatsApp.' },
  { icon: 'Trophy', title: 'Página de ganadores', text: 'Publica resultados y ganadores con foto y video. Es tu mejor prueba de transparencia para vender la próxima rifa.' },
]

export const lotteries = [
  'Lotería de Medellín', 'Lotería de Bogotá', 'Lotería de Boyacá', 'Lotería de Cundinamarca',
  'Lotería del Valle', 'Lotería de Manizales', 'Lotería de Santander', 'Lotería del Tolima',
  'Lotería de la Cruz Roja', 'Lotería del Huila', 'Lotería del Meta', 'Lotería del Quindío',
  'Lotería de Risaralda', 'Lotería del Cauca', 'Extra de Colombia',
]

export const plans = [
  {
    name: 'Pago manual',
    tag: 'Para empezar a vender ya',
    desc: 'El comprador paga por Nequi, Daviplata o transferencia y sube el comprobante. Tú apruebas el pago en tu panel y se asignan sus números.',
    items: [
      'Números al azar o tabla para escoger',
      'Paquetes de 3, 5 o 10 números',
      'Carga de comprobante de pago',
      'Aprobación de pagos desde tu panel',
      'Consulta de boletas por cédula o celular',
      'Búsqueda del ganador por número',
      'Tu dominio, hosting y SSL el primer año',
    ],
    featured: false,
    cta: 'Cotizar pago manual',
  },
  {
    name: 'Pagos automáticos',
    tag: 'El más elegido',
    desc: 'Conecto la pasarela de pagos a tu cuenta. El pago se confirma solo y los números le llegan al comprador al instante.',
    items: [
      'Todo lo del plan de pago manual',
      'Pagos en línea por PSE',
      'Confirmación automática, sin revisar comprobantes',
      'Números enviados al comprador por correo',
      'Acompañamiento en el trámite de la pasarela',
      'Premios anticipados y cuenta regresiva',
      'Reportes de ventas',
    ],
    featured: true,
    cta: 'Cotizar pagos automáticos',
  },
  {
    name: 'A la medida',
    tag: 'Para empresas y equipos',
    desc: 'Para empresas de sorteos, fundaciones o equipos con vendedores que necesitan algo más.',
    items: [
      'Todo lo del plan de pagos automáticos',
      'Varias rifas activas al mismo tiempo',
      'Vendedores con comisiones',
      'Página de ganadores y resultados',
      'Integraciones a la medida (API, CRM)',
      'Soporte prioritario',
    ],
    featured: false,
    cta: 'Hablemos de tu proyecto',
  },
]

export const steps = [
  { title: 'Hablamos por WhatsApp', text: 'Me cuentas qué rifas haces, cómo cobras hoy y qué te gustaría automatizar. Te envío una propuesta clara.' },
  { title: 'Diseño con tu marca', text: 'Armo tu página con tus colores, logo y premios. Revisas una versión de prueba antes de publicar.' },
  { title: 'Conectamos los pagos', text: 'Conectamos la pasarela de pagos, cargamos tu primera rifa y probamos compras reales de principio a fin.' },
  { title: 'Lanzamos y te capacito', text: 'Publicamos en tu dominio, te enseño a usar el panel y quedo disponible para soporte.' },
]

export const faqs = [
  {
    q: '¿Cuánto cuesta una página web para rifas?',
    a: 'Depende de cuántas rifas quieras manejar, si necesitas pagos automáticos y qué funciones adicionales requieras. Escríbeme por WhatsApp y en menos de 24 horas te envío una cotización cerrada, sin costos ocultos.',
  },
  {
    q: '¿En cuánto tiempo está lista mi página de rifas?',
    a: 'El plan de pago manual queda listo en pocos días hábiles. El de pagos automáticos depende también de que la pasarela apruebe tu cuenta, y siempre incluye pruebas de compra reales antes del lanzamiento. Los proyectos a la medida toman un poco más según lo que necesites.',
  },
  {
    q: '¿Los números se asignan al azar o el cliente los escoge?',
    a: 'Como prefieras. En modo al azar el comprador solo elige cuántos números quiere y el sistema se los asigna sin repetir apenas se confirma el pago; es el más rápido y el que muchos compradores consideran más transparente. En modo tabla, el comprador ve los números disponibles y escoge los suyos. Puedes usar un modo distinto en cada rifa.',
  },
  {
    q: '¿Qué medios de pago puedo recibir?',
    a: 'En línea, pagos por PSE con confirmación automática mediante una pasarela a tu nombre; es el medio que normalmente aprueban las pasarelas para rifas. También puedes recibir transferencias a Nequi, Daviplata o cuenta bancaria con comprobante, que apruebas desde tu panel.',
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
    a: 'Sí. Las rifas en Colombia están reguladas: según su alcance debes tramitar autorización ante la alcaldía o ante Coljuegos. Yo me encargo de la parte tecnológica y te oriento para que tu página muestre la información legal que corresponda.',
  },
  {
    q: '¿La página aparece en Google?',
    a: 'Sí. Cada página se entrega optimizada para SEO: carga rápida, diseño adaptado a celulares, etiquetas meta, datos estructurados y sitemap, para que tus rifas se puedan encontrar en buscadores y se vean bien al compartirlas en WhatsApp y redes.',
  },
]
