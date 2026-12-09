import { Program, ProgramPriceOption } from "@/types";

// Isi halaman kelas, disalin dari halaman kelas di haltev.id (Desember 2026).

const CICILAN = ["Cicilan via WhatsApp HALTEV: 2 atau 3 bulan", "Pembiayaan Danacita: 6 atau 9 bulan"];
const CICILAN_ANAK = ["Cicilan via WhatsApp HALTEV: 2 atau 3 bulan", "Pembiayaan Danacita: 3, 6, 9, atau 12 bulan"];
const CICILAN_BUNDLING = ["Cicilan hanya tersedia untuk paket Bundling (2, 3, 6, atau 9 bulan)."];
const TANPA_LATAR_IT = "Tidak harus memiliki latar belakang IT. Peserta membawa laptop sendiri.";

const opsi = (label: string, harga: number, hargaAsli?: number, sessions?: string, schedule_label?: string): ProgramPriceOption => ({
  label,
  discounted_price: harga,
  original_price: hargaAsli,
  sessions,
  schedule_label,
});

const sesi16 = "16 pertemuan (32 sesi / 60 menit)";
const sesi24 = "24 pertemuan (48 sesi / 60 menit)";

const regIntensive = (reg: number, regAsli: number | undefined, int: number, intAsli: number | undefined, sesiReg = sesi16, sesiInt = sesi24) => [
  opsi("Regular Course", reg, regAsli, sesiReg),
  opsi("Intensive Course", int, intAsli, sesiInt),
];

const office = (weekday: number, weekend: number, bundling?: number) => [
  opsi("Weekday Course", weekday, undefined, "3 sesi / 90 menit", "Hari kerja"),
  opsi("Weekend Course", weekend, undefined, "3 sesi / 90 menit", "Sabtu – Minggu"),
  ...(bundling ? [opsi("Bundling (Basic + Intermediate)", bundling, undefined, "6 sesi / 90 menit")] : []),
];

const anak = (weekday: number, weekdayAsli: number, weekend: number, weekendAsli: number) => [
  opsi("Weekday Course", weekday, weekdayAsli, undefined, "Hari kerja"),
  opsi("Weekend Course", weekend, weekendAsli, undefined, "Sabtu – Minggu"),
];

// Materi dibagi menjadi paling banyak empat fase belajar
const NAMA_FASE = ["Fondasi", "Materi Inti", "Praktik", "Penerapan"];
const fase = (materi: string[]) => {
  const ukuran = Math.ceil(materi.length / NAMA_FASE.length);
  return NAMA_FASE.map((title, i) => ({ title, topics: materi.slice(i * ukuran, (i + 1) * ukuran) }))
    .filter((f) => f.topics.length > 0)
    .map((f, i) => ({ ...f, phase: i + 1, description: `Mempelajari ${f.topics.join(", ")}.` }));
};

type Detail = Partial<Program> & { materi?: string[] };

