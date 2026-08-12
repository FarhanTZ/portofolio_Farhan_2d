import { PlayerStats, ProjectItem, SkillTool, HistoryMilestone, LoungeMessage } from '../types';
import fotoIjazah from '../assets/Foto_Ijazah.jpeg';

export const INITIAL_PLAYER_STATS: PlayerStats = {
  name: 'FARHAN_TZ',
  role: 'SOFTWARE_ENGINEER',
  loc: 154200,
  coffee: 942,
  exp: 99,
  avatarUrl: fotoIjazah,
};

export const HERO_CHARACTER_IMAGE = fotoIjazah;

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'prj-01',
    nodeCode: 'PRJ_01',
    title: 'Event Booking System - Malang Creative Center',
    category: 'Full-Stack',
    description: 'Sistem pemesanan ruangan gedung multi-role terintegrasi untuk Malang Creative Center.',
    fullOverview: 'Merancang dan mengimplementasikan sistem pemesanan ruangan gedung multi-role yang memisahkan alur kerja antar divisi (Marketing, Front Office, Media Production, Duty Officer, Super Admin). Dilengkapi fitur Multi-Booking, alur verifikasi ruangan, integrasi QR Code check-in/out otomatis, serta pemantauan ruangan virtual 360°.',
    metrics: 'Multi-Role Workflow // Virtual 360° // QR Check-In',
    techStack: ['Laravel', 'Go', 'MySQL', 'QR Code', 'Virtual Tour 360°', 'REST API'],
    status: 'ONLINE',
    demoUrl: 'https://github.com/FarhanTZ',
    githubUrl: 'https://github.com/FarhanTZ',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    features: [
      'Alur kerja terintegrasi multi-role (Marketing, FO, Media Production, Duty Officer, Super Admin)',
      'Sistem Multi-Booking dan verifikasi ruangan berjenjang',
      'Integrasi QR Code untuk check-in & check-out pengunjung/penyewa otomatis',
      'Integrasi Virtual Tour 360° untuk eksplorasi ruangan gedung secara interaktif'
    ]
  },
  {
    id: 'prj-02',
    nodeCode: 'PRJ_02',
    title: 'Visitor Counter & CPG Analytics Dashboard - MCC',
    category: 'AI & Data Analytics',
    description: 'Sistem pemantauan pengunjung CPG berbasis AI (YOLOv8s) dan dashboard visualisasi real-time.',
    fullOverview: 'Mengembangkan sistem pendataan pengunjung terpadu berbasis AI (YOLOv8s) melalui kamera dan form digital Front Office CPG. Membangun dashboard visualisasi data terintegrasi lintas divisi (Front Office, Media Production, Marketing) untuk pemantauan keramaian secara real-time dan analisis operasional gedung.',
    metrics: 'AI Detection // YOLOv8s // Real-Time Analytics',
    techStack: ['Python', 'YOLOv8s AI', 'Web Dashboard', 'Data Analytics', 'REST API'],
    status: 'ONLINE',
    demoUrl: 'https://github.com/FarhanTZ',
    githubUrl: 'https://github.com/FarhanTZ',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    features: [
      'Deteksi & penghitung jumlah pengunjung otomatis menggunakan model AI YOLOv8s',
      'Kustomisasi form digital Front Office CPG untuk pencatatan data pengunjung',
      'Dashboard visualisasi interaktif lintas divisi (FO, Media, Marketing)',
      'Analisis pola keramaian gedung & laporan tren operasional harian/bulanan'
    ]
  },
  {
    id: 'prj-03',
    nodeCode: 'PRJ_03',
    title: 'Glupulse - Health Monitoring Mobile Application',
    category: 'Mobile App',
    description: 'Aplikasi mobile pemantauan kesehatan & rekomendasi berbasis AI untuk penderita diabetes.',
    fullOverview: 'Memimpin tim pengembangan dan merancang arsitektur aplikasi mobile pemantauan kesehatan menggunakan Flutter dengan menerapkan Clean Architecture dan Cubit state management. Dilengkapi sistem AI yang memberikan rekomendasi pola makan dan aktivitas fisik yang dipersonalisasi bagi penderita diabetes (Tugas Akhir BINUS University).',
    metrics: 'Clean Architecture // Cubit State // AI Recommendation',
    techStack: ['Flutter', 'Dart', 'Clean Architecture', 'Cubit', 'AI Recommendation', 'REST API'],
    status: 'ONLINE',
    demoUrl: 'https://github.com/FarhanTZ',
    githubUrl: 'https://github.com/FarhanTZ',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    features: [
      'Arsitektur skala besar dengan Flutter Clean Architecture & Cubit State Management',
      'Rekomendasi makanan dan aktivitas fisik berbasis Artificial Intelligence',
      'Pelacakan kadar gula darah & pemantauan kesehatan secara real-time',
      'Desain antarmuka responsif dan ramah pengguna dengan integrasi RESTful API'
    ]
  },
  {
    id: 'prj-04',
    nodeCode: 'PRJ_04',
    title: 'Cyberpunk 2D Neon Craftsman Portfolio',
    category: 'Web App',
    description: 'Portofolio interaktif 2D bertema Cyberpunk/Neon dengan HUD, audio synthesizer, dan sistem zone.',
    fullOverview: 'Portofolio web interaktif berbasis React 19, Tailwind CSS v4, dan TypeScript yang menyajikan pengalaman eksplorasi 2D ala sci-fi game HUD. Dilengkapi dengan efek suara Web Audio API, modul interaktif (Lab, Workshop, History, Lounge), CLI Terminal, dan modal dokumen profesional.',
    metrics: '60 FPS Canvas // Interactive HUD // Web Audio Synth',
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Web Audio API'],
    status: 'ONLINE',
    demoUrl: 'https://github.com/FarhanTZ',
    githubUrl: 'https://github.com/FarhanTZ',
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    features: [
      'Antarmuka interaktif HUD 2D dengan efek Scanline & Glitch CRT',
      'Web Audio Synthesizer untuk feedback suara tombol dan navigasi',
      'Terminal CLI bawaan untuk akses command cepat (help, clear, zone, dll)',
      'Modal Recruiter Resume interaktif untuk mengunduh CV dan melihat profil'
    ]
  }
];

