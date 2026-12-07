export type Language = 'es' | 'en';
export type ThemeMode = 'dark' | 'light';
export type ProjectCategory = 'all' | 'fullstack' | 'frontend' | 'mobile';
export type ProjectVisualId = 'chatflow' | 'cineflow' | 'dataclean' | 'atae';
export type CustomIconKey =
  | 'pwa'
  | 'chart'
  | 'jwt'
  | 'cloud'
  | 'uml'
  | 'patterns'
  | 'ddd'
  | 'requirements'
  | 'management'
  | 'finance';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface ProjectSlide {
  src: string;
  label: LocalizedText;
}

export interface ProjectItem {
  id: ProjectVisualId;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  year: string;
  title: string;
  subtitle: LocalizedText;
  description: LocalizedText;
  highlights: {
    es: string[];
    en: string[];
  };
  stack: string[];
  surfaceImage: string;
  slides?: ProjectSlide[];
  liveUrl?: string;
  repoUrl?: string;
  badgeNote?: LocalizedText;
}

export interface StackSkillItem {
  label: string;
  iconUrl?: string;
  customIcon?: CustomIconKey;
  invertInDark?: boolean;
}

export interface StackGroup {
  index: string;
  title: LocalizedText;
  items: StackSkillItem[];
}

export const PROFILE_LINKS = {
  name: 'Ezequiel Hernán Zapata',
  shortBrand: 'ezequiel.dev',
  email: 'ezequielzapata71@gmail.com',
  phone: '+54 9 11 4171-3569',
  whatsapp: 'https://wa.me/5491141713569',
  github: 'https://github.com/Ezequielzap',
  linkedin: 'https://www.linkedin.com/in/hernan-ezequiel-zapata/',
  cvEs: '/cv/CV_Hernan_Ezequiel_Zapata_ES.pdf',
  cvEn: '/cv/Resume_Hernan_Ezequiel_Zapata_EN.pdf',
};

export const HERO_DISCIPLINES = {
  es: [
    'DESARROLLO FULL-STACK',
    'ANÁLISIS FUNCIONAL & UML',
    'ANÁLISIS DE DATOS (PYTHON)',
    'GESTIÓN DE PROYECTOS IT',
  ],
  en: [
    'FULL-STACK DEVELOPMENT',
    'SYSTEMS ANALYSIS & UML',
    'DATA ANALYSIS (PYTHON)',
    'SOFTWARE PROJECT MANAGEMENT',
  ],
};

