import { Program } from "@/types";
import { getKursusDetail } from "./kursusDetail";

// Daftar kelas kursus dan jadwalnya. Harga dan materi ada di kursusDetail.ts.

const PERIODE = "Periode jadwal: November 2026–April 2027";

// Satu batch: judul diikuti baris-baris keterangannya
const batch = (heading: string, ...lines: string[]) => [heading, ...lines].join("\n");
const jadwal = (...batches: string[]) => [PERIODE, ...batches].join("\n\n");

// Jadwal harian biasa
const harian = (heading: string, hari: string, tanggal: string, jam: string) =>
  batch(heading, `Hari: ${hari}`, `Tanggal: ${tanggal}`, `Jam: ${jam} WIB`);

// Jadwal dengan pilihan Regular dan Intensive
const duaPilihan = (heading: string, hari: string, regular: string, intensive: string, jam: string) =>
  batch(heading, `Hari: ${hari}`, `Regular: ${regular}`, `Intensive: ${intensive}`, `Jam: ${jam} WIB`);

// Rentang tanggal yang dipakai kebanyakan kelas
const WEEKDAY_REGULAR = "14 Desember 2026–20 Januari 2027";
const WEEKDAY_INTENSIVE = "14 Desember 2026–8 Februari 2027";
const WEEKEND_REGULAR = "19 Desember 2026–7 Februari 2027";
const WEEKEND_INTENSIVE = "19 Desember 2026–7 Maret 2027";

const weekday = (no: number, hari: string, jam: string) =>
  duaPilihan(`Weekday · Batch ${no}`, hari, WEEKDAY_REGULAR, WEEKDAY_INTENSIVE, jam);
const weekend = (no: number, jam: string) =>
  duaPilihan(`Weekend · Batch ${no}`, "Sabtu & Minggu", WEEKEND_REGULAR, WEEKEND_INTENSIVE, jam);
const afterOffice = (no: number, hari: string, jam: string) =>
  duaPilihan(`After Office · Batch ${no}`, hari, WEEKDAY_REGULAR, WEEKDAY_INTENSIVE, jam);

const powerPoint = (weekdayNo: number, weekendNo: number) =>
  jadwal(
    batch(`Weekday · Batch ${weekdayNo}`, "Tanggal: 16–18 Desember 2026", "Jam: 15.00–16.30 WIB"),
    batch(`Weekend · Batch ${weekendNo}`, "Sabtu, 19 Desember 2026: 13.00–14.30 WIB", "Minggu, 20 Desember 2026: 13.00–16.00 WIB"),
  );

const office = (weekdayNo: number, jam: string, weekendNo: number, sabtu: string, minggu: string) =>
  jadwal(
    batch(`Weekday · Batch ${weekdayNo}`, "Tanggal: 16–18 Desember 2026", `Jam: ${jam} WIB`),
    batch(`Weekend · Batch ${weekendNo}`, `Sabtu, 19 Desember 2026: ${sabtu} WIB`, `Minggu, 20 Desember 2026: ${minggu} WIB`),
  );

type Kursus = Pick<Program, "slug" | "title" | "category_id" | "short_description"> &
  Partial<Pick<Program, "level" | "audience" | "schedule_summary">> & {
    image?: string; // nama file di public/img/programs
  };

