export interface NavItem {
  label: string;
  href: string;
  description: string;
}

export const bootcampItems: NavItem[] = [
  {
    label: "AI Digital Marketing Specialist Bootcamp",
    href: "/programs/ai-digital-marketing-bootcamp",
    description: "Belajar WordPress, toko online, SEO, Google Business, social media, email marketing, iklan, dan AI.",
  },
  {
    label: "AI-Enhanced Fullstack Website Bootcamp",
    href: "/programs/ai-fullstack-website-bootcamp",
    description: "Pelajari HTML, CSS, JavaScript, PHP, MySQL, CRUD, API, Laravel, dan AI untuk pengembangan web.",
  },
  {
    label: "AI-Enhanced Fullstack Android Bootcamp",
    href: "/programs/ai-fullstack-android-bootcamp",
    description: "Bangun aplikasi Android native menggunakan Java, Android Studio, API, SQLite, Firebase, dan AI.",
  },
  {
    label: "AI Machine Learning & Data Science Bootcamp",
    href: "/programs/ai-machine-learning-bootcamp",
    description: "Belajar Python, statistik, analisis data, clustering, MySQL, machine learning, dan prediksi.",
  },
  {
    label: "AI Web & Mobile Dev Bootcamp (React Stack)",
    href: "/programs/ai-web-mobile-bootcamp",
    description: "Kembangkan aplikasi web dan mobile dengan JavaScript ES6, React, React Native, Node.js, SQL, dan AI.",
  },
  {
    label: "Java Spring Boot & Japanese Language Proficiency",
    href: "/programs/java-spring-bootcamp",
    description: "Pelajari Java Spring Boot, MyBatis, SQL, AI-assisted coding, dan bahasa Jepang profesional untuk tim IT.",
  },
];

export const businessItems: NavItem[] = [
  {
    label: "AI for Corporate Training",
    href: "/business/corporate-training",
    description: "Program pelatihan teknologi dan AI yang dirancang khusus untuk tim dan karyawan korporat.",
  },
  {
    label: "Hire Our Grads",
    href: "/business/hiring-partner",
    description: "Rekrut talenta digital terbaik dari jaringan alumni HALTEV yang sudah terverifikasi skill-nya.",
  },
];

export const digitalServicesItems: NavItem[] = [
  {
    label: "Digitalisasi UMKM",
    href: "/business/digitalisasi-umkm",
    description: "Bantu UMKM go digital: dari kehadiran online, toko online, hingga pengelolaan pemasaran digital.",
  },
  {
    label: "Digital Growth & Revenue Optimization",
    href: "/business/digital-services#digital-growth-revenue",
    description: "Optimasi pertumbuhan dan pendapatan bisnis melalui strategi dan eksekusi digital berbasis data.",
  },
];

export const sertifikasiItems: NavItem[] = [
  {
    label: "Sertifikasi Nasional / BNSP",
    href: "/sertifikasi/bnsp",
    description: "Raih sertifikasi kompetensi resmi yang diakui negara melalui Badan Nasional Sertifikasi Profesi (BNSP).",
  },
  {
    label: "Sertifikasi Internasional",
    href: "/sertifikasi/internasional",
    description: "Persiapan dan ujian sertifikasi internasional seperti AWS, Google Cloud, CompTIA, dan lainnya.",
  },
];

export interface KursusItem {
  label: string;
  href: string;
  description: string;
}

export interface KursusCategory {
  category: string;
  description: string;
  items: KursusItem[];
}

