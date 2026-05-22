import { Project, Skill, Experience, NavItem } from '../types';

export const navItems: NavItem[] = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Sobre mí', href: '#about' },
  { label: 'Habilidades', href: '#skills' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Experiencia', href: '#experience' },
  { label: 'Contacto', href: '#contact' },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Plataforma de comercio electrónico completa con carrito de compras, pagos y panel de administración.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    image: 'ecommerce',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'Dashboard Analytics',
    description: 'Panel de análisis de datos en tiempo real con gráficos interactivos y reportes exportables.',
    tags: ['TypeScript', 'D3.js', 'Python', 'FastAPI'],
    image: 'dashboard',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 3,
    title: 'App de Gestión de Tareas',
    description: 'Aplicación colaborativa de gestión de proyectos con tableros Kanban y notificaciones en tiempo real.',
    tags: ['React', 'Socket.io', 'MongoDB', 'Express'],
    image: 'tasks',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 4,
    title: 'API REST Microservicios',
    description: 'Arquitectura de microservicios con autenticación JWT, rate limiting y documentación Swagger.',
    tags: ['Node.js', 'Docker', 'Redis', 'Kubernetes'],
    image: 'api',
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    id: 5,
    title: 'Blog Personal',
    description: 'Blog con CMS headless, SEO optimizado, modo oscuro y soporte multiidioma.',
    tags: ['Next.js', 'Contentful', 'Tailwind', 'Vercel'],
    image: 'blog',
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    id: 6,
    title: 'App Móvil Fitness',
    description: 'Aplicación de seguimiento de ejercicios con planes personalizados y estadísticas de progreso.',
    tags: ['React Native', 'TypeScript', 'Firebase', 'Redux'],
    image: 'fitness',
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
];

export const skills: Skill[] = [
  // Frontend
  { name: 'React', level: 92, category: 'frontend', icon: '⚛️' },
  { name: 'TypeScript', level: 88, category: 'frontend', icon: '🔷' },
  { name: 'Next.js', level: 85, category: 'frontend', icon: '▲' },
  { name: 'CSS / Tailwind', level: 90, category: 'frontend', icon: '🎨' },
  // Backend
  { name: 'Node.js', level: 87, category: 'backend', icon: '🟢' },
  { name: 'Python', level: 80, category: 'backend', icon: '🐍' },
  { name: 'PostgreSQL', level: 82, category: 'backend', icon: '🐘' },
  { name: 'MongoDB', level: 78, category: 'backend', icon: '🍃' },
  // Tools
  { name: 'Git / GitHub', level: 90, category: 'tools', icon: '🔧' },
  { name: 'Docker', level: 75, category: 'tools', icon: '🐳' },
  { name: 'AWS', level: 70, category: 'tools', icon: '☁️' },
  { name: 'Figma', level: 72, category: 'tools', icon: '🎭' },
];

export const experiences: Experience[] = [
  {
    id: 1,
    company: 'Tech Solutions S.A.',
    role: 'Senior Full Stack Developer',
    period: '2022 – Presente',
    description: [
      'Lideré el desarrollo de una plataforma SaaS usada por +50,000 usuarios activos.',
      'Reduje el tiempo de carga en un 40% mediante optimización de queries y caché con Redis.',
      'Mentoré a un equipo de 4 desarrolladores junior.',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'AWS', 'PostgreSQL'],
  },
  {
    id: 2,
    company: 'Digital Agency XYZ',
    role: 'Frontend Developer',
    period: '2020 – 2022',
    description: [
      'Desarrollé más de 15 sitios web y aplicaciones para clientes de distintas industrias.',
      'Implementé diseños responsivos con accesibilidad WCAG 2.1 AA.',
      'Integré APIs de terceros: Stripe, Google Maps, Twilio.',
    ],
    technologies: ['React', 'Vue.js', 'JavaScript', 'SASS', 'Figma'],
  },
  {
    id: 3,
    company: 'Startup Innovate',
    role: 'Junior Developer',
    period: '2019 – 2020',
    description: [
      'Participé en el desarrollo de una app móvil con React Native desde cero.',
      'Colaboré en la migración de una app legacy de jQuery a React.',
      'Escribí pruebas unitarias e integración con Jest y Testing Library.',
    ],
    technologies: ['React Native', 'JavaScript', 'Firebase', 'Jest'],
  },
];
