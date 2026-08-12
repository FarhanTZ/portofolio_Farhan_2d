import { PlayerStats, ProjectItem, SkillTool, HistoryMilestone, LoungeMessage } from '../types';

export const INITIAL_PLAYER_STATS: PlayerStats = {
  name: 'PLAYER_01',
  role: 'FULLSTACK_ARCHITECT',
  loc: 124000,
  coffee: 892,
  exp: 99,
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4NKSkb0nOtgbAHgb-XnGH5KThbwtVHtynCnr29oAVAvn-50WsRnjnY3-J1Kmf60vMs8uY4GOylSwp9C7kTPXEXigeVL0iBpWMXq3SMiNpTtiNKNN53GE9MxvC7-atUBxkg-iMVB0IuRTQCbEm2Clk16ezLV0VoHQQL4jQeccK_udkECz5TOrqdXSk4IZ-ocVyUbulXPQBHVC5fF7Yeim0fCsMPxbetKv7Q9gK9wicPnSepVHKgb4',
};

export const HERO_CHARACTER_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsEhP0_5O7BJ3kb2-ujl14RX5lomCaN-wnsmeKr_UWhR5qULNp8T8AC4UvaP8WkushSO1-quNh3oR_zKDDCAIZFUszExMfgj0jfMw_L1Z1XHTzgWQAsvAmGpGphSU9bL64ub8uCmu_t26AaSOpQzhx90-BiLoNFyYjEkQVFSM3Rrfm-mkimrGNHZQWdiCAyZWjsk_GkZP2lrg7uN4jC4UjCgo8vYxgY_ac0qQ9NJOCOHh086ZvwaI';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'prj-01',
    nodeCode: 'PRJ_01',
    title: 'E-Commerce High-Throughput API',
    category: 'Full-Stack',
    description: 'Ultra low-latency payment and inventory engine built for high-concurrency peak traffic periods.',
    fullOverview: 'Engineered a microservices-based e-commerce backend utilizing distributed caching, rate-limiting algorithms, and event-driven architecture. Handles 50,000+ requests per second with sub-10ms response times.',
    metrics: '99.99% Uptime // 50k RPS // Sub-10ms Latency',
    techStack: ['Node.js', 'PostgreSQL', 'Redis', 'Docker', 'GraphQL', 'TypeScript'],
    status: 'ONLINE',
    demoUrl: 'https://github.com/farhantriputra/e-comm-api',
    githubUrl: 'https://github.com/farhantriputra/e-comm-api',
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    features: [
      'Event-driven order processing via Redis Pub/Sub',
      'Optimistic locking for inventory contention',
      'JWT and OAuth2 authentication layer with refresh tokens',
      'Full OpenAPI specification & Automated end-to-end integration tests'
    ]
  },
  {
    id: 'prj-02',
    nodeCode: 'PRJ_02',
    title: 'Cyberpunk Mobile UI Framework',
    category: 'Mobile UI',
    description: 'Futuristic cross-platform mobile UI library with retro-brutalist widgets and 60fps animations.',
    fullOverview: 'Designed and developed a custom mobile UI component library featuring haptic feedback bindings, neon theme engines, and customized GLSL shader background canvas bindings.',
    metrics: '12.4k Downloads // 60 FPS Canvas Rendering',
    techStack: ['React Native', 'TypeScript', 'Tailwind CSS', 'Reanimated', 'Figma'],
    status: 'ONLINE',
    demoUrl: 'https://github.com/farhantriputra/cyberpunk-mobile-ui',
    githubUrl: 'https://github.com/farhantriputra/cyberpunk-mobile-ui',
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    features: [
      '30+ customizable retro-brutalist components',
      'Dynamic light/dark/neon theme palette generator',
      'Gesture-driven interactive HUD drawers and bottom sheets',
      'Built-in audio synthesizer hook for retro haptic sound feedback'
    ]
  },
  {
    id: 'prj-03',
    nodeCode: 'PRJ_03',
    title: 'Real-time Data Visualization Engine',
    category: 'Data Vis',
    description: 'WebGL-powered interactive metrics dashboard rendering 100k+ real-time telemetry nodes.',
    fullOverview: 'Built a high-frequency trading and telemetry telemetry visualizer capable of rendering massive data graphs without dropping frame rates using custom WebGL shaders and Web Workers.',
    metrics: '100,000+ Active Nodes // WebGL Accelerated',
    techStack: ['React', 'Three.js', 'D3.js', 'WebSockets', 'Tailwind CSS'],
    status: 'ONLINE',
    demoUrl: 'https://github.com/farhantriputra/data-vis-engine',
    githubUrl: 'https://github.com/farhantriputra/data-vis-engine',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    features: [
      '3D Isometric graph navigation using Three.js',
      'WebSocket bi-directional live telemetry streaming',
      'Custom D3 chart overlays for time-series trend analysis',
      'Exportable snapshot engine for PDF and PNG audit reports'
    ]
  },
  {
    id: 'prj-04',
    nodeCode: 'PRJ_04',
    title: 'AI Multi-Agent Task Synthesizer',
    category: 'AI & System',
    description: 'Serverless LLM orchestrator for distributed asynchronous developer task execution.',
    fullOverview: 'Developed an intelligent pipeline leveraging Gemini API to automate code review, test case generation, and documentation generation with custom human-in-the-loop review steps.',
    metrics: '4.8x Dev Speedup // 98% Test Coverage',
    techStack: ['Gemini API', 'Express', 'TypeScript', 'Node.js', 'Vite'],
    status: 'ONLINE',
    demoUrl: 'https://github.com/farhantriputra/ai-task-synthesizer',
    githubUrl: 'https://github.com/farhantriputra/ai-task-synthesizer',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    features: [
      'Gemini 2.5/3.0 function calling integration for automated code refactoring',
      'Real-time SSE (Server-Sent Events) streaming log interface',
      'Structured schema generation for automated pull requests',
      'Cost-optimized token caching and context pruning engine'
    ]
  }
];