// Struktur mengikuti menu "Program Kursus Unggulan" di haltev.id.
// Menu tanpa halaman kelas sendiri diarahkan ke /programs.
export const kursusCategories: KursusCategory[] = [
  {
    category: "Data Science & AI",
    description: "Kuasai data science dan kecerdasan buatan, dari dasar Python hingga AI engineering.",
    items: [
      {
        label: "Intro to Python & AI for Data Science",
        href: "/programs/data-science-beginner",
        description: "Fondasi Python dan AI untuk data science dari nol.",
      },
      {
        label: "Prompting Iterative AI",
        href: "/programs/prompting-iterative-ai",
        description: "Artificial Intelligence: teknik prompting iteratif untuk hasil AI yang lebih akurat.",
      },
      {
        label: "AI Engineer",
        href: "/programs/ai-engineer",
        description: "Artificial Intelligence: membangun solusi berbasis AI sebagai AI engineer.",
      },
    ],
  },
  {
    category: "AI-Driven Software Engineering",
    description: "Bangun aplikasi web, mobile, big data, dan infrastruktur DevOps dengan bantuan AI.",
    items: [
      {
        label: "Algorithms, C & Data Structures with AI Applications",
        href: "/programs/algorithms-c-data-structures",
        description: "Beginner Level — logika algoritma, bahasa C, dan struktur data.",
      },
      {
        label: "AI-Powered Website Programming",
        href: "/programs/ai-powered-website-programming",
        description: "Beginner Level — dasar pemrograman website dengan bantuan AI.",
      },
      {
        label: "AI-Powered Android App Development",
        href: "/programs/ai-powered-android-app-development",
        description: "Beginner Level — dasar pembuatan aplikasi Android dengan Java dan AI.",
      },
      {
        label: "Laravel & AI Web Engineering",
        href: "/programs/laravel-ai-web-engineering",
        description: "Intermediate · Web Developer — pengembangan web dengan Laravel dan AI.",
      },
      {
        label: "AI-Powered Fullstack JavaScript (React & Express)",
        href: "/programs/ai-powered-fullstack-javascript",
        description: "Intermediate · Web Developer — fullstack JavaScript dengan React dan Express.",
      },
      {
        label: "Django Python Developer with AI Integration",
        href: "/programs/django-python-developer",
        description: "Intermediate · Web Developer — web development dengan Django dan integrasi AI.",
      },
      {
        label: "Android Kotlin Developer with AI Integration",
        href: "/programs/android-kotlin-developer",
        description: "Intermediate · Mobile App Developer — aplikasi Android dengan Kotlin dan AI.",
      },
      {
        label: "AI-Integrated React Native Development",
        href: "/programs/ai-react-native-development",
        description: "Intermediate · Mobile App Developer — aplikasi mobile lintas platform dengan React Native.",
      },
      {
        label: "Professional Flutter Mobile Engineer with AI",
        href: "/programs/flutter-mobile-engineer",
        description: "Intermediate · Mobile App Developer — aplikasi mobile dengan Flutter dan AI.",
      },
      {
        label: "Big Data & Integration Engineer with AI",
        href: "/programs/big-data-integration-engineer",
        description: "Intermediate · Big Data — pengolahan dan integrasi data skala besar.",
      },
      {
        label: "DevOps & AIOps Engineering",
        href: "/programs/devops-aiops-engineering",
        description: "Intermediate · DevOps — CI/CD, otomasi infrastruktur, dan AIOps.",
      },
    ],
  },
  {
    category: "Intelligent IoT Engineering",
    description: "Rancang perangkat dan sistem Internet of Things yang cerdas.",
    items: [
      {
        label: "Intelligent IoT Engineering",
        href: "/programs/intelligent-iot-engineering",
        description: "Belajar membangun sistem IoT yang terhubung dan cerdas.",
      },
    ],
  },
  {
    category: "Digital Marketing with AI",
    description: "Strategi pemasaran digital modern berbasis data dan AI.",
    items: [
      {
        label: "Digital Marketing with AI",
        href: "/programs/digital-marketing-intensive",
        description: "Dasar digital marketing: SEO, social media, content strategy, dan iklan digital dengan AI.",
      },
    ],
  },
  {
    category: "Modern Cyber Security",
    description: "Pelajari keamanan siber dari dasar hingga ethical hacking di era ancaman modern.",
    items: [
      {
        label: "Modern Cyber Security",
        href: "/programs/modern-cyber-security",
        description: "Fondasi keamanan siber, penetration testing, dan security auditing.",
      },
    ],
  },
  {
    category: "AI-Integrated Game Development",
    description: "Desain dan kembangkan game dengan integrasi AI.",
    items: [
      {
        label: "AI-Integrated Game Development",
        href: "/programs/ai-game-development",
        description: "Desain dan pengembangan game 2D/3D dengan integrasi AI.",
      },
    ],
  },
  {
    category: "Microsoft Office & AI Tools",
    description: "Tingkatkan produktivitas kerja dengan Microsoft Office yang didukung AI.",
    items: [
      {
        label: "Microsoft Word Beginner with AI",
        href: "/programs/microsoft-word-beginner",
        description: "MS Word Powered by AI — level beginner.",
      },
      {
        label: "Microsoft Word Intermediate with AI",
        href: "/programs/microsoft-word-intermediate",
        description: "MS Word Powered by AI — level intermediate.",
      },
      {
        label: "Microsoft Excel Beginner with AI",
        href: "/programs/microsoft-excel-beginner",
        description: "MS Excel Powered by AI — level beginner.",
      },
      {
        label: "Microsoft Excel Intermediate with AI",
        href: "/programs/microsoft-excel-intermediate",
        description: "MS Excel Powered by AI — level intermediate.",
      },
      {
        label: "Microsoft PowerPoint Beginner with AI",
        href: "/programs/microsoft-powerpoint-beginner",
        description: "MS PowerPoint Powered by AI — level beginner.",
      },
      {
        label: "Microsoft PowerPoint Intermediate with AI",
        href: "/programs/microsoft-powerpoint-intermediate",
        description: "MS PowerPoint Powered by AI — level intermediate.",
      },
      {
        label: "Microsoft Power BI Beginner with AI",
        href: "/programs/microsoft-power-bi-beginner",
        description: "MS Power BI Powered by AI — level beginner.",
      },
      {
        label: "Microsoft Power BI Intermediate with AI",
        href: "/programs/microsoft-power-bi-intermediate",
        description: "MS Power BI Powered by AI — level intermediate.",
      },
    ],
  },
  {
    category: "Smart AI Coding for Kids",
    description: "Belajar coding seru untuk anak dan remaja dengan bantuan AI.",
    items: [
      {
        label: "AI Smart Coding – Kids Level 1",
        href: "/programs/smart-ai-coding-kids",
        description: "Untuk siswa SD kelas 1–3.",
      },
      {
        label: "AI Smart Coding – Kids Level 2",
        href: "/programs/smart-ai-coding-kids-level-2",
        description: "Untuk siswa SD kelas 4–6.",
      },
      {
        label: "AI App & Game Developer for Teens",
        href: "/programs/ai-app-game-developer-teens",
        description: "Untuk siswa SMP kelas 7–9.",
      },
    ],
  },
  {
    category: "Program Lainnya",
    description: "Format belajar khusus sesuai kebutuhan pribadi, sekolah, dan kampus.",
    items: [
      {
        label: "Private 1 on 1",
        href: "/programs/private-1-on-1",
        description: "Belajar dengan pendamping pribadi sesuai tujuanmu.",
      },
      {
        label: "School & Campus Partner",
        href: "/programs/school-campus-partner",
        description: "Kerja sama program pelatihan untuk sekolah dan kampus.",
      },
      {
        label: "Fundamentals Program",
        href: "/programs",
        description: "Program dasar untuk membangun fondasi sebelum masuk ke kelas lanjutan.",
      },
    ],
  },
];
