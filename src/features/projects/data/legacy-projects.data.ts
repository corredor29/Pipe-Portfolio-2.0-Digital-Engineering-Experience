import type { Project } from '../types/legacy-project.types';
export const projects: readonly Project[] = [
  {
    id: 'kodetto-ai',
    slug: 'kodetto-ai',
    name: 'Kodetto.Ai',
    summary: {
      es: 'Software empresarial e inteligencia artificial, con una identidad de producto propia.',
      en: 'Business software and artificial intelligence, with a distinct product identity.',
    },
    description: {
      es: 'Software empresarial e inteligencia artificial, con una identidad de producto propia.',
      en: 'Business software and artificial intelligence, with a distinct product identity.',
    },
    role: {
      es: 'Desarrollador Full Stack y CTO',
      en: 'Full Stack Developer & CTO',
    },
    context: null,
    problem: null,
    solution: null,
    technologies: [
      'C#',
      '.NET',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Tailwind CSS',
    ],
    architecture: {
      es: 'Frontend React y TypeScript; backend C# y .NET con PostgreSQL.',
      en: 'React and TypeScript frontend; C# and .NET backend with PostgreSQL.',
    },
    features: {
      es: [],
      en: [],
    },
    gallery: [],
    repositories: [],
    demo: null,
    status: 'pending-documentation',
    date: null,
    featured: true,
    historical: false,
    results: [],
    seo: {
      es: {
        title: 'Kodetto.Ai',
        description: 'Caso de estudio pendiente de documentación.',
      },
      en: {
        title: 'Kodetto.Ai',
        description: 'Case study awaiting documentation.',
      },
    },
    source:
      'Repositorios locales y confirmaciones del propietario; docs/phase-3.2/project-evidence.md',
  },
  {
    id: '7',
    slug: 'smartinventory',
    name: 'SmartInventory',
    summary: {
      es: 'Comercio de portátiles que conecta un frontend React, una API .NET y un agente en Python.',
      en: 'Laptop commerce connecting a React frontend, a .NET API and a Python agent.',
    },
    description: {
      es: 'Comercio de portátiles que conecta un frontend React, una API .NET y un agente en Python.',
      en: 'Laptop commerce connecting a React frontend, a .NET API and a Python agent.',
    },
    role: {
      es: 'Desarrollo de software',
      en: 'Software development',
    },
    context: null,
    problem: null,
    solution: null,
    technologies: [
      'React',
      '.NET',
      'Python',
      'LangChain',
      'LangGraph',
      'PostgreSQL',
    ],
    architecture: {
      es: 'El frontend consume la API .NET; la API se comunica con el agente FastAPI/Python. El agente usa LangGraph y herramientas HTTP hacia el backend.',
      en: 'The frontend consumes the .NET API; the API communicates with the FastAPI/Python agent. The agent uses LangGraph and HTTP tools that call the backend.',
    },
    features: {
      es: [
        'Catálogo táctico con filtros',
        'API REST de inventario y stock',
        'Chatbot de soporte integrado',
      ],
      en: [
        'Tactical catalog with filters',
        'Inventory and stock REST API',
        'Built-in support chatbot',
      ],
    },
    gallery: [
      {
        src: 'smartinventory.png',
        alt: 'Smart Inventory',
        width: 1854,
        height: 933,
      },
    ],
    repositories: [
      {
        label: 'Frontend',
        url: 'https://github.com/corredor29/smartinventory-frontend',
      },
      {
        label: 'API',
        url: 'https://github.com/corredor29/SmartInventoryAPI',
      },
      {
        label: 'Chatbot',
        url: 'https://github.com/corredor29/smartinventory-chatbot',
      },
    ],
    demo: null,
    status: 'documented',
    date: null,
    featured: false,
    historical: false,
    results: [],
    seo: {
      es: {
        title: 'Smart Inventory',
        description:
          'Inventario / e-commerce táctico con catálogo, API y chatbot. Front + SmartInventoryAPI + chatbot para gestionar equipos, stock y soporte.',
      },
      en: {
        title: 'Smart Inventory',
        description:
          'Tactical inventory / e-commerce with catalog, API and chatbot. Frontend + SmartInventoryAPI + chatbot to manage gear, stock and support.',
      },
    },
    source:
      'Repositorios locales y confirmaciones del propietario; docs/phase-3.2/project-evidence.md',
  },
  {
    id: '8',
    slug: 'autotaller-manager',
    name: 'AutoTallerManager',
    summary: {
      es: 'Software empresarial para conectar clientes, vehículos, órdenes de servicio y facturación.',
      en: 'Business software connecting customers, vehicles, service orders and invoicing.',
    },
    description: {
      es: 'Software empresarial para conectar clientes, vehículos, órdenes de servicio y facturación.',
      en: 'Business software connecting customers, vehicles, service orders and invoicing.',
    },
    role: {
      es: 'Desarrollo de software empresarial',
      en: 'Business software development',
    },
    context: null,
    problem: null,
    solution: null,
    technologies: [
      'C#',
      '.NET',
      'PostgreSQL',
      'EF Core',
      'JavaScript',
      'Docker',
    ],
    architecture: {
      es: 'API, Application, Domain e Infrastructure. API depende de Application e Infrastructure; Application depende de Domain e Infrastructure implementa los contratos de persistencia.',
      en: 'API, Application, Domain and Infrastructure. API depends on Application and Infrastructure; Application depends on Domain and Infrastructure implements persistence contracts.',
    },
    features: {
      es: [
        'Clientes y vehículos',
        'Órdenes de servicio',
        'Inventario y facturación',
      ],
      en: ['Customers and vehicles', 'Service orders', 'Inventory and billing'],
    },
    gallery: [
      {
        src: 'autotaller.png',
        alt: 'AutoTaller Management System',
        width: 1904,
        height: 914,
      },
    ],
    repositories: [
      {
        label: 'Backend',
        url: 'https://github.com/corredor29/AutoTallerManager_ProyectNET',
      },
      {
        label: 'Front',
        url: 'https://github.com/corredor29/Proyect.net-Front',
      },
    ],
    demo: null,
    status: 'documented',
    date: null,
    featured: false,
    historical: false,
    results: [],
    seo: {
      es: {
        title: 'AutoTaller Management System',
        description:
          'Sistema de gestión de taller (.NET + front): clientes, vehículos, órdenes de servicio, inventario y facturación en un solo lugar.',
      },
      en: {
        title: 'AutoTaller Management System',
        description:
          'Workshop management system (.NET + frontend): customers, vehicles, service orders, inventory and billing in one place.',
      },
    },
    source:
      'Repositorios locales y confirmaciones del propietario; docs/phase-3.2/project-evidence.md',
  },
  {
    id: '9',
    slug: 'nexusodonto',
    name: 'NexusOdonto',
    summary: {
      es: 'Una experiencia odontológica digital: interfaz pública, portal clínico y desarrollo colaborativo.',
      en: 'A digital dental experience: public interface, clinical portal and collaborative development.',
    },
    description: {
      es: 'Una experiencia odontológica digital: interfaz pública, portal clínico y desarrollo colaborativo.',
      en: 'A digital dental experience: public interface, clinical portal and collaborative development.',
    },
    role: {
      es: 'Liderazgo del proyecto · desarrollo colaborativo',
      en: 'Project leadership · collaborative development',
    },
    context: null,
    problem: null,
    solution: null,
    technologies: ['React', '.NET', 'EF Core', 'Oracle'],
    architecture: {
      es: 'Frontend React y backend .NET con EF Core y proveedor Oracle.',
      en: 'React frontend and .NET backend with EF Core and the Oracle provider.',
    },
    features: {
      es: ['Gestión de citas', 'Ficha del paciente', 'Seguimiento clínico'],
      en: ['Appointment management', 'Patient records', 'Clinical follow-up'],
    },
    gallery: [
      {
        src: 'nexusodonto.png',
        alt: 'NexusOdonto',
        width: 1858,
        height: 926,
      },
    ],
    repositories: [
      {
        label: 'GitHub',
        url: 'https://github.com/NexusOdonto',
      },
    ],
    demo: null,
    status: 'documented',
    date: null,
    featured: false,
    historical: false,
    results: [],
    seo: {
      es: {
        title: 'NexusOdonto',
        description:
          'Portal clínico odontológico: citas, información del paciente y seguimiento desde una experiencia frontend cuidada (org NexusOdonto).',
      },
      en: {
        title: 'NexusOdonto',
        description:
          'Dental clinic portal: appointments, patient information and follow-up through a carefully crafted frontend experience (NexusOdonto org).',
      },
    },
    source:
      'Repositorios locales y confirmaciones del propietario; docs/phase-3.2/project-evidence.md',
  },
  {
    id: 'gestor-de-vuelos',
    slug: 'gestor-de-vuelos',
    name: 'Gestor de vuelos',
    summary: {
      es: 'Una aplicación de consola para gestionar vuelos, reservas, tiquetes y reglas operativas.',
      en: 'A console application for flights, reservations, tickets and operational rules.',
    },
    description: {
      es: 'Una aplicación de consola para gestionar vuelos, reservas, tiquetes y reglas operativas.',
      en: 'A console application for flights, reservations, tickets and operational rules.',
    },
    role: {
      es: 'Desarrollo colaborativo · proyecto académico',
      en: 'Collaborative development · academic project',
    },
    context: null,
    problem: null,
    solution: null,
    technologies: ['C#', '.NET', 'MySQL', 'EF Core', 'Spectre.Console'],
    architecture: {
      es: 'Arquitectura hexagonal modular: UI de consola, servicios y casos de uso, dominio con puertos y adaptadores de persistencia con EF Core/MySQL.',
      en: 'Modular hexagonal architecture: console UI, services and use cases, domain ports and EF Core/MySQL persistence adapters.',
    },
    features: {
      es: [],
      en: [],
    },
    gallery: [],
    repositories: [
      {
        label: 'GitHub',
        url: 'https://github.com/wen-27/GestorDeVuelosProyectoFinal-1',
      },
    ],
    demo: null,
    status: 'pending-documentation',
    date: null,
    featured: false,
    historical: false,
    results: [],
    seo: {
      es: {
        title: 'Gestor de vuelos',
        description: 'Caso de estudio pendiente de documentación.',
      },
      en: {
        title: 'Gestor de vuelos',
        description: 'Case study awaiting documentation.',
      },
    },
    source:
      'Repositorios locales y confirmaciones del propietario; docs/phase-3.2/project-evidence.md',
  },
  {
    id: '1',
    slug: 'hotel-rincon-del-carmen',
    name: 'Hotel El Rincón del Carmen',
    summary: {
      es: 'Sitio web funcional que permite a los clientes explorar el hotel, consultar disponibilidad y gestionar reservas, con un panel administrativo para controlar habitaciones y reservas.',
      en: 'Functional website that lets clients explore the hotel, check availability, and manage bookings, with an admin panel to control rooms and reservations.',
    },
    description: {
      es: 'Sistema completo de gestión hotelera diseñado para agilizar la navegación de clientes y la gestión interna. Incluye un módulo de reservas interactivo con filtrado de disponibilidad en tiempo real y un panel de administración restringido.',
      en: 'Complete hotel management system designed to streamline customer navigation and internal management. Features an interactive booking module with real-time availability filtering and a restricted admin dashboard.',
    },
    role: null,
    context: null,
    problem: null,
    solution: null,
    technologies: ['HTML', 'CSS', 'JavaScript'],
    architecture: {
      es: 'Diseñado con arquitectura por componentes modulares en JavaScript vainilla y CSS optimizado, integrado con almacenamiento de estado en memoria y persistencia dinámica en cliente.',
      en: 'Architected using modular component patterns in vanilla JavaScript and optimized CSS, integrated with in-memory state storage and dynamic client-side persistence.',
    },
    features: {
      es: [
        'Sistema de reservas interactivo con consulta de disponibilidad.',
        'Panel de administración para gestión de habitaciones y precios.',
        'Interfaz responsive optimizada para dispositivos móviles.',
        'Catálogo dinámico de servicios del hotel.',
      ],
      en: [
        'Interactive booking system with real-time availability search.',
        'Administration panel for managing room catalogs and rates.',
        'Fully responsive interface optimized for mobile devices.',
        'Dynamic hotel service catalog.',
      ],
    },
    gallery: [
      {
        src: 'RinconCarmen.png',
        alt: 'Hotel El Rincón del Carmen',
        width: 1838,
        height: 925,
      },
    ],
    repositories: [
      {
        label: 'GitHub',
        url: 'https://github.com/corredor29/Proyecto-de-js',
      },
    ],
    demo: 'https://hotelrincondelcarmenr.netlify.app',
    status: 'documented',
    date: null,
    featured: false,
    historical: true,
    results: [],
    seo: {
      es: {
        title: 'Hotel El Rincón del Carmen',
        description:
          'Sitio web funcional que permite a los clientes explorar el hotel, consultar disponibilidad y gestionar reservas, con un panel administrativo para controlar habitaciones y reservas.',
      },
      en: {
        title: 'Hotel El Rincón del Carmen',
        description:
          'Functional website that lets clients explore the hotel, check availability, and manage bookings, with an admin panel to control rooms and reservations.',
      },
    },
    source: 'archive/local-v1/src/sections/Projects.jsx',
  },
  {
    id: '2',
    slug: 'task-manager-api',
    name: 'Task Manager API',
    summary: {
      es: 'API RESTful para gestión de tareas con autenticación JWT, roles de usuario y Registramiento de habitaciones.',
      en: 'RESTful API for task management with JWT authentication, user roles, and room registration.',
    },
    description: {
      es: 'API RESTful robusta para la gestión eficiente de tareas y equipos de trabajo. Proporciona autenticación mediante tokens JWT, manejo seguro de sesiones y control de acceso basado en roles (RBAC).',
      en: 'Robust RESTful API for efficient task and team management. Provides authentication via JWT tokens, secure session management, and role-based access control (RBAC).',
    },
    role: null,
    context: null,
    problem: null,
    solution: null,
    technologies: ['Python', 'FastAPI', 'MySQL'],
    architecture: {
      es: 'Construida con Python y FastAPI siguiendo los principios de arquitectura limpia, validación estricta de esquemas con Pydantic y base de datos relacional MySQL.',
      en: 'Built with Python and FastAPI adhering to clean architecture principles, strict schema validation via Pydantic, and relational MySQL database.',
    },
    features: {
      es: [
        'Autenticación JWT y encriptación de contraseñas.',
        'Control de acceso basado en roles (Admin/User).',
        'Documentación interactiva automática con Swagger / OpenAPI.',
        'Filtrado dinámico y paginación de tareas.',
      ],
      en: [
        'JWT Authentication and password hashing.',
        'Role-Based Access Control (Admin/User).',
        'Automatic interactive documentation via Swagger / OpenAPI.',
        'Dynamic task filtering and pagination.',
      ],
    },
    gallery: [
      {
        src: 'pythonfastapi.webp',
        alt: 'Task Manager API',
        width: 1280,
        height: 720,
      },
    ],
    repositories: [
      {
        label: 'GitHub',
        url: 'https://github.com/corredor29/fasapi-python-',
      },
    ],
    demo: null,
    status: 'documented',
    date: null,
    featured: false,
    historical: true,
    results: [],
    seo: {
      es: {
        title: 'Task Manager API',
        description:
          'API RESTful para gestión de tareas con autenticación JWT, roles de usuario y Registramiento de habitaciones.',
      },
      en: {
        title: 'Task Manager API',
        description:
          'RESTful API for task management with JWT authentication, user roles, and room registration.',
      },
    },
    source: 'archive/local-v1/src/sections/Projects.jsx',
  },
  {
    id: '3',
    slug: 'luxtime',
    name: 'LuxTime - Corporate Website',
    summary: {
      es: 'El objetivo es representar visualmente todas las páginas y funcionalidades principales de la marca, sin incluir lógica funcional ni backend.',
      en: 'The goal is to visually represent all the main pages and functionalities of the brand, without functional logic or backend.',
    },
    description: {
      es: 'Plataforma web corporativa y landing page de alta fidelidad visual para LuxTime. Enfocada en transmitir elegancia, branding de lujo y una experiencia de navegación fluida.',
      en: 'High-fidelity corporate website and landing page for LuxTime. Designed to convey elegance, luxury branding, and a smooth user experience.',
    },
    role: null,
    context: null,
    problem: null,
    solution: null,
    technologies: ['HTML', 'CSS'],
    architecture: {
      es: 'Maquetación semántica estructurada en HTML5 y CSS3 puro con variables CSS personalizadas y diseño responsive sin librerías pesadas.',
      en: 'Semantic HTML5 layout with custom CSS variables and responsive design without heavy external UI dependencies.',
    },
    features: {
      es: [
        'Diseño UI/UX de alta calidad orientado a marcas de lujo.',
        'Secciones interactivas de catálogo y presentación de productos.',
        'Optimización de tiempos de carga y estructura semántica SEO.',
      ],
      en: [
        'High-quality UI/UX design targeted for luxury brands.',
        'Interactive catalog and product showcase sections.',
        'Fast load-time optimization and SEO semantic structure.',
      ],
    },
    gallery: [
      {
        src: 'luxtime.png',
        alt: 'LuxTime - Corporate Website',
        width: 1842,
        height: 929,
      },
    ],
    repositories: [
      {
        label: 'GitHub',
        url: 'https://github.com/wen-27/proyecto-html',
      },
    ],
    demo: 'https://wen-27.github.io/proyecto-html/',
    status: 'documented',
    date: null,
    featured: false,
    historical: true,
    results: [],
    seo: {
      es: {
        title: 'LuxTime - Corporate Website',
        description:
          'El objetivo es representar visualmente todas las páginas y funcionalidades principales de la marca, sin incluir lógica funcional ni backend.',
      },
      en: {
        title: 'LuxTime - Corporate Website',
        description:
          'The goal is to visually represent all the main pages and functionalities of the brand, without functional logic or backend.',
      },
    },
    source: 'archive/local-v1/src/sections/Projects.jsx',
  },
  {
    id: '4',
    slug: 'liga-betplay',
    name: 'Liga Betplay - C#',
    summary: {
      es: 'Simulación de la Liga BetPlay en consola usando POO, estructuras en memoria y LINQ. Permite registrar equipos, simular partidos, actualizar estadísticas y consultar métricas del torneo.',
      en: 'Console simulation of the BetPlay League using OOP, in-memory structures, and LINQ. Register teams, simulate matches, update stats, and query tournament metrics.',
    },
    description: {
      es: 'Simulador completo de la Liga BetPlay desarrollado en C#. Permite gestionar la tabla de posiciones, simular resultados de partidos, calcular estadísticas avanzadas y administrar plantillas de equipos.',
      en: 'Complete BetPlay League simulator developed in C#. Allows managing standings, simulating match results, calculating advanced statistics, and managing team rosters.',
    },
    role: null,
    context: null,
    problem: null,
    solution: null,
    technologies: ['C#', 'POO', 'LINQ'],
    architecture: {
      es: 'Desarrollado con Programación Orientada a Objetos (POO), principios SOLID, uso intensivo de LINQ para consultas eficientes en memoria y patrones de arquitectura de consola.',
      en: 'Developed with Object-Oriented Programming (OOP), SOLID principles, heavy LINQ usage for efficient in-memory queries, and console architectural patterns.',
    },
    features: {
      es: [
        'Gestión de equipos, jugadores y cuerpo técnico.',
        'Simulación de partidos con cálculo dinámico de marcadores.',
        'Consultas avanzadas de estadísticas de torneo con LINQ.',
        'Menú de consola interactivo y estructurado.',
      ],
      en: [
        'Team, player, and technical staff management.',
        'Match simulation with dynamic score calculation.',
        'Advanced tournament statistics queries using LINQ.',
        'Structured interactive console menu.',
      ],
    },
    gallery: [
      {
        src: 'bet.jpg',
        alt: 'Liga Betplay - C#',
        width: 1200,
        height: 650,
      },
    ],
    repositories: [
      {
        label: 'GitHub',
        url: 'https://github.com/corredor29/Liga_Betplay_cshap',
      },
    ],
    demo: null,
    status: 'documented',
    date: null,
    featured: false,
    historical: true,
    results: [],
    seo: {
      es: {
        title: 'Liga Betplay - C#',
        description:
          'Simulación de la Liga BetPlay en consola usando POO, estructuras en memoria y LINQ. Permite registrar equipos, simular partidos, actualizar estadísticas y consultar métricas del torneo.',
      },
      en: {
        title: 'Liga Betplay - C#',
        description:
          'Console simulation of the BetPlay League using OOP, in-memory structures, and LINQ. Register teams, simulate matches, update stats, and query tournament metrics.',
      },
    },
    source: 'archive/local-v1/src/sections/Projects.jsx',
  },
  {
    id: '5',
    slug: 'collection-manager',
    name: 'Collection Manager',
    summary: {
      es: 'Aplicación de consola en Python para gestionar colecciones personales de libros, películas o música, permitiendo organizar títulos, registrar detalles y valorar cada elemento de manera sencilla y estructurada.',
      en: 'Console app in Python to manage personal collections of books, films, or music, organizing titles, recording details, and rating each item simply and structurally.',
    },
    description: {
      es: 'Herramienta de consola en Python para organizar y catalogar colecciones personales de entretenimiento (libros, películas y música). Permite gestionar inventarios de manera rápida y estructurada.',
      en: 'Python console utility for organizing and cataloging personal entertainment collections (books, movies, and music). Facilitates fast and structured inventory management.',
    },
    role: null,
    context: null,
    problem: null,
    solution: null,
    technologies: ['Python', 'POO'],
    architecture: {
      es: 'Programado bajo el paradigma de POO con manejo modular de clases, serialización de datos y validaciones de entrada de usuario.',
      en: 'Programmed using OOP paradigms with modular class design, data serialization, and input validations.',
    },
    features: {
      es: [
        'Gestión CRUD de colecciones personales.',
        'Sistema de valoraciones y comentarios por ítem.',
        'Búsqueda rápida y filtrado por categoría o autor.',
        'Persistencia de datos en disco.',
      ],
      en: [
        'CRUD management of personal collections.',
        'Rating and review system per item.',
        'Fast search and filtering by category or author.',
        'Data persistence to disk.',
      ],
    },
    gallery: [
      {
        src: 'coleccion.jpg',
        alt: 'Collection Manager',
        width: 1000,
        height: 684,
      },
    ],
    repositories: [
      {
        label: 'GitHub',
        url: 'https://github.com/wen-27/proyecto-python',
      },
    ],
    demo: null,
    status: 'documented',
    date: null,
    featured: false,
    historical: true,
    results: [],
    seo: {
      es: {
        title: 'Collection Manager',
        description:
          'Aplicación de consola en Python para gestionar colecciones personales de libros, películas o música, permitiendo organizar títulos, registrar detalles y valorar cada elemento de manera sencilla y estructurada.',
      },
      en: {
        title: 'Collection Manager',
        description:
          'Console app in Python to manage personal collections of books, films, or music, organizing titles, recording details, and rating each item simply and structurally.',
      },
    },
    source: 'archive/local-v1/src/sections/Projects.jsx',
  },
  {
    id: '6',
    slug: 'agendabot',
    name: 'Chat N8n AgendaBot',
    summary: {
      es: 'AgendaBot es un bot en Telegram que gestiona citas, tareas y recordatorios, usando Google Sheets como base de datos ligera y manteniendo flujos coherentes con estados persistentes.',
      en: 'AgendaBot is a Telegram bot that manages appointments, tasks, and reminders using Google Sheets as a lightweight database and maintaining coherent flows with persistent states.',
    },
    description: {
      es: 'Bot automatizado de Telegram integrado con n8n y Google Sheets. Actúa como un asistente virtual inteligente para la programación de citas, recordatorios y respuestas automáticas.',
      en: 'Automated Telegram bot integrated with n8n and Google Sheets. Serves as a smart virtual assistant for scheduling appointments, reminders, and auto-replies.',
    },
    role: null,
    context: null,
    problem: null,
    solution: null,
    technologies: ['N8n', 'Telegram API'],
    architecture: {
      es: 'Flujo de trabajo orquestado en n8n mediante nodos de automatización, integración con la API de Telegram Bots y Webhooks, usando Google Sheets como base de datos en tiempo real.',
      en: 'Workflow orchestrated in n8n via automation nodes, integrating with Telegram Bot API Webhooks and utilizing Google Sheets as a live database.',
    },
    features: {
      es: [
        'Agendamiento automático de citas vía chat.',
        'Sincronización instantánea con Google Sheets.',
        'Sistema de notificaciones y recordatorios programados.',
        'Manejo dinámico de estados de conversación.',
      ],
      en: [
        'Automated chat appointment scheduling.',
        'Instant synchronization with Google Sheets.',
        'Scheduled notification and reminder system.',
        'Dynamic conversation state management.',
      ],
    },
    gallery: [
      {
        src: 'n8n.png',
        alt: 'Chat N8n AgendaBot',
        width: 1200,
        height: 625,
      },
    ],
    repositories: [
      {
        label: 'GitHub',
        url: 'https://github.com/corredor29/proyecto-n8n-pipe',
      },
    ],
    demo: null,
    status: 'documented',
    date: null,
    featured: false,
    historical: true,
    results: [],
    seo: {
      es: {
        title: 'Chat N8n AgendaBot',
        description:
          'AgendaBot es un bot en Telegram que gestiona citas, tareas y recordatorios, usando Google Sheets como base de datos ligera y manteniendo flujos coherentes con estados persistentes.',
      },
      en: {
        title: 'Chat N8n AgendaBot',
        description:
          'AgendaBot is a Telegram bot that manages appointments, tasks, and reminders using Google Sheets as a lightweight database and maintaining coherent flows with persistent states.',
      },
    },
    source: 'archive/local-v1/src/sections/Projects.jsx',
  },
] satisfies Project[];
export const findProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