export const SKILLS_DATA: SkillTool[] = [
  {
    id: 'skill-react',
    name: 'REACT / NEXT.JS',
    type: 'FRONTEND',
    subtitle: 'DOM_MANIPULATION',
    levelText: '90%',
    proficiencyPercent: 90,
    iconName: 'javascript',
    description: 'Deep mastery of React 19, Next.js App Router, SSR/SSG, custom hooks, state synchronization, and render performance tuning.',
    keyProjects: ['Neon Craftsman Portfolio', 'E-Commerce High-Throughput API', 'Data Visualization Engine']
  },
  {
    id: 'skill-tailwind',
    name: 'TAILWIND CSS',
    type: 'FRONTEND',
    subtitle: 'STYLE_PROCESSOR',
    levelText: '80%',
    proficiencyPercent: 80,
    iconName: 'css',
    description: 'Pixel-perfect CSS architecture, Tailwind v4 design tokens, custom responsive grid systems, scanlines, and CRT animations.',
    keyProjects: ['Cyberpunk Mobile UI', 'Neon Craftsman Design System']
  },
  {
    id: 'skill-figma',
    name: 'FIGMA',
    type: 'DESIGN',
    subtitle: 'UI/UX CANVAS',
    levelText: 'LVL.85',
    proficiencyPercent: 85,
    iconName: 'architecture',
    description: 'High-fidelity wireframing, isometric component systems, auto-layout mastery, interactive prototyping, and design-to-code design tokens.',
    keyProjects: ['Cyberpunk Mobile UI', 'Neon Craftsman Blueprint']
  },
  {
    id: 'skill-illustrator',
    name: 'ILLUSTRATOR',
    type: 'DESIGN',
    subtitle: 'VECTOR GRAPHICS',
    levelText: 'LVL.70',
    proficiencyPercent: 70,
    iconName: 'polyline',
    description: 'Vector artwork, pixel-grid icon design, custom SVG logos, isometric sprites, and asset production for web and gaming.',
    keyProjects: ['16-Bit Pixel Avatars', 'Neon Brand Identity']
  },
  {
    id: 'skill-postgres',
    name: 'POSTGRESQL',
    type: 'BACKEND',
    subtitle: 'DATABASE_ENGINE',
    levelText: 'CAPACITY: 90%',
    proficiencyPercent: 90,
    iconName: 'database',
    description: 'Relational database schema modeling, complex SQL queries, index optimization, JSONB document querying, and transaction management.',
    keyProjects: ['High-Throughput E-Commerce API', 'User Analytics Engine']
  },
  {
    id: 'skill-node',
    name: 'NODE.JS / EXPRESS',
    type: 'BACKEND',
    subtitle: 'SERVER_RUNTIME',
    levelText: 'PROCESSING: 85%',
    proficiencyPercent: 85,
    iconName: 'memory',
    description: 'Asynchronous event loops, RESTful & GraphQL backend APIs, microservices communication, stream processing, and server-side TypeScript.',
    keyProjects: ['E-Commerce API', 'AI Multi-Agent Synthesizer']
  },
  {
    id: 'skill-aws',
    name: 'AWS CLOUD',
    type: 'BACKEND',
    subtitle: 'INFRASTRUCTURE',
    levelText: 'UPLINK: 75%',
    proficiencyPercent: 75,
    iconName: 'cloud',
    description: 'Serverless Lambda functions, ECS container deployment, CloudFront CDN distribution, S3 asset buckets, and API Gateway route management.',
    keyProjects: ['Global CDN Deployment', 'Serverless Microservices']
  }
];