export const UI_COPY = {
  nav: {
    projects: { es: 'Proyectos', en: 'Projects' },
    stack: { es: 'Stack', en: 'Stack' },
    about: { es: 'Sobre mí', en: 'About' },
    contact: { es: 'Contacto', en: 'Contact' },
  },
  hero: {
    status: {
      es: 'Disponible para oportunidades Junior en IT',
      en: 'Available for Junior IT opportunities',
    },
    headlinePrefix: {
      es: 'Ezequiel Hernán Zapata',
      en: 'Ezequiel Hernán Zapata',
    },
    headlineAccent: {
      es: 'sistemas, código y datos.',
      en: 'systems, code & data.',
    },
    bio: {
      es: 'Técnico Universitario en Programación egresado de la UTN-FRA. Combino desarrollo Full-Stack (Angular, NestJS, Node.js, FastAPI, SQL/NoSQL) con Análisis de Sistemas (UML, DDD, Patrones), Gestión de Proyectos IT y Análisis de Datos con Python.',
      en: 'University Technician in Programming graduated from UTN-FRA. Combining Full-Stack development (Angular, NestJS, Node.js, FastAPI, SQL/NoSQL) with Systems Analysis (UML, DDD, Design Patterns), IT Project Management, and Data Analysis with Python.',
    },
    ctaProjects: { es: 'Explorar proyectos', en: 'Explore projects' },
    ctaCv: { es: 'Descargar CV (PDF)', en: 'Download Resume (PDF)' },
    ctaOtherCv: { es: 'Ver versión EN', en: 'Spanish version (ES)' },
    liveDeploysLabel: { es: 'En producción', en: 'Live deploys' },
    scrollLabel: { es: 'SCROLL', en: 'SCROLL' },
    selectedCount: { es: '04 PROYECTOS SELECCIONADOS', en: '04 SELECTED WORKS' },
  },
  sections: {
    projectsIndex: '01',
    projectsTitle: { es: 'Proyectos Seleccionados', en: 'Selected Projects' },
    projectsLead: {
      es: 'Aplicaciones reales diseñadas desde el relevamiento y modelado de datos hasta el despliegue en producción.',
      en: 'Real-world applications engineered from requirements and data modeling to production deployment.',
    },
    filters: {
      all: { es: 'Todos', en: 'All' },
      fullstack: { es: 'Full-Stack', en: 'Full-Stack' },
      frontend: { es: 'Realtime / Web', en: 'Realtime / Web' },
      mobile: { es: 'Mobile', en: 'Mobile' },
    },
    liveDemo: { es: 'Demo en vivo', en: 'Live Demo' },
    sourceCode: { es: 'Código fuente', en: 'Source Code' },

    stackIndex: '02',
    stackTitle: { es: 'Stack y Competencias', en: 'Stack & Competencies' },
    stackLead: {
      es: 'Tecnologías, herramientas y metodologías aplicadas en proyectos reales y formación universitaria.',
      en: 'Technologies, tools, and methodologies applied across real projects and university training.',
    },

    aboutIndex: '03',
    aboutTitle: { es: 'Sobre mí y Formación', en: 'About & Education' },
    aboutLead: {
      es: 'Visión integral de tecnología: programación, arquitectura, datos y gestión.',
      en: 'Holistic technology profile: engineering, systems architecture, data, and management.',
    },
    aboutParagraphs: {
      es: [
        'Me recibí de Técnico Universitario en Programación en la Universidad Tecnológica Nacional (UTN-FRA, 2025–2026). Más allá del código, me formé para entender el ciclo completo de un sistema: relevamiento de requerimientos, casos de negocio, stakeholders, arquitectura, pruebas y despliegue.',
        'En desarrollo trabajo de punta a punta con Angular, TypeScript, NestJS, Node.js, MongoDB, PostgreSQL y MySQL. En paralelo, apliqué diseño orientado a objetos y arquitectura (UML, Casos de Uso, Diagramas de Interacción y Estado, DDD, Refactoring, Patrones GoF) y gestión de proyectos (alcance, costos, EVM, VAN/TIR y riesgos).',
        'También cuento con experiencia práctica en Análisis de Datos con Python (NumPy, Pandas, SciPy, Matplotlib y Regresión Lineal con Scikit-learn), lo que me permite aportar en equipos de Desarrollo, Análisis Funcional, Datos o Gestión IT.',
      ],
      en: [
        'I graduated as a University Technician in Programming from Universidad Tecnológica Nacional (UTN-FRA, 2025–2026). Beyond writing code, I was trained to understand the full lifecycle of a software system: requirements gathering, business cases, stakeholders, architecture, testing, and deployment.',
        'On the engineering side, I work end-to-end with Angular, TypeScript, NestJS, Node.js, MongoDB, PostgreSQL, and MySQL. Alongside development, I practiced systems design (UML, Use Cases, Interaction & State Diagrams, DDD, Refactoring, GoF Patterns) and software project management (scope, stakeholders, EVM, NPV/IRR, and risks).',
        'I also bring hands-on experience in Data Analysis with Python (NumPy, Pandas, SciPy, Matplotlib, and Multiple Linear Regression with Scikit-learn), enabling me to contribute across Development, Functional Analysis, Data, or IT Project Management teams.',
      ],
    },
    educationTitle: { es: 'Trayectoria Académica', en: 'Education' },
    educationItems: {
      es: [
        {
          period: '2025 — 2026',
          degree: 'Tecnicatura Universitaria en Programación',
          institution: 'Universidad Tecnológica Nacional — UTN FRA',
          status: 'Egresado (título en trámite)',
          detail: 'Programación Web y Móvil, Bases de Datos SQL/NoSQL, Metodología de Sistemas I y II (UML, Patrones GoF, DDD), Gestión de Desarrollo de Software (Stakeholders, EVM, VAN/TIR) y Análisis de Datos (Python, Pandas, Scikit-learn, R).',
        },
        {
          period: 'Secundario Completo',
          degree: 'Bachiller en Economía y Administración',
          institution: 'Educación Secundaria',
          status: 'Finalizado',
          detail: 'Base analítica en administración, economía, organización y procesos comerciales.',
        },
      ],
      en: [
        {
          period: '2025 — 2026',
          degree: 'University Technician in Programming',
          institution: 'Universidad Tecnológica Nacional — UTN FRA',
          status: 'Graduated (diploma in process)',
          detail: 'Web & Mobile Development, SQL/NoSQL Databases, Systems Methodology I & II (UML, GoF Patterns, DDD), Software Project Management (Stakeholders, EVM, NPV/IRR), and Data Analysis (Python, Pandas, Scikit-learn, R).',
        },
        {
          period: 'Completed',
          degree: 'High School Diploma in Economics & Administration',
          institution: 'Secondary Education',
          status: 'Completed',
          detail: 'Analytical foundation in business administration, economics, and organizational processes.',
        },
      ],
    },
    languagesTitle: { es: 'Idiomas', en: 'Languages' },
    languagesValue: {
      es: 'Español (Nativo) · Inglés (Básico — lectura de documentación técnica, en formación continua)',
      en: 'Spanish (Native) · English (Basic — technical documentation reading, actively improving)',
    },

    contactIndex: '04',
    contactTitle: {
      es: '¿Hablamos sobre tu equipo o proyecto?',
      en: 'Let\'s talk about your team or project.',
    },
    contactLead: {
      es: 'Abierto a oportunidades Junior en Desarrollo Full-Stack / Backend / Frontend, Análisis Funcional de Sistemas, Análisis de Datos o Gestión de Proyectos IT.',
      en: 'Open to Junior opportunities across Full-Stack / Backend / Frontend Development, Functional Systems Analysis, Data Analysis, or IT Project Management.',
    },
    copyEmail: { es: 'Copiar email', en: 'Copy email' },
    emailCopied: { es: 'Email copiado', en: 'Email copied' },
    sendEmail: { es: 'Escribir correo', en: 'Send email' },
  },
  footer: {
    builtWith: {
      es: 'Diseñado y desarrollado con Angular 22 · Banfield, Buenos Aires',
      en: 'Designed & engineered with Angular 22 · Banfield, Buenos Aires',
    },
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cineflow',
    category: 'frontend',
    categoryLabel: { es: 'Realtime · PostgreSQL', en: 'Realtime · PostgreSQL' },
    year: '2026',
    title: 'CineFlow',
    subtitle: {
      es: 'Sistema integral de boletería y gestión de cine',
      en: 'Real-time cinema ticketing & operations platform',
    },
    description: {
      es: 'Plataforma web de venta de entradas y confitería sincronizada en tiempo real con Supabase Realtime, emisión de tickets en PDF con QR, escáner operativo por cámara y reportes ejecutivos.',
      en: 'Cinema ticketing and concession web platform synchronized live with Supabase Realtime, automated PDF+QR ticket generation, camera QR scanner terminal, and executive exports.',
    },
    highlights: {
      es: [
        'Mapa interactivo de 20 filas en vivo vía WebSockets con algoritmo anti-butacas huérfanas.',
        'Tickets PDF con código QR único y terminal de empleado (html5-qrcode) para validar sala y candy.',
        'Buffer automático de 30 min de limpieza, exportación PDF/Excel (BOM UTF-8) y tests en Vitest.',
      ],
      en: [
        'Live 20-row interactive seat map via WebSockets with isolated orphan-seat prevention algorithm.',
        'Automated PDF+QR tickets and employee webcam scanner (html5-qrcode) for theater & candy.',
        'Automated 30-min cleaning buffer, PDF/Excel (UTF-8 BOM) reports, and Vitest unit tests.',
      ],
    },
    stack: ['Angular', 'TypeScript', 'Supabase', 'PostgreSQL', 'Realtime', 'jsPDF', 'QR', 'Vitest'],
    surfaceImage: '/images/surface-slate.jpg',
    slides: [
      { src: '/images/projects/cineflow-cartelera.jpg', label: { es: 'Cartelera', en: 'Now Showing' } },
      { src: '/images/projects/cineflow-candy.jpg', label: { es: 'Candy Bar', en: 'Candy Bar' } },
      { src: '/images/projects/cineflow-preventa.jpg', label: { es: 'Preventa', en: 'Presale' } },
    ],
    liveUrl: 'https://cineflow-app.vercel.app/',
    repoUrl: 'https://github.com/Ezequielzap/cineflow-app',
  },
  {
    id: 'chatflow',
    category: 'fullstack',
    categoryLabel: { es: 'Full-Stack · PWA', en: 'Full-Stack · PWA' },
    year: '2026',
    title: 'ChatFlow',
    subtitle: {
      es: 'Red social progresiva con analítica en MongoDB',
      en: 'Progressive social network with MongoDB analytics',
    },
    description: {
      es: 'Red social Full-Stack desplegada en producción (Vercel + Render) con autenticación JWT, carga de medios por streams en Cloudinary, comentarios paginados, panel administrativo y soporte PWA instalable.',
      en: 'Production-deployed Full-Stack social network (Vercel + Render) featuring JWT auth, Cloudinary stream uploads, paginated comments, admin analytics, and installable PWA support.',
    },
    highlights: {
      es: [
        'JWT stateless con JwtAuthGuard, AdminGuard, @UsuarioActual e interceptor Bearer en Angular.',
        'Subida multimedia con rollback en Cloudinary, likes atómicos ($addToSet/$pull) y edición HTTP 403.',
        '3 Aggregation Pipelines en MongoDB Atlas alimentando gráficos Chart.js filtrables por fechas.',
      ],
      en: [
        'Stateless JWT with JwtAuthGuard, AdminGuard, @UsuarioActual, and Angular Bearer interceptor.',
        'Cloudinary stream uploads with rollback cleanup, atomic likes ($addToSet/$pull), and HTTP 403 edits.',
        '3 MongoDB Atlas Aggregation Pipelines powering date-filtered Chart.js executive charts.',
      ],
    },
    stack: ['Angular', 'TypeScript', 'NestJS', 'MongoDB', 'JWT', 'Chart.js', 'Cloudinary', 'PWA'],
    surfaceImage: '/images/surface-obsidian.jpg',
    liveUrl: 'https://chatflow-red-social.vercel.app/',
    repoUrl: 'https://github.com/Ezequielzap/chatflow-red-social',
  },
  {
    id: 'atae',
    category: 'mobile',
    categoryLabel: { es: 'Mobile · Android', en: 'Mobile · Android' },
    year: '2026',
    title: 'ATAE',
    subtitle: {
      es: 'App móvil multi-rol de operación gastronómica',
      en: 'Multi-role restaurant operations mobile app',
    },
    description: {
      es: 'Aplicación móvil híbrida para Android construida con Ionic 9, Angular y Capacitor 8 para coordinar clientes, mozos, cocina, barra y administración en tiempo real.',
      en: 'Hybrid Android mobile application built with Ionic 9, Angular, and Capacitor 8 coordinating customers, waiters, kitchen, bar, and management in real time.',
    },
    highlights: {
      es: [
        'Integración nativa de cámara y escáner QR (MLKit) para asignar mesas y validar pedidos.',
        'Flujo operativo sincronizado sobre Supabase con seguimiento de estados entre sectores.',
        'Encuestas de satisfacción, gestión de propinas y panel estadístico en Chart.js.',
      ],
      en: [
        'Native camera and MLKit QR scanner integration for table assignment and order checks.',
        'Synchronized operational workflow on Supabase tracking live status across kitchen and bar.',
        'Satisfaction surveys, tipping workflow, and operational charts built with Chart.js.',
      ],
    },
    stack: ['Ionic 9', 'Angular', 'Capacitor 8', 'MLKit QR', 'Supabase', 'Chart.js', 'Android'],
    surfaceImage: '/images/surface-sand.jpg',
    badgeNote: { es: 'Proyecto en equipo', en: 'Team project' },
  },
  {
    id: 'dataclean',
    category: 'fullstack',
    categoryLabel: { es: 'Python · FastAPI · ML', en: 'Python · FastAPI · ML' },
    year: '2026',
    title: 'DataClean',
    subtitle: {
      es: 'Auditoría, limpieza estadística y regresión lineal web',
      en: 'Web data auditing, statistical cleaning & linear regression',
    },
    description: {
      es: 'Plataforma Full-Stack de análisis de datos desplegada en producción (Vercel + Render con Docker) para subir archivos CSV/Excel, auditar calidad, limpiar anomalías y entrenar modelos de Regresión Lineal en vivo.',
      en: 'Production-deployed Full-Stack data platform (Vercel + Render with Docker) to upload CSV/Excel datasets, audit data quality, clean anomalies, and train live Linear Regression models.',
    },
    highlights: {
      es: [
        'Diagnóstico automático con Pandas y SciPy: puntaje de calidad (0–100%), nulos, duplicados y outliers (IQR / Z-Score).',
        'Limpieza configurable en orden estadístico riguroso con comparativo Antes/Después y exportación CSV UTF-8 BOM para Excel.',
        'Regresión Lineal Múltiple en Scikit-learn (R², MAE, RMSE), predicción en vivo, tests en Pytest y contenedor Docker.',
      ],
      en: [
        'Automated audit with Pandas & SciPy: quality score (0–100%), missing values, duplicates, and IQR / Z-Score outliers.',
        'Configurable cleaning in strict statistical order with Before/After diff and Excel-ready UTF-8 BOM CSV export.',
        'Scikit-learn Multiple Linear Regression (R², MAE, RMSE), live prediction form, Pytest suite, and Docker container.',
      ],
    },
    stack: ['Python', 'FastAPI', 'Pandas', 'Scikit-learn', 'Angular', 'Chart.js', 'Docker', 'Pytest'],
    surfaceImage: '/images/surface-slate.jpg',
    liveUrl: 'https://dataclean-gamma.vercel.app/',
    repoUrl: 'https://github.com/Ezequielzap/dataclean',
  },
];

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

