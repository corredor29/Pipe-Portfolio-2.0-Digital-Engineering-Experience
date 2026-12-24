import type { Project } from '../types/project.types';
// Textos de la auditoría del código y del historial de git (diciembre de 2026).
export const projects: readonly Project[] = [
  {
    id: 'kodetto',
    slug: 'kodetto-ai',
    name: {
      es: 'Kodetto.Ai',
      en: 'Kodetto.Ai',
    },
    title: 'Kodetto|.Ai',
    tier: 'lead',
    view: 'screens',
    what: {
      es: 'Software empresarial e inteligencia artificial, con una identidad de producto propia.',
      en: 'Business software and artificial intelligence, with a distinct product identity.',
    },
    fact: null,
    role: {
      es: 'Desarrollador Full Stack y CTO',
      en: 'Full Stack Developer & CTO',
    },
    architecture: {
      es: 'Frontend React y TypeScript; backend C# y .NET con PostgreSQL.',
      en: 'React and TypeScript frontend; C# and .NET backend with PostgreSQL.',
    },
    technologies: ['C#', '.NET', 'PostgreSQL', 'React', 'TypeScript'],
    shots: [
      {
        src: 'kodetto-web',
        label: {
          es: 'Web pública',
          en: 'Public site',
        },
        alt: {
          es: 'Portada de Kodetto con el lema Tu idea, convertida en software',
          en: 'Kodetto home page with the slogan Tu idea, convertida en software',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'kodetto-academia',
        label: {
          es: 'Academia',
          en: 'Academy',
        },
        alt: {
          es: 'Academia de Kodetto con cursos y webinars',
          en: 'Kodetto academy with courses and webinars',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'kodetto-web-movil',
        label: null,
        alt: {
          es: 'La web de Kodetto en el teléfono',
          en: 'The Kodetto website on a phone',
        },
        width: 780,
        height: 1688,
        phone: true,
      },
    ],
    links: [
      {
        label: {
          es: 'Visitar kodetto.com',
          en: 'Visit kodetto.com',
        },
        url: 'https://kodetto.com',
      },
    ],
    seo: {
      es: {
        title: 'Kodetto.Ai',
        description:
          'Software empresarial e inteligencia artificial, con una identidad de producto propia.',
      },
      en: {
        title: 'Kodetto.Ai',
        description:
          'Business software and artificial intelligence, with a distinct product identity.',
      },
    },
  },
  {
    id: 'smart',
    slug: 'smartinventory',
    name: {
      es: 'SmartInventory',
      en: 'SmartInventory',
    },
    title: 'Smart|//|Inventory',
    tier: 'world',
    view: 'screens',
    what: {
      es: 'Inventario, tienda y un chat que también vende.',
      en: 'Inventory, storefront and a chat that also sells.',
    },
    fact: {
      es: 'Cada venta revisa el stock, lo descuenta y factura en una sola transacción.',
      en: 'Every sale checks stock, deducts it and issues the invoice in a single transaction.',
    },
    role: {
      es: 'En equipo. Hice casi todo el backend y el bot de Python.',
      en: 'Team project. I built almost all of the backend and the Python bot.',
    },
    architecture: {
      es: 'El frontend consume la API .NET; la API se comunica con el agente FastAPI/Python. El agente usa LangGraph y herramientas HTTP hacia el backend.',
      en: 'The frontend consumes the .NET API; the API communicates with the FastAPI/Python agent. The agent uses LangGraph and HTTP tools that call the backend.',
    },
    technologies: [
      'C#',
      '.NET',
      'PostgreSQL',
      'React',
      'Python',
      'LangGraph',
      'n8n',
    ],
    shots: [
      {
        src: 'smart-tienda',
        label: {
          es: 'Tienda',
          en: 'Store',
        },
        alt: {
          es: 'Portada de la tienda de SmartInventory con el lema Equipa tu base',
          en: 'SmartInventory store front page with the slogan Equipa tu base',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'smart-catalogo',
        label: {
          es: 'Catálogo',
          en: 'Catalogue',
        },
        alt: {
          es: 'Catálogo de portátiles, teclados y monitores con su stock',
          en: 'Catalogue of laptops, keyboards and monitors with their stock',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'smart-panel',
        label: {
          es: 'Panel',
          en: 'Dashboard',
        },
        alt: {
          es: 'Panel con ventas semanales y ventas por categoría',
          en: 'Dashboard with weekly sales and sales by category',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'smart-chat',
        label: {
          es: 'Asesor en vivo',
          en: 'Live agent',
        },
        alt: {
          es: 'Conversación entre una clienta, el bot y un asesor',
          en: 'Conversation between a customer, the bot and an agent',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'smart-movil',
        label: null,
        alt: {
          es: 'La tienda en el teléfono',
          en: 'The store on a phone',
        },
        width: 780,
        height: 1688,
        phone: true,
      },
    ],
    links: [
      {
        label: {
          es: 'Backend',
          en: 'Backend',
        },
        url: 'https://github.com/corredor29/SmartInventoryAPI',
      },
      {
        label: {
          es: 'Frontend',
          en: 'Frontend',
        },
        url: 'https://github.com/corredor29/smartinventory-frontend',
      },
      {
        label: {
          es: 'Bot',
          en: 'Bot',
        },
        url: 'https://github.com/corredor29/smartinventory-chatbot',
      },
    ],
    seo: {
      es: {
        title: 'SmartInventory',
        description: 'Inventario, tienda y un chat que también vende.',
      },
      en: {
        title: 'SmartInventory',
        description: 'Inventory, storefront and a chat that also sells.',
      },
    },
  },
  {
    id: 'jarvis',
    slug: 'jarvis',
    name: {
      es: 'Jarvis',
      en: 'Jarvis',
    },
    title: 'Jarvis',
    tier: 'world',
    view: 'terminal',
    what: {
      es: 'Un asistente de consola que edita código C#.',
      en: 'A console assistant that edits C# code.',
    },
    fact: {
      es: 'Compila cada cambio y pregunta antes de aplicarlo. Si no compila, intenta repararlo hasta dos veces.',
      en: 'It compiles every change and asks before applying it. If the build fails, it tries to repair it up to twice.',
    },
    role: {
      es: 'Proyecto individual.',
      en: 'Solo project.',
    },
    architecture: null,
    technologies: ['C#', '.NET'],
    shots: [],
    links: [
      {
        label: {
          es: 'Ver código',
          en: 'View code',
        },
        url: 'https://github.com/corredor29/Jarvis',
      },
    ],
    seo: {
      es: {
        title: 'Jarvis',
        description: 'Un asistente de consola que edita código C#.',
      },
      en: {
        title: 'Jarvis',
        description: 'A console assistant that edits C# code.',
      },
    },
  },
  {
    id: 'nexus',
    slug: 'nexusodonto',
    name: {
      es: 'NexusOdonto',
      en: 'NexusOdonto',
    },
    title: 'NexusOdonto',
    tier: 'world',
    view: 'screens',
    what: {
      es: 'Una clínica dental con citas, historias clínicas y un bot de WhatsApp.',
      en: 'A dental clinic with appointments, medical records and a WhatsApp bot.',
    },
    fact: {
      es: 'Si tu odontólogo no está libre, la agenda asigna a otro que sí lo esté.',
      en: 'If your dentist is not free, the schedule assigns another one who is.',
    },
    role: {
      es: 'Lideré el proyecto, en equipo. Hice las citas, el odontograma y gran parte del bot.',
      en: 'I led this team project and built the appointments, the dental chart and much of the bot.',
    },
    architecture: {
      es: 'Frontend React y backend .NET con EF Core y proveedor Oracle.',
      en: 'React frontend and .NET backend with EF Core and the Oracle provider.',
    },
    technologies: ['C#', '.NET', 'Oracle', 'React', 'Python', 'LangGraph'],
    shots: [
      {
        src: 'nexus-odontograma',
        label: {
          es: 'Odontograma',
          en: 'Dental chart',
        },
        alt: {
          es: 'Odontograma interactivo con piezas marcadas por diagnóstico',
          en: 'Interactive dental chart with teeth marked by diagnosis',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'nexus-agenda',
        label: {
          es: 'Agenda',
          en: 'Schedule',
        },
        alt: {
          es: 'Agenda del día dividida por odontólogo',
          en: "The day's schedule split by dentist",
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'nexus-chat',
        label: {
          es: 'WhatsApp',
          en: 'WhatsApp',
        },
        alt: {
          es: 'Atención de WhatsApp donde el bot agenda una limpieza',
          en: 'WhatsApp conversation where the bot books a cleaning',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'nexus-panel',
        label: {
          es: 'Panel',
          en: 'Dashboard',
        },
        alt: {
          es: 'Panel clínico con las citas de hoy',
          en: "Clinic dashboard with today's appointments",
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'nexus-movil',
        label: null,
        alt: {
          es: 'La portada de NexusOdonto en el teléfono',
          en: 'The NexusOdonto home page on a phone',
        },
        width: 780,
        height: 1688,
        phone: true,
      },
    ],
    links: [
      {
        label: {
          es: 'Backend',
          en: 'Backend',
        },
        url: 'https://github.com/NexusOdonto/NexusOdontoBackend_Api',
      },
      {
        label: {
          es: 'Frontend',
          en: 'Frontend',
        },
        url: 'https://github.com/NexusOdonto/NexusOdontoFrontend',
      },
      {
        label: {
          es: 'Bot',
          en: 'Bot',
        },
        url: 'https://github.com/NexusOdonto/NexusOdonto_ChatBot_AI',
      },
    ],
    seo: {
      es: {
        title: 'NexusOdonto',
        description:
          'Una clínica dental con citas, historias clínicas y un bot de WhatsApp.',
      },
      en: {
        title: 'NexusOdonto',
        description:
          'A dental clinic with appointments, medical records and a WhatsApp bot.',
      },
    },
  },
  {
    id: 'zentra',
    slug: 'zentra',
    name: {
      es: 'Zentra',
      en: 'Zentra',
    },
    title: 'Ze|n|tra',
    tier: 'world',
    view: 'phones',
    what: {
      es: 'Tu plata en sobres: una app Android que funciona sin internet.',
      en: 'Your money in envelopes: an Android app that works offline.',
    },
    fact: {
      es: 'Calcula cuánto puedes gastar hoy, y ese tope no se mueve durante el día.',
      en: 'It works out how much you can spend today, and that limit stays put all day.',
    },
    role: {
      es: 'Proyecto individual, en desarrollo. Para Android 8 o posterior.',
      en: 'Solo project, in development. For Android 8 or later.',
    },
    architecture: {
      es: 'Todo corre en el teléfono: la interfaz en React usa un motor local en TypeScript, que guarda en SQLite mediante un plugin en Kotlin. La app no pide permiso de internet. La primera versión usaba una API en ASP.NET Core con PostgreSQL.',
      en: 'Everything runs on the phone: the React interface uses a local TypeScript engine that saves to SQLite through a Kotlin plugin. The app does not ask for internet permission. The first version used an ASP.NET Core API with PostgreSQL.',
    },
    technologies: [
      'Kotlin',
      'SQLite',
      'Capacitor',
      'React',
      'TypeScript',
      'Tailwind',
    ],
    shots: [
      {
        src: 'zentra-presupuesto',
        label: {
          es: 'Presupuesto',
          en: 'Budget',
        },
        alt: {
          es: 'Presupuesto del mes repartido en sobres de colores',
          en: 'Monthly budget split into coloured envelopes',
        },
        width: 780,
        height: 1688,
        phone: true,
      },
      {
        src: 'zentra-hoy',
        label: {
          es: 'Tope de hoy',
          en: "Today's limit",
        },
        alt: {
          es: 'Pantalla de inicio con lo que queda para gastar hoy',
          en: 'Home screen with what is left to spend today',
        },
        width: 780,
        height: 1688,
        phone: true,
      },
      {
        src: 'zentra-compra',
        label: {
          es: 'Contado o cuotas',
          en: 'Cash or instalments',
        },
        alt: {
          es: 'Simulador que compara pagar de contado o a cuotas',
          en: 'Simulator comparing paying in full or in instalments',
        },
        width: 780,
        height: 1688,
        phone: true,
      },
    ],
    links: [
      {
        label: { es: 'Descargar APK', en: 'Download APK' },
        url: '/descargas/zentra-0.2.0.apk',
      },
      {
        label: {
          es: 'Ver código',
          en: 'View code',
        },
        url: 'https://github.com/corredor29/zentra',
      },
    ],
    seo: {
      es: {
        title: 'Zentra',
        description:
          'Tu plata en sobres: una app Android que funciona sin internet.',
      },
      en: {
        title: 'Zentra',
        description:
          'Your money in envelopes: an Android app that works offline.',
      },
    },
  },
  {
    id: 'auto',
    slug: 'autotaller-manager',
    name: {
      es: 'AutoTaller',
      en: 'AutoTaller',
    },
    title: 'AutoTaller',
    tier: 'world',
    view: 'screens',
    what: {
      es: 'Un taller mecánico completo: citas, órdenes, repuestos y facturas.',
      en: 'A complete auto repair shop: appointments, work orders, parts and invoices.',
    },
    fact: {
      es: 'Un vehículo no puede tener dos órdenes activas, ni un mecánico dos trabajos a la misma hora.',
      en: 'A vehicle cannot have two active orders, nor a mechanic two jobs at the same time.',
    },
    role: {
      es: 'Entre dos. Hice casi todo el dominio y el frontend.',
      en: 'Built by two. I wrote almost all of the domain and the frontend.',
    },
    architecture: {
      es: 'API, Application, Domain e Infrastructure. API depende de Application e Infrastructure; Application depende de Domain e Infrastructure implementa los contratos de persistencia.',
      en: 'API, Application, Domain and Infrastructure. API depends on Application and Infrastructure; Application depends on Domain and Infrastructure implements persistence contracts.',
    },
    technologies: ['C#', '.NET', 'EF Core', 'PostgreSQL', 'JavaScript'],
    shots: [
      {
        src: 'auto-panel',
        label: {
          es: 'Panel',
          en: 'Dashboard',
        },
        alt: {
          es: 'Panel del taller con órdenes por estado',
          en: 'Workshop dashboard with orders by status',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'auto-ordenes',
        label: {
          es: 'Órdenes',
          en: 'Orders',
        },
        alt: {
          es: 'Lista de órdenes de servicio con mecánico y estado',
          en: 'List of work orders with mechanic and status',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'auto-citas',
        label: {
          es: 'Citas',
          en: 'Appointments',
        },
        alt: {
          es: 'Lista de citas del taller',
          en: 'List of workshop appointments',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
    ],
    links: [
      {
        label: {
          es: 'Backend',
          en: 'Backend',
        },
        url: 'https://github.com/corredor29/AutoTallerManager_ProyectNET',
      },
      {
        label: {
          es: 'Frontend',
          en: 'Frontend',
        },
        url: 'https://github.com/corredor29/Proyect.net-Front',
      },
    ],
    seo: {
      es: {
        title: 'AutoTaller',
        description:
          'Un taller mecánico completo: citas, órdenes, repuestos y facturas.',
      },
      en: {
        title: 'AutoTaller',
        description:
          'A complete auto repair shop: appointments, work orders, parts and invoices.',
      },
    },
  },
  {
    id: 'pingpong',
    slug: 'pingpongpage',
    name: {
      es: 'PingPongPage',
      en: 'PingPongPage',
    },
    title: 'Ping|Pong|Page',
    tier: 'world',
    view: 'screens',
    what: {
      es: 'Torneos de tenis de mesa, de la inscripción a la final.',
      en: 'Table tennis tournaments, from sign-up to the final.',
    },
    fact: {
      es: 'Ya llevó un torneo completo: 18 jugadores y 164 partidos.',
      en: 'It has already run a full tournament: 18 players and 164 matches.',
    },
    role: {
      es: 'En equipo. Hice la transmisión en vivo con WebRTC, su chat y la administración del torneo.',
      en: 'Team project. I built the WebRTC live stream, its chat and the tournament administration.',
    },
    architecture: null,
    technologies: ['Vue', 'TypeScript', 'Firebase', 'Tailwind'],
    shots: [
      {
        src: 'pingpong-posiciones',
        label: {
          es: 'Posiciones',
          en: 'Standings',
        },
        alt: {
          es: 'Tabla de posiciones con victorias, sets, mallas y puntos de cada jugador',
          en: 'Standings with wins, sets, net balls and points for each player',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'pingpong-llaves',
        label: {
          es: 'Eliminatorias',
          en: 'Knockouts',
        },
        alt: {
          es: 'Cuadro de eliminatorias, del play-in a la gran final',
          en: 'Knockout bracket, from the play-in to the grand final',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'pingpong-final',
        label: {
          es: 'Camino a la final',
          en: 'Road to the final',
        },
        alt: {
          es: 'Resultados recientes y avance de las eliminatorias',
          en: 'Recent results and knockout progress',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'pingpong-admin',
        label: {
          es: 'Administración',
          en: 'Admin',
        },
        alt: {
          es: 'Panel para crear torneos y activar la transmisión en vivo',
          en: 'Panel to create tournaments and turn on the live stream',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'pingpong-tabla-movil',
        label: null,
        alt: {
          es: 'La tabla de posiciones en el teléfono',
          en: 'The standings on a phone',
        },
        width: 780,
        height: 1688,
        phone: true,
      },
    ],
    links: [
      {
        label: {
          es: 'Abrir SpinApp',
          en: 'Open SpinApp',
        },
        url: 'https://spinapptorneo.web.app',
      },
      {
        label: {
          es: 'Ver código',
          en: 'View code',
        },
        url: 'https://github.com/Juan-Tapias/PingPongPage',
      },
    ],
    seo: {
      es: {
        title: 'PingPongPage',
        description: 'Torneos de tenis de mesa, de la inscripción a la final.',
      },
      en: {
        title: 'PingPongPage',
        description: 'Table tennis tournaments, from sign-up to the final.',
      },
    },
  },
  {
    id: 'hotel',
    slug: 'hotel-rincon-del-carmen',
    name: {
      es: 'El Rincón del Carmen',
      en: 'El Rincón del Carmen',
    },
    title: 'El Rincón del Carmen',
    tier: 'world',
    view: 'screens',
    what: {
      es: 'La web de un hotel, con reservas y panel de administración.',
      en: 'A hotel website with bookings and an admin panel.',
    },
    fact: {
      es: 'Eliges fechas y solo ves habitaciones libres: dos reservas no se cruzan.',
      en: 'Pick your dates and only free rooms appear: two bookings never overlap.',
    },
    role: {
      es: 'Proyecto individual, sin frameworks. Guarda los datos en el navegador.',
      en: 'Solo project, no frameworks. Data is stored in the browser.',
    },
    architecture: null,
    technologies: ['JavaScript', 'HTML', 'CSS'],
    shots: [
      {
        src: 'hotel-reservas',
        label: {
          es: 'Reservas',
          en: 'Bookings',
        },
        alt: {
          es: 'Habitaciones disponibles para tres noches, con el precio total',
          en: 'Rooms available for three nights, with the total price',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'hotel-inicio',
        label: {
          es: 'Inicio',
          en: 'Home',
        },
        alt: {
          es: 'Portada del hotel El Rincón del Carmen',
          en: 'Home page of the hotel El Rincón del Carmen',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'hotel-admin',
        label: {
          es: 'Administración',
          en: 'Admin',
        },
        alt: {
          es: 'Panel con la lista de habitaciones',
          en: 'Panel with the list of rooms',
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'hotel-contacto',
        label: {
          es: 'Contacto',
          en: 'Contact',
        },
        alt: {
          es: 'Página de contacto del hotel',
          en: "The hotel's contact page",
        },
        width: 1600,
        height: 1000,
        phone: false,
      },
      {
        src: 'hotel-movil',
        label: null,
        alt: {
          es: 'La portada del hotel en el teléfono',
          en: 'The hotel home page on a phone',
        },
        width: 780,
        height: 1688,
        phone: true,
      },
    ],
    links: [
      {
        label: {
          es: 'Ver en vivo',
          en: 'View live',
        },
        url: 'https://hotelrincondelcarmenr.netlify.app',
      },
      {
        label: {
          es: 'Ver código',
          en: 'View code',
        },
        url: 'https://github.com/corredor29/Proyecto-de-js',
      },
    ],
    seo: {
      es: {
        title: 'El Rincón del Carmen',
        description:
          'La web de un hotel, con reservas y panel de administración.',
      },
      en: {
        title: 'El Rincón del Carmen',
        description: 'A hotel website with bookings and an admin panel.',
      },
    },
  },
  {
    id: 'vuelos',
    slug: 'gestor-de-vuelos',
    name: {
      es: 'Gestor de vuelos',
      en: 'Gestor de vuelos',
    },
    title: 'Gestor de vuelos',
    tier: 'world',
    view: 'terminal',
    what: {
      es: 'Una aerolínea en la consola: reservas, tiquetes y check-in.',
      en: 'An airline in the console: bookings, tickets and check-in.',
    },
    fact: {
      es: 'Cuando el administrador cancela una reserva, entra el siguiente de la lista de espera.',
      en: 'When the administrator cancels a booking, the next person on the waiting list gets in.',
    },
    role: {
      es: 'Entre tres. Hice pagos, facturas, equipaje y la lista de espera.',
      en: 'Built by three. I wrote payments, invoices, baggage and the waiting list.',
    },
    architecture: {
      es: 'Arquitectura hexagonal modular: UI de consola, servicios y casos de uso, dominio con puertos y adaptadores de persistencia con EF Core/MySQL.',
      en: 'Modular hexagonal architecture: console UI, services and use cases, domain ports and EF Core/MySQL persistence adapters.',
    },
    technologies: ['C#', '.NET', 'EF Core', 'MySQL'],
    shots: [],
    links: [
      {
        label: {
          es: 'Ver código',
          en: 'View code',
        },
        url: 'https://github.com/corredor29/GestorDeVuelosProyectoFinal-1',
      },
    ],
    seo: {
      es: {
        title: 'Gestor de vuelos',
        description:
          'Una aerolínea en la consola: reservas, tiquetes y check-in.',
      },
      en: {
        title: 'Gestor de vuelos',
        description:
          'An airline in the console: bookings, tickets and check-in.',
      },
    },
  },
  {
    id: 'copiloto',
    slug: 'copiloto-360',
    name: {
      es: 'Copiloto 360',
      en: 'Copiloto 360',
    },
    title: 'Copiloto 360',
    tier: 'mini',
    view: 'screens',
    what: {
      es: 'Mira el video de un vehículo y avisa si el conductor se duerme. En equipo.',
      en: 'It watches video from a vehicle and warns if the driver falls asleep. Team project.',
    },
    fact: null,
    role: null,
    architecture: null,
    technologies: ['Python', 'YOLO', 'React'],
    shots: [
      {
        src: 'mini-copiloto',
        label: null,
        alt: {
          es: 'Panel con las últimas alertas de cada vehículo',
          en: 'Dashboard with the latest alerts for each vehicle',
        },
        width: 1300,
        height: 739,
        phone: false,
      },
    ],
    links: [
      {
        label: {
          es: 'Ver código',
          en: 'View code',
        },
        url: 'https://github.com/corredor29/Copiloto_Sally_360',
      },
    ],
    seo: {
      es: {
        title: 'Copiloto 360',
        description:
          'Mira el video de un vehículo y avisa si el conductor se duerme. En equipo.',
      },
      en: {
        title: 'Copiloto 360',
        description:
          'It watches video from a vehicle and warns if the driver falls asleep. Team project.',
      },
    },
  },
  {
    id: 'tictactoe',
    slug: 'tictactoe',
    name: {
      es: 'TicTacToe',
      en: 'TicTacToe',
    },
    title: 'TicTacToe',
    tier: 'mini',
    view: 'screens',
    what: {
      es: 'Triqui en línea con salas y revancha. Hice el frontend y el inicio con Google.',
      en: 'Online tic-tac-toe with rooms and rematches. I built the frontend and Google sign-in.',
    },
    fact: null,
    role: null,
    architecture: null,
    technologies: ['.NET', 'SignalR', 'JavaScript'],
    shots: [
      {
        src: 'mini-tictactoe',
        label: null,
        alt: {
          es: 'Tablero de triqui con equis rosadas y círculos celestes',
          en: 'Tic-tac-toe board with pink crosses and light blue circles',
        },
        width: 640,
        height: 640,
        phone: false,
      },
    ],
    links: [
      {
        label: {
          es: 'Ver código',
          en: 'View code',
        },
        url: 'https://github.com/corredor29/-TicTacToe_App_SignalR_frontend-',
      },
    ],
    seo: {
      es: {
        title: 'TicTacToe',
        description:
          'Triqui en línea con salas y revancha. Hice el frontend y el inicio con Google.',
      },
      en: {
        title: 'TicTacToe',
        description:
          'Online tic-tac-toe with rooms and rematches. I built the frontend and Google sign-in.',
      },
    },
  },
  {
    id: 'luxtime',
    slug: 'luxtime',
    name: {
      es: 'LuxTime',
      en: 'LuxTime',
    },
    title: 'LuxTime',
    tier: 'mini',
    view: 'screens',
    what: {
      es: 'La maqueta web de una marca de relojes. Participé en equipo.',
      en: 'A website mock-up for a watch brand. I took part as a team member.',
    },
    fact: null,
    role: null,
    architecture: null,
    technologies: ['HTML', 'CSS'],
    shots: [
      {
        src: 'mini-luxtime',
        label: null,
        alt: {
          es: 'Portada de LuxTime con el lema Elegancia pura',
          en: 'LuxTime home page with the slogan Elegancia pura',
        },
        width: 1200,
        height: 750,
        phone: false,
      },
    ],
    links: [
      {
        label: {
          es: 'Ver en vivo',
          en: 'View live',
        },
        url: 'https://wen-27.github.io/proyecto-html/',
      },
      {
        label: {
          es: 'Ver código',
          en: 'View code',
        },
        url: 'https://github.com/wen-27/proyecto-html',
      },
    ],
    seo: {
      es: {
        title: 'LuxTime',
        description:
          'La maqueta web de una marca de relojes. Participé en equipo.',
      },
      en: {
        title: 'LuxTime',
        description:
          'A website mock-up for a watch brand. I took part as a team member.',
      },
    },
  },
  {
    id: 'cv',
    slug: 'analizador-de-cv',
    name: {
      es: 'Analizador de CV',
      en: 'CV Analyser',
    },
    title: 'Analizador de CV',
    tier: 'mini',
    view: 'screens',
    what: {
      es: 'Dos modelos de IA puntúan una hoja de vida y la comparan con la oferta.',
      en: 'Two AI models score a résumé and compare it with the job offer.',
    },
    fact: null,
    role: null,
    architecture: null,
    technologies: ['Python', 'Streamlit', 'PostgreSQL'],
    shots: [
      {
        src: 'mini-cv',
        label: null,
        alt: {
          es: 'Resultado del análisis: 82 puntos, con la nota de cada modelo',
          en: 'Analysis result: 82 points, with the score from each model',
        },
        width: 1100,
        height: 803,
        phone: false,
      },
    ],
    links: [
      {
        label: {
          es: 'Ver código',
          en: 'View code',
        },
        url: 'https://github.com/corredor29/Analizador_Hoja_d_Vd',
      },
    ],
    seo: {
      es: {
        title: 'Analizador de CV',
        description:
          'Dos modelos de IA puntúan una hoja de vida y la comparan con la oferta.',
      },
      en: {
        title: 'CV Analyser',
        description:
          'Two AI models score a résumé and compare it with the job offer.',
      },
    },
  },
  {
    id: 'hand',
    slug: 'hand-tracking',
    name: {
      es: 'Hand Tracking',
      en: 'Hand Tracking',
    },
    title: 'Hand Tracking',
    tier: 'mini',
    view: 'demo',
    what: {
      es: 'Abre programas según cuántos dedos le muestres a la cámara. Prueba una seña.',
      en: 'It opens programs depending on how many fingers you show the camera. Try a sign.',
    },
    fact: null,
    role: null,
    architecture: null,
    technologies: ['Python', 'MediaPipe'],
    shots: [],
    links: [
      {
        label: {
          es: 'Ver código',
          en: 'View code',
        },
        url: 'https://github.com/corredor29/Hand-Tracking',
      },
    ],
    seo: {
      es: {
        title: 'Hand Tracking',
        description:
          'Abre programas según cuántos dedos le muestres a la cámara. Prueba una seña.',
      },
      en: {
        title: 'Hand Tracking',
        description:
          'It opens programs depending on how many fingers you show the camera. Try a sign.',
      },
    },
  },
  {
    id: 'liga',
    slug: 'liga-betplay',
    name: {
      es: 'Liga BetPlay',
      en: 'Liga BetPlay',
    },
    title: 'Liga BetPlay',
    tier: 'mini',
    view: 'demo',
    what: {
      es: 'Registra equipos, simula partidos y ordena la tabla en la consola. Entre dos.',
      en: 'It registers teams, simulates matches and sorts the table in the console. Built by two.',
    },
    fact: null,
    role: null,
    architecture: null,
    technologies: ['C#'],
    shots: [],
    links: [
      {
        label: {
          es: 'Ver código',
          en: 'View code',
        },
        url: 'https://github.com/corredor29/Liga_Betplay_cshap',
      },
    ],
    seo: {
      es: {
        title: 'Liga BetPlay',
        description:
          'Registra equipos, simula partidos y ordena la tabla en la consola. Entre dos.',
      },
      en: {
        title: 'Liga BetPlay',
        description:
          'It registers teams, simulates matches and sorts the table in the console. Built by two.',
      },
    },
  },
  {
    id: 'bot',
    slug: 'agendabot',
    name: {
      es: 'AgendaBot',
      en: 'AgendaBot',
    },
    title: 'AgendaBot',
    tier: 'mini',
    view: 'demo',
    what: {
      es: 'Un bot de Telegram para citas y tareas, armado con 363 nodos de n8n.',
      en: 'A Telegram bot for appointments and tasks, built with 363 n8n nodes.',
    },
    fact: null,
    role: null,
    architecture: null,
    technologies: ['n8n', 'Google Sheets'],
    shots: [],
    links: [
      {
        label: {
          es: 'Ver código',
          en: 'View code',
        },
        url: 'https://github.com/corredor29/proyecto-n8n-pipe',
      },
    ],
    seo: {
      es: {
        title: 'AgendaBot',
        description:
          'Un bot de Telegram para citas y tareas, armado con 363 nodos de n8n.',
      },
      en: {
        title: 'AgendaBot',
        description:
          'A Telegram bot for appointments and tasks, built with 363 n8n nodes.',
      },
    },
  },
  {
    id: 'cleanshop',
    slug: 'cleanshop',
    name: {
      es: 'CleanShop',
      en: 'CleanShop',
    },
    title: 'CleanShop',
    tier: 'mini',
    view: 'screens',
    what: {
      es: 'API de productos por capas, con límite de peticiones por IP.',
      en: 'A layered products API with rate limiting by IP.',
    },
    fact: null,
    role: null,
    architecture: null,
    technologies: ['.NET', 'PostgreSQL'],
    shots: [
      {
        src: 'mini-cleanshop',
        label: null,
        alt: {
          es: 'Rutas de productos en Swagger',
          en: 'Product routes in Swagger',
        },
        width: 1200,
        height: 640,
        phone: false,
      },
    ],
    links: [
      {
        label: {
          es: 'Ver código',
          en: 'View code',
        },
        url: 'https://github.com/corredor29/CleanShop2026',
      },
    ],
    seo: {
      es: {
        title: 'CleanShop',
        description:
          'API de productos por capas, con límite de peticiones por IP.',
      },
      en: {
        title: 'CleanShop',
        description: 'A layered products API with rate limiting by IP.',
      },
    },
  },
  {
    id: 'salas',
    slug: 'reserva-de-salas',
    name: {
      es: 'Reserva de salas',
      en: 'Room Booking',
    },
    title: 'Reserva de salas',
    tier: 'mini',
    view: 'screens',
    what: {
      es: 'Una API para reservar salas, con sesión y permisos de administrador.',
      en: 'An API to book rooms, with sign-in and administrator permissions.',
    },
    fact: null,
    role: null,
    architecture: null,
    technologies: ['Python', 'FastAPI', 'MySQL'],
    shots: [
      {
        src: 'mini-salas',
        label: null,
        alt: {
          es: 'Rutas de reservas y usuarios en la documentación de FastAPI',
          en: 'Booking and user routes in the FastAPI documentation',
        },
        width: 1200,
        height: 688,
        phone: false,
      },
    ],
    links: [
      {
        label: {
          es: 'Ver código',
          en: 'View code',
        },
        url: 'https://github.com/corredor29/fasapi-python-',
      },
    ],
    seo: {
      es: {
        title: 'Reserva de salas',
        description:
          'Una API para reservar salas, con sesión y permisos de administrador.',
      },
      en: {
        title: 'Room Booking',
        description:
          'An API to book rooms, with sign-in and administrator permissions.',
      },
    },
  },
  {
    id: 'coleccion',
    slug: 'collection-manager',
    name: {
      es: 'Colección',
      en: 'Collection',
    },
    title: 'Colección',
    tier: 'mini',
    view: 'demo',
    what: {
      es: 'Libros, películas y música ordenados desde la consola. En equipo.',
      en: 'Books, films and music organised from the console. Team project.',
    },
    fact: null,
    role: null,
    architecture: null,
    technologies: ['Python'],
    shots: [],
    links: [
      {
        label: {
          es: 'Ver código',
          en: 'View code',
        },
        url: 'https://github.com/wen-27/proyecto-python',
      },
    ],
    seo: {
      es: {
        title: 'Colección',
        description:
          'Libros, películas y música ordenados desde la consola. En equipo.',
      },
      en: {
        title: 'Collection',
        description:
          'Books, films and music organised from the console. Team project.',
      },
    },
  },
  {
    id: 'csharp',
    slug: 'practica-csharp',
    name: {
      es: 'Práctica de C#',
      en: 'C# Practice',
    },
    title: 'Práctica de C#',
    tier: 'mini',
    view: 'demo',
    what: {
      es: 'Unos treinta ejercicios de consola, de los primeros bucles a LINQ.',
      en: 'Around thirty console exercises, from first loops to LINQ.',
    },
    fact: null,
    role: null,
    architecture: null,
    technologies: ['C#'],
    shots: [],
    links: [
      {
        label: {
          es: 'Ver código',
          en: 'View code',
        },
        url: 'https://github.com/corredor29?tab=repositories&q=ejerci',
      },
    ],
    seo: {
      es: {
        title: 'Práctica de C#',
        description:
          'Unos treinta ejercicios de consola, de los primeros bucles a LINQ.',
      },
      en: {
        title: 'C# Practice',
        description:
          'Around thirty console exercises, from first loops to LINQ.',
      },
    },
  },
];
export const findProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);
export const projectsByTier = (tier: Project['tier']): readonly Project[] =>
  projects.filter((project) => project.tier === tier);