export const SKILLS_DATA: SkillTool[] = [
  {
    id: 'skill-flutter',
    name: 'FLUTTER / DART',
    type: 'FRONTEND',
    subtitle: 'MOBILE_FRAMEWORK',
    levelText: '90%',
    proficiencyPercent: 90,
    iconName: 'javascript',
    description: 'Spesialisasi aplikasi mobile Android/iOS menggunakan Flutter, Clean Architecture, Cubit state management, dan integrasi REST API.',
    keyProjects: ['Glupulse Mobile App']
  },
  {
    id: 'skill-react-web',
    name: 'REACT 19 / TAILWIND CSS',
    type: 'FRONTEND',
    subtitle: 'WEB_FRAMEWORK',
    levelText: '85%',
    proficiencyPercent: 85,
    iconName: 'javascript',
    description: 'Pengembangan antarmuka web modern & responsif menggunakan React 19, TypeScript, Tailwind CSS v4, dan Web Audio API.',
    keyProjects: ['Cyberpunk 2D Neon Craftsman Portfolio', 'MCC Web Dashboard']
  },
  {
    id: 'skill-laravel',
    name: 'LARAVEL (PHP)',
    type: 'BACKEND',
    subtitle: 'BACKEND_FRAMEWORK',
    levelText: '88%',
    proficiencyPercent: 88,
    iconName: 'memory',
    description: 'Pengembangan RESTful API skala enterprise, arsitektur database Eloquent ORM, multi-role auth, dan manajemen backend.',
    keyProjects: ['Event Booking System - MCC']
  },
  {
    id: 'skill-golang',
    name: 'GO (GOLANG)',
    type: 'BACKEND',
    subtitle: 'HIGH_PERFORMANCE_LANG',
    levelText: '82%',
    proficiencyPercent: 82,
    iconName: 'memory',
    description: 'Pembangunan microservices berkinerja tinggi, concurrent processing, dan optimasi API response latency.',
    keyProjects: ['Event Booking API Engine - MCC']
  },
  {
    id: 'skill-python',
    name: 'PYTHON & AI (YOLOv8s)',
    type: 'BACKEND',
    subtitle: 'AI_DATA_PROCESSING',
    levelText: '85%',
    proficiencyPercent: 85,
    iconName: 'database',
    description: 'Implementasi Computer Vision dengan YOLOv8s, pengolahan data analitik, dan otomatisasi deteksi objek real-time.',
    keyProjects: ['Visitor Counter & Analytics Dashboard - MCC']
  },
  {
    id: 'skill-db',
    name: 'MYSQL / POSTGRESQL',
    type: 'BACKEND',
    subtitle: 'DATABASE_ENGINE',
    levelText: '85%',
    proficiencyPercent: 85,
    iconName: 'database',
    description: 'Perancangan skema basis data relasional, query optimization, indexing, dan integritas data multi-role.',
    keyProjects: ['MCC Event Booking System', 'Glupulse Backend']
  },
  {
    id: 'skill-architecture',
    name: 'CLEAN ARCHITECTURE & CUBIT',
    type: 'DESIGN',
    subtitle: 'SOFTWARE_DESIGN_PATTERN',
    levelText: '90%',
    proficiencyPercent: 90,
    iconName: 'architecture',
    description: 'Penerapan modul terpisah (Data, Domain, Presentation layer) dan state management terstruktur pada Flutter.',
    keyProjects: ['Glupulse Mobile App']
  },
  {
    id: 'skill-tools',
    name: 'GIT / POSTMAN / FIGMA',
    type: 'DESIGN',
    subtitle: 'DEV_TOOLS',
    levelText: '88%',
    proficiencyPercent: 88,
    iconName: 'polyline',
    description: 'Version control Git, pengujian RESTful API dengan Postman, serta perancangan UI/UX & Design System di Figma.',
    keyProjects: ['MCC Dashboard UI', 'Glupulse Prototype']
  }
];

