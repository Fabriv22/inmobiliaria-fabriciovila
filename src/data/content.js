// Todo el contenido editable del sitio vive acá.
// Imágenes: copiá tus archivos a public/img y poné la ruta, por ejemplo '/img/logo.png'.
// Mientras una imagen sea null se muestra un espacio reservado.

export const site = {
  name: 'Fabricio Vila',
  tagline: 'Negocios Inmobiliarios',
  logo: null,
  phone: '(2317) 626577',
  phoneRaw: '2317626577',
  whatsapp: '5492317626577',
  email: 'fabriciovilapropiedades@gmail.com',
  addressLine1: 'Av. Vedia 889',
  addressLine2: '9 de Julio, Buenos Aires',
  addressFull: 'Av. Vedia 889, Nueve de Julio, Buenos Aires',
  hours: ['Lun a vie de 9 a 12:30hs y de 16 a 20hs', 'Sábados de 9 a 12:30hs'],
  hoursLong: 'Lunes a viernes de 9 a 12:30 h y de 16 a 20 h · Sábados de 9 a 12:30 h',
  license: 'Martillero y Corredor Público · Mat. 4167 · CMCPDJ Mercedes (B)',
  footerText:
    'Compra, venta y alquiler de viviendas. Tasaciones fundamentadas, visitas coordinadas y acompañamiento hasta la firma de la escritura.',
  instagram: '#',
  facebook: '#',
}

// Página de contacto y tasación (es una sola): se llega desde el botón "Tasar mi propiedad".
export const TASAR_PATH = '/tasar-mi-propiedad'

export const nav = [
  { to: '/', label: 'Inicio' },
  { to: '/propiedades', label: 'Propiedades' },
  { to: '/nosotros', label: 'Nosotros' },
]

export const home = {
  hero: {
    eyebrow: 'Inmobiliaria en 9 de Julio (B)',
    title: 'Expertos en inmuebles, especialistas en sueños',
    text: 'En un mercado que a menudo resulta incierto, en Fabricio Vila Negocios Inmobiliarios reafirmamos nuestro compromiso con la honestidad y el valor de nuestra palabra. Entendemos que comprar o vender una propiedad es mucho más que un movimiento de dinero; es la base de tu patrimonio y, por ello, merece una atención basada en el respeto y la máxima responsabilidad.',
    image: null,
    card: {
      title: 'Cartera actualizada',
      text: 'Casas, departamentos y terrenos con fotos y planos.',
    },
  },
  featured: { eyebrow: 'Selección del mes', title: 'Propiedades destacadas' },
  about: {
    eyebrow: 'Quiénes somos',
    title: 'Conocemos la zona, y también a quien te va a comprar la casa.',
    text: 'Somos una inmobiliaria local que opera puntualmente en la ciudad y partido de 9 de Julio, aunque extendemos nuestras operaciones en toda la provincia y Ciudad Autónoma de Buenos Aires. Acompañamos a familias en cada decisión: desde la primera visita hasta la entrega de llaves.',
    image: null,
    bullets: [
      'Tasaciones fundamentadas con comparables reales de la zona.',
      'Revisión de documentación y acompañamiento hasta la escritura.',
      'Atención personalizada profesional: siempre serás atendido por un profesional inmobiliario.',
    ],
  },
  // En el video se ve el encabezado "Cómo trabajamos" pero no su contenido: completá los pasos.
  process: {
    eyebrow: 'Cómo trabajamos',
    title: 'Un proceso claro, de la primera visita a la escritura',
    steps: [
      { icon: 'chart', title: 'Tasación', text: 'Visitamos la propiedad y fundamentamos el valor con comparables reales de la zona.' },
      { icon: 'megaphone', title: 'Difusión', text: 'Publicamos con fotos, planos y datos actualizados para llegar a quien realmente busca.' },
      { icon: 'calendar', title: 'Visitas', text: 'Coordinamos personalmente cada visita para que decidas con tranquilidad.' },
      { icon: 'file-check', title: 'Escritura', text: 'Revisamos la documentación y te acompañamos hasta la firma y la entrega de llaves.' },
    ],
  },
  cta: {
    eyebrow: 'Tasación sin cargo',
    title: '¿Querés saber cuánto vale tu propiedad hoy?',
    text: 'Visitamos tu casa, revisamos la documentación y te entregamos un valor de mercado por escrito en 48 horas hábiles.',
  },
}

export const propertiesPage = {
  eyebrow: 'Cartera de propiedades',
  title: 'Propiedades en venta y alquiler',
  text: 'Casas, departamentos, PH y terrenos con fotos, superficies y precios actualizados. Filtrá por operación o tipo para encontrar lo que estás buscando.',
}

export const aboutPage = {
  eyebrow: 'Sobre nosotros',
  title: 'Una inmobiliaria con método y con nombre propio.',
  mission: {
    title: 'Nuestra Misión',
    text: 'Nuestra misión es transformar la experiencia inmobiliaria en un proceso humano, seguro y totalmente transparente. Nos dedicamos a guiar a nuestros clientes en la protección y crecimiento de su patrimonio, brindando un acompañamiento integral que convierta la compra o venta de una propiedad en un paso firme hacia su bienestar y tranquilidad.',
  },
  // El video corta este texto a mitad de oración: revisá y completá.
  vision: {
    title: 'Nuestra Visión',
    text: 'Ser reconocidos como la inmobiliaria referente por su integridad y ética profesional. Aspiramos a liderar el mercado siendo la primera opción para quienes buscan no solo un inmueble, sino un aliado estratégico que acompañe cada decisión con responsabilidad.',
  },
  owner: {
    role: 'Martillero y Corredor Público',
    image: null,
    paragraphs: [
      'Soy Fabricio Vila, Martillero y Corredor Público (Mat. 4167). Acompaño a familias y propietarios de 9 de Julio y de toda la provincia de Buenos Aires en la compra, la venta y el alquiler de sus propiedades, con el mismo criterio en cada operación: información clara, números fundados y respeto por la palabra dada.',
      'Mi trabajo empieza antes de publicar una propiedad y termina recién con la entrega de llaves. Reviso la documentación, fundamento cada tasación con comparables reales de la zona y coordino personalmente las visitas para que cada decisión se tome con la tranquilidad que merece un paso tan importante.',
    ],
    bullets: [
      'Atención personalizada: siempre te atiende un profesional inmobiliario matriculado.',
      'Tasaciones sin cargo, fundamentadas con el mercado real de tu barrio.',
      'Seguridad jurídica y acompañamiento hasta la firma de la escritura.',
    ],
  },
}

export const contactPage = {
  eyebrow: 'Contacto',
  title: 'Hablemos de tu próxima mudanza',
  text: 'Contanos si querés comprar, vender o alquilar. Respondemos todas las consultas dentro del día hábil y coordinamos la visita cuando te quede cómodo.',
  reasons: ['Quiero comprar', 'Quiero vender', 'Quiero alquilar', 'Quiero tasar mi propiedad', 'Otra consulta'],
  privacy: 'Usamos tus datos solo para responder esta consulta. No compartimos tu información con terceros.',
}