const daftar: Kursus[] = [
  {
    slug: "prompting-iterative-ai",
    title: "Prompting Iterative AI",
    category_id: "cat-1",
    short_description: "Teknik prompting iteratif untuk hasil AI yang lebih akurat.",
    image: "prompting-iterative-ai.jpg",
    schedule_summary: jadwal(
      harian("Weekday · Batch 22", "Rabu–Jumat", "16–18 Desember 2026", "10.00–15.00"),
      harian("Weekend · Batch 23", "Sabtu & Minggu", "19–20 Desember 2026", "08.00–12.00"),
    ),
  },
  {
    slug: "ai-engineer",
    title: "AI Engineer",
    category_id: "cat-1",
    short_description: "Membangun solusi berbasis AI sebagai AI engineer.",
    image: "ai-engineer.webp",
    schedule_summary: jadwal(
      duaPilihan("Weekday · Batch 22", "Perlu konfirmasi", "15 Desember 2026–14 Januari 2027", "15 Desember 2026–2 Februari 2027", "08.00–10.00"),
      weekend(23, "10.00–12.00"),
    ),
  },
  {
    slug: "algorithms-c-data-structures",
    title: "Algorithms, C & Data Structures with AI Applications",
    category_id: "cat-2",
    short_description: "Logika algoritma, bahasa C, dan struktur data dengan penerapan AI.",
    image: "algorithms-c-data-structures-with-ai-applications.jpg",
    schedule_summary: jadwal(
      weekday(23, "Senin, Rabu, Jumat", "15.00–17.00"),
      weekend(24, "15.00–17.00"),
      afterOffice(23, "Senin, Rabu, Jumat", "18.00–20.00"),
    ),
  },
  {
    slug: "ai-powered-website-programming",
    title: "AI-Powered Website Programming",
    category_id: "cat-2",
    short_description: "Dasar pemrograman website dengan bantuan AI.",
    image: "ai-powered-website-programming.webp",
    schedule_summary: jadwal(
      weekday(30, "Senin–Rabu", "08.00–10.00"),
      weekend(33, "08.00–10.00"),
      afterOffice(29, "Senin–Rabu", "19.00–21.00"),
    ),
  },
  {
    slug: "ai-powered-android-app-development",
    schedule_summary: jadwal(
      weekday(41, "Senin–Rabu", "08.00–10.00"),
      weekend(46, "10.00–12.00"),
      afterOffice(41, "Senin–Rabu", "19.00–21.00"),
    ),
    title: "AI-Powered Android App Development",
    category_id: "cat-2",
    short_description: "Dasar pembuatan aplikasi Android dengan Java dan AI.",
    image: "ai-powered-android-app-development.jpg",
  },
  {
    slug: "laravel-ai-web-engineering",
    title: "Laravel & AI Web Engineering",
    category_id: "cat-2",
    level: "intermediate",
    short_description: "Pengembangan web dengan Laravel dan AI.",
    image: "laravel-ai-web-engineering.jpg",
    schedule_summary: jadwal(
      weekday(18, "Senin–Rabu", "15.00–17.00"),
      weekend(21, "15.00–17.00"),
      afterOffice(18, "Senin–Rabu", "19.00–21.00"),
    ),
  },
  {
    slug: "ai-powered-fullstack-javascript",
    title: "AI-Powered Fullstack JavaScript (React & Express)",
    category_id: "cat-2",
    level: "intermediate",
    short_description: "Fullstack JavaScript dengan React dan Express.",
    image: "ai-powered-fullstack-javascript-react-express.jpg",
    schedule_summary: jadwal(
      weekday(27, "Senin–Rabu", "15.00–17.00"),
      weekend(29, "10.00–12.00"),
      afterOffice(28, "Senin–Rabu", "19.00–21.00"),
    ),
  },
  {
    slug: "django-python-developer",
    schedule_summary: jadwal(
      weekday(17, "Rabu–Jumat", "10.00–12.00"),
      weekend(20, "09.00–11.00"),
      afterOffice(17, "Rabu–Jumat", "19.00–21.00"),
    ),
    title: "Django Python Developer with AI Integration",
    category_id: "cat-2",
    level: "intermediate",
    short_description: "Web development dengan Django dan integrasi AI.",
    image: "django-python-developer-with-ai-integration.jpg",
  },
  {
    slug: "android-kotlin-developer",
    schedule_summary: jadwal(
      weekday(39, "Rabu–Jumat", "10.00–12.00"),
      weekend(42, "13.00–15.00"),
      afterOffice(39, "Rabu–Jumat", "19.00–21.00"),
    ),
    title: "Android Kotlin Developer with AI Integration",
    category_id: "cat-2",
    level: "intermediate",
    short_description: "Aplikasi Android dengan Kotlin dan AI.",
    image: "android-kotlin-developer-with-ai-integration.jpg",
  },
  {
    slug: "ai-react-native-development",
    schedule_summary: jadwal(
      weekday(20, "Rabu–Jumat", "15.00–17.00"),
      weekend(22, "13.00–15.00"),
      afterOffice(19, "Rabu–Jumat", "19.00–21.00"),
    ),
    title: "AI-Integrated React Native Development",
    category_id: "cat-2",
    level: "intermediate",
    short_description: "Aplikasi mobile lintas platform dengan React Native.",
    image: "ai-integrated-react-native-development.jpg",
  },
  {
    slug: "flutter-mobile-engineer",
    schedule_summary: jadwal(
      weekday(20, "Rabu–Jumat", "10.00–12.00"),
      weekend(24, "13.00–15.00"),
      afterOffice(20, "Rabu–Jumat", "19.00–21.00"),
    ),
    title: "Professional Flutter Mobile Engineer with AI",
    category_id: "cat-2",
    level: "intermediate",
    short_description: "Aplikasi mobile dengan Flutter dan AI.",
    image: "professional-flutter-mobile-engineer-with-ai.jpg",
  },
  {
    slug: "big-data-integration-engineer",
    schedule_summary: jadwal(
      duaPilihan("Weekday · Batch 30", "Rabu–Jumat", "16 November–16 Desember 2026", "16 November 2026–6 Januari 2027", "10.00–12.00"),
      duaPilihan("Weekend · Batch 31", "Sabtu & Minggu", "21 November 2026–3 Januari 2027", "21 November 2026–31 Januari 2027", "13.00–15.00"),
      duaPilihan("After Office · Batch 30", "Rabu–Jumat", "16 November–16 Desember 2026", "16 November 2026–6 Januari 2027", "19.00–21.00"),
    ),
    title: "Big Data & Integration Engineer with AI",
    category_id: "cat-2",
    level: "intermediate",
    short_description: "Pengolahan dan integrasi data skala besar.",
    image: "big-data-integration-engineer-with-ai.jpg",
  },
  {
    slug: "devops-aiops-engineering",
    schedule_summary: jadwal(
      weekend(23, "13.00–15.00"),
      duaPilihan("After Office · Batch 21", "Rabu–Jumat", "15 Desember 2026–14 Januari 2027", "15 Desember 2026–2 Februari 2027", "19.00–21.00"),
    ),
    title: "DevOps & AIOps Engineering",
    category_id: "cat-2",
    level: "intermediate",
    short_description: "CI/CD, otomasi infrastruktur, dan AIOps.",
    image: "devops-aiops-engineering.jpg",
  },
  {
    slug: "intelligent-iot-engineering",
    title: "Intelligent IoT Engineering",
    category_id: "cat-10",
    short_description: "Membangun sistem IoT yang terhubung dan cerdas.",
    image: "intelligent-iot-engineering.jpg",
    schedule_summary: jadwal(
      weekday(28, "Senin–Rabu", "13.00–15.00"),
      weekend(26, "15.00–17.00"),
      afterOffice(28, "Kamis & Jumat (perlu konfirmasi)", "19.00–21.00"),
    ),
  },
  {
    slug: "microsoft-word-beginner",
    schedule_summary: office(39, "08.00–09.30", 41, "08.00–09.30", "08.00–11.00"),
    title: "Microsoft Word Beginner with AI",
    category_id: "cat-7",
    short_description: "Microsoft Word dengan bantuan AI untuk pemula.",
    image: "microsoft-word-beginner-with-ai.jpg",
  },
  {
    slug: "microsoft-word-intermediate",
    schedule_summary: office(39, "09.30–11.00", 41, "08.00–09.30", "08.00–11.00"),
    title: "Microsoft Word Intermediate with AI",
    category_id: "cat-7",
    level: "intermediate",
    short_description: "Microsoft Word tingkat menengah dengan bantuan AI.",
    image: "microsoft-word-intermediate-with-ai.jpg",
  },
  {
    slug: "microsoft-excel-beginner",
    schedule_summary: office(39, "09.30–11.00", 41, "08.00–09.30", "08.00–11.00"),
    title: "Microsoft Excel Beginner with AI",
    category_id: "cat-7",
    short_description: "Microsoft Excel dengan bantuan AI untuk pemula.",
  },
  {
    slug: "microsoft-excel-intermediate",
    schedule_summary: office(39, "13.00–14.30", 40, "13.00–14.30", "13.00–16.00"),
    title: "Microsoft Excel Intermediate with AI",
    category_id: "cat-7",
    level: "intermediate",
    short_description: "Microsoft Excel tingkat menengah dengan bantuan AI.",
  },
  {
    slug: "microsoft-powerpoint-beginner",
    title: "Microsoft PowerPoint Beginner with AI",
    category_id: "cat-7",
    short_description: "Microsoft PowerPoint dengan bantuan AI untuk pemula.",
    schedule_summary: powerPoint(39, 41),
  },
  {
    slug: "microsoft-powerpoint-intermediate",
    title: "Microsoft PowerPoint Intermediate with AI",
    category_id: "cat-7",
    level: "intermediate",
    short_description: "Microsoft PowerPoint tingkat menengah dengan bantuan AI.",
    schedule_summary: powerPoint(39, 40),
  },
  {
    slug: "microsoft-power-bi-beginner",
    schedule_summary: office(40, "15.00–16.30", 41, "08.00–09.30", "08.00–11.00"),
    title: "Microsoft Power BI Beginner with AI",
    category_id: "cat-7",
    short_description: "Microsoft Power BI dengan bantuan AI untuk pemula.",
  },
  {
    slug: "microsoft-power-bi-intermediate",
    schedule_summary: office(40, "15.00–16.30", 41, "08.00–09.30", "08.00–11.00"),
    title: "Microsoft Power BI Intermediate with AI",
    category_id: "cat-7",
    level: "intermediate",
    short_description: "Microsoft Power BI tingkat menengah dengan bantuan AI.",
  },
  {
    slug: "smart-ai-coding-kids-level-2",
    schedule_summary: jadwal(
      harian("Weekday · Batch 21", "Senin & Rabu", "17 Desember 2026–8 Januari 2027", "16.00–17.30"),
      harian("Weekend · Batch 24", "Sabtu & Minggu", "19 Desember 2026–24 Januari 2027", "13.00–15.00"),
    ),
    title: "AI Smart Coding – Kids Level 2 (SD kls 4-6)",
    category_id: "cat-8",
    audience: "kids",
    short_description: "Coding dengan bantuan AI untuk siswa SD kelas 4–6.",
  },
  {
    slug: "ai-app-game-developer-teens",
    schedule_summary: jadwal(
      harian("Weekday · Batch 22", "Rabu & Jumat", "17 Desember 2026–8 Januari 2027", "15.30–17.00"),
      harian("Weekend · Batch 25", "Sabtu & Minggu", "Perlu konfirmasi", "13.00–15.00"),
    ),
    title: "AI App & Game Developer for Teens (SMP kls 7-9)",
    category_id: "cat-8",
    audience: "kids",
    short_description: "Membuat aplikasi dan game dengan AI untuk siswa SMP kelas 7–9.",
  },
  {
    slug: "private-1-on-1",
    title: "Private 1 on 1",
    category_id: "cat-11",
    short_description: "Belajar dengan pendamping pribadi sesuai tujuanmu.",
    schedule_summary: [
      "Jadwal menyesuaikan peserta.",
      harian("Jadwal Fleksibel", "Fleksibel", "Menyesuaikan peserta", "Menyesuaikan peserta").replace(" WIB", ""),
    ].join("\n\n"),
  },
  {
    slug: "school-campus-partner",
    title: "School & Campus Partner",
    category_id: "cat-11",
    audience: "corporate",
    short_description: "Kerja sama program pelatihan untuk sekolah dan kampus.",
  },
];

export const kursusPrograms: Program[] = daftar.map(({ image, ...kursus }, index) => ({
  level: "beginner",
  audience: "professional",
  ...kursus,
  id: `prog-${13 + index}`,
  type: "reguler",
  description: kursus.short_description,
  thumbnail_url: image ? `/img/programs/${image}` : "", // kosong: kartu menampilkan inisial
  duration_weeks: 0,
  duration_label: "Info lebih lanjut",
  price: 0,
  price_options: [],
  is_featured: false,
  is_published: true,
  max_enrollment: 20,
  features: [],
  outcomes: [],
  instructor_ids: [],
  ...getKursusDetail(kursus.slug),
}));