export const HISTORY_DATA: HistoryMilestone[] = [
  {
    id: 'hist-01',
    code: 'EXP: Feb 2025 - Feb 2026',
    title: 'SOFTWARE_ENGINEER',
    subtitle: 'MALANG CREATIVE CENTER (IT SUPPORT DIV)',
    period: 'Feb 2025 - Feb 2026 (1 Tahun)',
    icon: 'terminal',
    description: 'Merancang & mengembangkan Event Booking System multi-role, Visitor Counter CPG berbasis AI (YOLOv8s), serta mengelola infrastruktur & operasional IT harian gedung MCC.',
    details: [
      'Mengembangkan Event Booking System terintegrasi multi-role (Marketing, FO, Media Production, Duty Officer, Super Admin) dengan fitur Multi-Booking, Check-in/out QR Code, dan Virtual Tour 360°.',
      'Membangun sistem pemantauan pengunjung CPG terintegrasi dengan kustomisasi form digital dan dashboard analisis data real-time untuk divisi internal.',
      'Merancang dan mengimplementasikan RESTful API berkinerja tinggi (Laravel/Go) serta mengoptimalkan skema basis data.',
      'Melakukan audit dan inventarisasi aset IT harian serta memberikan dukungan teknis operasional harian di lingkungan gedung MCC.'
    ],
    technologies: ['LARAVEL', 'GO', 'PYTHON', 'YOLOV8S', 'MYSQL', 'QR_CODE', 'REST_API'],
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hist-02',
    code: 'EDU: 2022 - 2026',
    title: 'S.KOM_DEGREE',
    subtitle: 'BINUS UNIVERSITY (TEKNIK INFORMATIKA)',
    period: 'Mei 2026 (Wisuda 75 Cohort)',
    icon: 'school',
    description: 'Sarjana Komputer (S.Kom) Teknik Informatika dengan IPK 3.45 / 4.00. Mengikuti Enrichment Internship Program dan menyelesaikan Tugas Akhir Aplikasi Kesehatan AI Glupulse.',
    details: [
      'IPK Akumulasi: 3.45 / 4.00 (Wisuda 75 Cohort - Mei 2026)',
      'Judul Skripsi: Aplikasi Kesehatan Berbasis Artificial Intelligence untuk Rekomendasi Makanan dan Aktivitas bagi Penderita Diabetes.',
      'Fokus Studi: Mobile Development (Flutter), Backend Architecture, Software Engineering, dan Artificial Intelligence.'
    ],
    technologies: ['FLUTTER', 'CLEAN_ARCH', 'CUBIT', 'AI_RECOMMENDATION', 'DART', 'GO'],
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hist-03',
    code: 'EXP: Juni 2026',
    title: 'CUSTOMER_SERVICE_OFFICER',
    subtitle: 'BRILLIANT ENGLISH COURSE (PARE, KEDIRI)',
    period: 'Juni 2026 (1 Bulan)',
    icon: 'trophy',
    description: 'Melayani konsultasi calon siswa terkait program pembelajaran secara bilingual (Bahasa Indonesia & Inggris), mengelola administrasi pendaftaran, dan mendukung retensi siswa.',
    details: [
      'Melayani konsultasi calon siswa terkait program pembelajaran bahasa Inggris secara bilingual (Bahasa Indonesia & Inggris) secara responsif.',
      'Mengelola administrasi pendaftaran, jadwal kelas, serta menangani kendala teknis dan pertanyaan siswa harian.',
      'Membangun komunikasi positif untuk meningkatkan kepuasan layanan dan mempertahankan retensi pendaftaran siswa baru.'
    ],
    technologies: ['CUSTOMER_SERVICE', 'BILINGUAL_COMMUNICATION', 'PROBLEM_SOLVING', 'ADMINISTRATION']
  },
  {
    id: 'hist-04',
    code: 'CERTIFICATIONS & COURSES',
    title: 'CERTIFIED_ENGINEER',
    subtitle: 'ACADEMY & COMPETITIONS',
    period: '2024 - 2026',
    icon: 'lock',
    description: 'Sertifikasi keahlian pemrograman JavaScript, kejuaraan Creative Builder, serta rangkaian pelatihan bahasa Inggris profesional di Kampus Inggris Pare (The Daffodils & Brilliant).',
    details: [
      'Introduction to JavaScript – Great Learning Academy (Maret 2024)',
      'Creative Builder – RRQ x Minetourn Bedwars Tournament Season 4',
      'Pre-Basic & Basic Course – Brilliant English Course (Pare, Kediri)',
      'Class Speak First, Listen & Talk, Step One, Pronunciation – The Daffodils (Pare, Kediri)'
    ],
    technologies: ['JAVASCRIPT', 'ENGLISH_PROFICIENCY', 'CREATIVE_BUILDER', 'GIT']
  }
];

export const INITIAL_LOUNGE_MESSAGES: LoungeMessage[] = [
  {
    id: 'msg-01',
    senderName: 'Recruiter_Tech',
    email: 'hr@mcc.id',
    company: 'Malang Creative Center',
    message: 'Halo Farhan, portofolio interaktifnya sangat keren! Kami terkesan dengan Event Booking System dan Visitor Counter AI YOLOv8s yang kamu kembangkan.',
    timestamp: '2026-08-04 07:30:00'
  },
  {
    id: 'msg-02',
    senderName: 'BINUS_Alumni',
    email: 'alumni@binus.ac.id',
    company: 'BINUS University',
    message: 'Selamat atas penyelesaian Tugas Akhir Glupulse dan persiapan wisuda ke-75!',
    timestamp: '2026-08-04 06:15:00'
  }
];