export const STACK_GROUPS: StackGroup[] = [
  {
    index: '01',
    title: { es: 'Frontend & Mobile', en: 'Frontend & Mobile' },
    items: [
      { label: 'Angular', iconUrl: `${DEVICON}/angular/angular-original.svg` },
      { label: 'TypeScript', iconUrl: `${DEVICON}/typescript/typescript-original.svg` },
      { label: 'JavaScript', iconUrl: `${DEVICON}/javascript/javascript-original.svg` },
      { label: 'Ionic', iconUrl: `${DEVICON}/ionic/ionic-original.svg` },
      { label: 'Capacitor', iconUrl: `${DEVICON}/capacitor/capacitor-original.svg` },
      { label: 'HTML5', iconUrl: `${DEVICON}/html5/html5-original.svg` },
      { label: 'CSS3', iconUrl: `${DEVICON}/css3/css3-original.svg` },
      { label: 'PWA', customIcon: 'pwa' },
      { label: 'Chart.js', customIcon: 'chart' },
    ],
  },
  {
    index: '02',
    title: { es: 'Backend, Datos & Cloud', en: 'Backend, Databases & Cloud' },
    items: [
      { label: 'NestJS', iconUrl: `${DEVICON}/nestjs/nestjs-original.svg` },
      { label: 'Node.js', iconUrl: `${DEVICON}/nodejs/nodejs-original.svg` },
      { label: 'FastAPI', iconUrl: `${DEVICON}/fastapi/fastapi-original.svg` },
      { label: 'Express', iconUrl: `${DEVICON}/express/express-original.svg`, invertInDark: true },
      { label: 'Docker', iconUrl: `${DEVICON}/docker/docker-original.svg` },
      { label: 'MongoDB', iconUrl: `${DEVICON}/mongodb/mongodb-original.svg` },
      { label: 'PostgreSQL', iconUrl: `${DEVICON}/postgresql/postgresql-original.svg` },
      { label: 'Supabase', iconUrl: `${DEVICON}/supabase/supabase-original.svg` },
      { label: 'MySQL', iconUrl: `${DEVICON}/mysql/mysql-original.svg` },
      { label: 'JWT', customIcon: 'jwt' },
      { label: 'Vercel', iconUrl: `${DEVICON}/vercel/vercel-original.svg`, invertInDark: true },
      { label: 'Cloudinary', customIcon: 'cloud' },
    ],
  },
  {
    index: '03',
    title: { es: 'Análisis de Sistemas & POO', en: 'Systems Analysis & OOP' },
    items: [
      { label: 'Java', iconUrl: `${DEVICON}/java/java-original.svg` },
      { label: 'Git', iconUrl: `${DEVICON}/git/git-original.svg` },
      { label: 'GitHub', iconUrl: `${DEVICON}/github/github-original.svg`, invertInDark: true },
      { label: 'Vitest', iconUrl: `${DEVICON}/vitest/vitest-original.svg` },
      { label: 'Pytest', iconUrl: `${DEVICON}/pytest/pytest-original.svg` },
      { label: 'Postman', iconUrl: `${DEVICON}/postman/postman-original.svg` },
      { label: 'UML', customIcon: 'uml' },
      { label: 'Patrones GoF', customIcon: 'patterns' },
      { label: 'DDD', customIcon: 'ddd' },
      { label: 'Requerimientos', customIcon: 'requirements' },
    ],
  },
  {
    index: '04',
    title: { es: 'Datos & Gestión IT', en: 'Data & IT Management' },
    items: [
      { label: 'Python', iconUrl: `${DEVICON}/python/python-original.svg` },
      { label: 'Pandas', iconUrl: `${DEVICON}/pandas/pandas-original.svg` },
      { label: 'NumPy', iconUrl: `${DEVICON}/numpy/numpy-original.svg` },
      { label: 'Scikit-learn', iconUrl: `${DEVICON}/scikitlearn/scikitlearn-original.svg` },
      { label: 'R', iconUrl: `${DEVICON}/r/r-original.svg` },
      { label: 'Gestión IT', customIcon: 'management' },
      { label: 'EVM · VAN/TIR', customIcon: 'finance' },
      { label: 'Stakeholders', customIcon: 'requirements' },
    ],
  },
];