export const HISTORY_DATA: HistoryMilestone[] = [
  {
    id: 'hist-01',
    code: 'EXP: 2020-2024',
    title: 'SENIOR_DEV',
    subtitle: 'CYBER_CORP INC.',
    period: '2020 - 2024',
    icon: 'terminal',
    description: 'Architected scalable microservices using Go, Rust, and Node.js. Decreased latency by 40% across mainframes and optimized high-concurrency message queues.',
    details: [
      'Led a core engineering team of 8 full-stack developers in rebuilding enterprise cloud infrastructure.',
      'Designed zero-downtime database migration pipelines processing over 10M records daily.',
      'Reduced average cloud infrastructure spend by 32% through container orchestration and serverless auto-scaling.',
      'Mentored junior engineers and standardized strict CI/CD pipelines and unit testing mandates.'
    ],
    technologies: ['RUST', 'K8S', 'GO', 'NODE.JS', 'POSTGRESQL', 'DOCKER'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnSSbHtvyt-nAxBjExphFr4ik3OyW948gvhchUp6tV2Q_GP40JH1mQRK_OdC7vWC_1xJbUNOtSXZXwYU9tH45PUPW5jp8SV-VFHKL7MSVMyq4zmre9yBETGtGQwCGGboT2qLYglMbE9a5E7Oszl6cg54ce3FWnEnVzlOr8EssKfdFreFHQgc-_h4I9hfkTgwOlRa45ELfiyyJs0ARt_OgXbalVMrttGOEaYmcBjm0YbzHV4l6Ph2Y'
  },
  {
    id: 'hist-02',
    code: 'EDU: 2016-2020',
    title: 'CS_DEGREE',
    subtitle: 'NEO_TOKYO UNIV',
    period: '2016 - 2020',
    icon: 'school',
    description: 'Specialized in distributed systems, algorithmic optimization, and human-computer interaction (HCI). Graduated with High Honors.',
    details: [
      'Published research paper on real-time graph rendering algorithms in web browsers.',
      'President of Computer Science Society; organized annual hackathons with 500+ participants.',
      'Relevant Coursework: Distributed Systems, Advanced Operating Systems, Computer Graphics (WebGL), Compiler Design.'
    ],
    technologies: ['C++', 'ALGO', 'WEBGL', 'PYTHON', 'DATA STRUCTURES'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJdQq9DDGYPY2hm7k0N8EX8RNv3Mh_anI7nu6QP312uuEc9Qp6DBH0efk55lPZ8vFA8d8npqRWVre53_kQrhX8duP3cJL3iGgZfW7T3Ei2nsEFhuFVPgTVpq4GqthFBOchwlnuWvOXEZJHjVKOi0OufCgC3AlSXs8wgA9CXvYMJzA3-CA2kJ4hCPd071ywmaJwn_TuVgmNcuv4R5HpB_cuIWUI2n7PNLzYMYS3H6BK-WsYNEiGxDo'
  },
  {
    id: 'hist-03',
    code: 'ACHIEVEMENT: 2024',
    title: 'GLOBAL_HACKATHON',
    subtitle: '1ST PLACE WINNER',
    period: '2024',
    icon: 'trophy',
    description: 'Awarded 1st place out of 1,200 participants for building an AI-assisted real-time collaborative workspace app.',
    details: [
      'Built a full prototype in 48 hours utilizing WebSockets, Canvas API, and Gemini AI synthesis.',
      'Recognized for exceptional UI craftsmanship, low-latency collaboration engine, and accessibility.'
    ],
    technologies: ['GEMINI_API', 'WEBSOCKETS', 'CANVAS', 'TAILWIND']
  },
  {
    id: 'hist-04',
    code: 'LOCKED: FUTURE',
    title: 'LOCKED_ACHIEVEMENT',
    subtitle: 'CLASSIFIED_MODULE',
    period: 'FUTURE',
    icon: 'lock',
    description: 'More history modules are encrypted. Access denied. Currently engineering next-gen spatial web experiences.',
    details: ['Keep exploring the matrix to unlock future milestones!'],
    technologies: ['WEBGPU', 'AI_AGENTS', 'QUANTUM_COMPUTING'],
    isLocked: true
  }
];

export const INITIAL_LOUNGE_MESSAGES: LoungeMessage[] = [
  {
    id: 'msg-01',
    senderName: 'CyberRecruiter_01',
    email: 'recruiter@techcorp.io',
    company: 'NeoTech Labs',
    message: 'Love the retro 16-bit UI craftsman vibe! We have an opening for a Principal Full-Stack Architect.',
    timestamp: '2026-08-03 16:20:00'
  },
  {
    id: 'msg-02',
    senderName: 'Alex_V',
    email: 'alex@designcraft.dev',
    company: 'Pixel Studio',
    message: 'Awesome work on the isometric rendering and CRT scanline effects. Let us collaborate on a project!',
    timestamp: '2026-08-03 14:10:00'
  }
];