const detail: Record<string, Detail> = {
  "prompting-iterative-ai": {
    description: "Belajar menulis prompt yang efektif untuk tools AI, dari teknik dasar hingga lanjutan, untuk kebutuhan kerja, bisnis, pendidikan, dan kreatif.",
    price_options: regIntensive(1_800_000, undefined, 2_400_000, undefined, "4 pertemuan / 90 menit", "6 pertemuan / 90 menit"),
    materi: ["Konsep & Mindset Prompt Engineering", "Struktur Prompt yang Efektif & Terukur", "Jenis Prompt untuk Kebutuhan Pekerjaan", "AI untuk Coding & Debugging", "Iterative Prompting & Evaluasi Output AI", "Prompt Engineering untuk Project & Etika AI"],
    career_path_ids: ["ai-engineering"],
    payment_methods: CICILAN,
    prerequisites: TANPA_LATAR_IT,
  },
  "ai-engineer": {
    description: "Program karier di bidang AI dari dasar hingga membangun solusi nyata, dengan proyek yang mencakup pengolahan data, model machine learning, dan deployment.",
    price_options: regIntensive(9_350_000, undefined, 18_400_000, undefined, "16 pertemuan / 2 jam", "24 pertemuan / 2 jam"),
    materi: ["Pengantar AI & Machine Learning", "Python Programming", "Statistic", "Data Visual & Analysis", "Regression", "Clustering", "NLP", "CNN", "AWS AI", "Model AI, n8n & Deployment"],
    career_path_ids: ["ai-engineering"],
    payment_methods: CICILAN,
    prerequisites: TANPA_LATAR_IT,
  },
  "algorithms-c-data-structures": {
    description: "Bangun fondasi programmer lewat konsep algoritma, implementasi dengan bahasa C, dan struktur data, serta penerapannya pada aplikasi AI.",
    price_options: regIntensive(4_990_000, 9_980_000, 7_950_000, 14_700_000),
    materi: ["Algoritma", "Struktur Data", "Tree & Graph", "Analysis of Algorithms", "Sorting", "Searching", "Graph & Traversal", "Dynamic Programming", "Artificial Intelligence"],
    career_path_ids: ["web-development"],
    payment_methods: CICILAN,
    prerequisites: TANPA_LATAR_IT,
  },
  "ai-powered-website-programming": {
    description: "Untuk pemula: belajar pemrograman web dari front-end hingga back-end, dengan AI sebagai alat bantu coding dan debugging.",
    price_options: regIntensive(4_990_000, 9_980_000, 7_950_000, 14_700_000),
    materi: ["Algoritma & Logika", "HTML & CSS", "JavaScript", "Bootstrap 5", "PHP", "SQL & Database", "API", "GitHub & Hosting", "Artificial Intelligence"],
    career_path_ids: ["web-development"],
    payment_methods: CICILAN,
    prerequisites: TANPA_LATAR_IT,
  },
  "ai-powered-android-app-development": {
    description: "Belajar dasar pengembangan aplikasi Android dengan Java, membangun fitur aplikasi, dan memanfaatkan AI dalam proses pengembangan.",
    price_options: regIntensive(5_850_000, 11_700_000, 8_950_000, 15_800_000),
    materi: ["Algoritma dan Logika", "Java Programming", "Modern UI/UX Design", "Native Android", "Authentication", "API", "Google Firebase", "Upload ke Play Store", "Artificial Intelligence"],
    career_path_ids: ["mobile-development"],
    payment_methods: CICILAN,
    prerequisites: TANPA_LATAR_IT,
  },
  "laravel-ai-web-engineering": {
    description: "Belajar membangun aplikasi web dengan framework Laravel, mulai dari database hingga fitur aplikasi, dibantu AI untuk coding dan debugging.",
    price_options: regIntensive(8_440_000, 14_880_000, 13_640_000, 22_320_000),
    materi: ["HTML", "CSS", "JavaScript", "Bootstrap 5", "PHP", "SQL & Database", "Laravel 12 E-Commerce", "Hosting Server", "Artificial Intelligence"],
    career_path_ids: ["web-development"],
    payment_methods: CICILAN,
    prerequisites: TANPA_LATAR_IT,
  },
  "ai-powered-fullstack-javascript": {
    description: "Belajar membangun aplikasi web modern dengan JavaScript: front-end interaktif dengan React serta back-end dengan Express dan Node.js.",
    price_options: regIntensive(8_440_000, 14_880_000, 13_640_000, 22_320_000),
    materi: ["HTML", "CSS", "JavaScript", "Bootstrap 5", "Express JS", "SQL & Database", "React JS Web", "Hosting Server", "Artificial Intelligence"],
    career_path_ids: ["web-development"],
    payment_methods: CICILAN,
    prerequisites: TANPA_LATAR_IT,
  },
  "django-python-developer": {
    description: "Belajar mengembangkan aplikasi web dengan Python dan Django, mulai dari konsep web development, database, hingga fitur aplikasi.",
    price_options: regIntensive(8_440_000, undefined, 13_640_000, undefined, "12 pertemuan (24 sesi / 60 menit)", sesi16),
    materi: ["HTML", "CSS", "JavaScript", "Bootstrap 5", "Python", "SQL & Database", "Django Framework", "Hosting Server", "Artificial Intelligence"],
    career_path_ids: ["web-development"],
    payment_methods: CICILAN,
    prerequisites: TANPA_LATAR_IT,
  },
  "android-kotlin-developer": {
    description: "Belajar mengembangkan aplikasi Android dengan Kotlin: antarmuka, pengelolaan data, dan fitur aplikasi.",
    price_options: regIntensive(6_890_000, 11_980_000, 8_890_000, 15_780_000),
    materi: ["Algoritma dan Logika", "Kotlin Programming", "Modern UI/UX Design", "Native Android", "Authentication", "API", "Google Firebase", "Upload ke Play Store", "Artificial Intelligence"],
    career_path_ids: ["mobile-development"],
    payment_methods: CICILAN,
    prerequisites: TANPA_LATAR_IT,
  },
  "ai-react-native-development": {
    description: "Belajar membuat aplikasi mobile lintas platform (Android dan iOS) dengan React Native.",
    price_options: regIntensive(12_000_000, 24_000_000, 18_000_000, 36_000_000),
    materi: ["Algoritma dan Logika", "JavaScript ES6", "Modern UI/UX Design", "React Native Framework", "Authentication", "Database", "API Integration & Firebase", "Upload ke Play Store", "Artificial Intelligence"],
    career_path_ids: ["mobile-development"],
    payment_methods: CICILAN,
    prerequisites: TANPA_LATAR_IT,
  },
  "flutter-mobile-engineer": {
    description: "Belajar membuat aplikasi mobile lintas platform dengan Flutter, dari antarmuka hingga pengelolaan data dan fitur aplikasi.",
    price_options: regIntensive(14_250_000, 28_500_000, 21_375_000, 42_500_000),
    materi: ["Algoritma dan Logika", "Dart Programming", "Modern UI/UX Design", "Flutter Framework", "Authentication", "Database", "API Integration & Firebase", "Upload ke Play Store", "Artificial Intelligence"],
    career_path_ids: ["mobile-development"],
    payment_methods: CICILAN,
    prerequisites: TANPA_LATAR_IT,
  },
  "big-data-integration-engineer": {
    description: "Pahami arsitektur Big Data dan integrasi data: mengelola data dari berbagai sumber dalam ekosistem Big Data.",
    price_options: regIntensive(6_950_000, 11_900_000, 9_950_000, 15_900_000),
    materi: ["Algoritma dan Logika", "Python Programming", "Pengenalan Big Data", "Data Analysis", "Hadoop Big Data", "MySQL DB Cluster", "Integrasi MySQL & Big Data", "Big Data Analytic", "Artificial Intelligence"],
    career_path_ids: ["data-engineering-big-data"],
    payment_methods: CICILAN,
    prerequisites: TANPA_LATAR_IT,
  },
  "devops-aiops-engineering": {
    description: "Belajar mengelola siklus pengembangan dan operasional aplikasi secara terintegrasi dengan tools dan praktik terbaik DevOps.",
    price_options: regIntensive(6_990_000, 9_980_000, 9_950_000, 14_700_000),
    materi: ["Algoritma & Logika", "Docker Basic", "Docker File", "Docker Compose", "CI/CD Pipeline", "YAML", "IT Infrastructure", "Kubernetes", "Artificial Intelligence"],
    career_path_ids: ["devops-cloud"],
    payment_methods: CICILAN,
    prerequisites: TANPA_LATAR_IT,
  },
  "intelligent-iot-engineering": {
    description: "Belajar membangun sistem IoT dengan mengintegrasikan mikrokontroler, sensor, dan aplikasi berbasis internet untuk mengelola data secara real-time.",
    price_options: regIntensive(6_980_000, 15_960_000, 10_480_000, 22_960_000),
    materi: ["Algoritma dan Logika", "Java Programming", "Modern UI/UX Design", "Native Android", "Authentication", "C Programming", "Integration", "Arduino", "Artificial Intelligence"],
    career_path_ids: ["iot-engineering"],
    payment_methods: CICILAN,
    prerequisites: TANPA_LATAR_IT,
  },
  "microsoft-word-beginner": {
    description: "Pahami dasar Microsoft Word untuk membuat dan mengelola dokumen profesional, dibantu AI.",
    price_options: office(490_000, 590_000, 1_025_000),
    materi: ["Word Dasar", "Input, Text & Modification", "Table, List, Printing & Document", "Mail Merge", "Artificial Intelligence"],
    career_path_ids: ["office-administrasi"],
    payment_methods: CICILAN_BUNDLING,
  },
  "microsoft-word-intermediate": {
    description: "Tingkatkan kemampuan Microsoft Word: layout dokumen, template, heading, dan daftar isi.",
    price_options: office(690_000, 790_000, 1_025_000),
    materi: ["Word Dasar", "Table of Content", "Collaboration", "Security", "Artificial Intelligence"],
    career_path_ids: ["office-administrasi"],
    payment_methods: CICILAN_BUNDLING,
  },
  "microsoft-excel-beginner": {
    description: "Pahami dasar Microsoft Excel untuk mengolah dan menganalisis data: tabel, rumus dasar, dan grafik.",
    price_options: office(490_000, 590_000, 1_100_000),
    materi: ["Excel Dasar", "Document & Worksheet", "Function dan Chart", "Template & Sharing", "Artificial Intelligence"],
    career_path_ids: ["office-administrasi"],
    payment_methods: CICILAN_BUNDLING,
  },
  "microsoft-excel-intermediate": {
    description: "Olah dan analisis data yang lebih kompleks dengan fungsi, rumus, dan visualisasi Microsoft Excel.",
    price_options: office(690_000, 790_000, 1_100_000),
    materi: ["Advance Chart", "Advance Function", "Lookups & Data Tables", "Pivot Tables & Charts", "Artificial Intelligence"],
    career_path_ids: ["office-administrasi"],
    payment_methods: CICILAN_BUNDLING,
  },
  "microsoft-powerpoint-beginner": {
    description: "Pahami dasar Microsoft PowerPoint untuk membuat presentasi yang menarik dan profesional.",
    price_options: office(490_000, 590_000, 1_015_000),
    materi: ["PowerPoint Dasar", "Basic Presentation", "Deliver Presentasi", "Template", "Artificial Intelligence"],
    career_path_ids: ["office-administrasi"],
    payment_methods: CICILAN_BUNDLING,
  },
  "microsoft-powerpoint-intermediate": {
    description: "Buat presentasi yang lebih profesional dengan pengaturan layout, template, animasi, dan transisi.",
    price_options: office(690_000, 790_000, 1_015_000),
    materi: ["PowerPoint Lanjutan", "Special Effect", "Collaboration", "Securing & Distributing", "Artificial Intelligence"],
    career_path_ids: ["office-administrasi"],
    payment_methods: CICILAN_BUNDLING,
  },
  "microsoft-power-bi-beginner": {
    description: "Pahami dasar Power BI: menghubungkan data, membersihkan data, serta membuat visualisasi dan dashboard interaktif.",
    price_options: office(550_000, 650_000),
    materi: ["Pengenalan Power BI", "Data Cleaning & Transformation", "Data Modelling", "Artificial Intelligence"],
    career_path_ids: ["data-science-analytics"],
  },
  "microsoft-power-bi-intermediate": {
    description: "Analisis dan visualisasi data lanjutan dengan Power BI, termasuk DAX untuk perhitungan dinamis.",
    price_options: office(790_000, 890_000),
    materi: ["DAX untuk Calculated Columns", "DAX untuk Measures", "Visualisasi Tingkat Lanjut", "Artificial Intelligence"],
    career_path_ids: ["data-science-analytics"],
  },
  "smart-ai-coding-kids-level-2": {
    description: "Untuk siswa SD kelas 4–6: mengembangkan kemampuan coding dan berpikir komputasional lewat pembelajaran interaktif berbasis proyek.",
    price_options: anak(2_690_000, 4_890_000, 2_790_000, 5_120_000),
    materi: ["Logika Pemrograman", "Algoritma Pemrograman", "Design", "Character & Movement", "Pemrograman", "Roblox", "Pembuatan Game", "Artificial Intelligence"],
    career_path_ids: ["game-development"],
    payment_methods: CICILAN_ANAK,
  },
  "ai-app-game-developer-teens": {
    description: "Untuk siswa SMP kelas 7–9: mengenal pemrograman, pengembangan aplikasi, dan pembuatan game lewat proyek.",
    price_options: anak(2_890_000, 4_890_000, 2_995_000, 5_120_000),
    materi: ["Logika Pemrograman", "Algoritma Pemrograman", "Design", "Pemrograman Python", "Python Game Library", "Game Development", "Pembuatan Game", "Artificial Intelligence"],
    career_path_ids: ["game-development"],
    payment_methods: CICILAN_ANAK,
  },
  "private-1-on-1": {
    description: "Kelas privat dengan satu instruktur untuk satu peserta. Materi disesuaikan dengan kebutuhan peserta dan didukung pendekatan AI.",
    price_options: [
      opsi("Web Developer Program", 9_600_000),
      opsi("Python for Data Science", 11_200_000),
      opsi("React & React Native Basic", 16_499_000),
    ],
    features: ["Waktu fleksibel", "Kelas 1 on 1", "Diskusi di luar jam kelas", "Career coaching", "Konsultasi pengembangan diri", "Kurikulum berbasis AI"],
  },
  "school-campus-partner": {
    description: "Haltev dipercaya lebih dari 200 institusi sebagai learning partner. Topik, format online/offline, durasi, dan lokasi pelatihan dapat disesuaikan, dengan instruktur praktisi dan hasil yang terukur.",
  },
};

export function getKursusDetail(slug: string): Partial<Program> {
  const { materi, ...isi } = detail[slug] ?? {};
  const harga = isi.price_options?.[0]?.discounted_price;
  return {
    ...isi,
    ...(materi && { features: materi, outcomes: materi.slice(0, 8), phases: fase(materi) }),
    ...(harga && { price: harga, duration_label: isi.price_options?.[0]?.sessions ?? "Info lebih lanjut" }),
  };
}
