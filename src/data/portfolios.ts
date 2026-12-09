export interface Portfolio {
  id: string;
  student_name: string;
  /** Kelas yang diikuti peserta */
  program: string;
  project_title: string;
  /** Ringkasan singkat hasil karya untuk kartu portofolio */
  description: string;
  /** Screenshot presentasi final project (public/img/karya) */
  image: string;
  /** Video presentasi di YouTube */
  youtube_url: string;
}

export const portfolios: Portfolio[] = [
  {
    id: "karya-1",
    student_name: "Syarif",
    program: "AI Enhanced Fullstack Website Bootcamp",
    project_title: "Web Ticketing Entrans",
    description: "Website ticketing untuk menemukan event dan mengelola pengalaman pemesanan tiket dalam satu platform.",
    image: "/img/karya/karya-1.webp",
    youtube_url: "https://youtu.be/Sq0MAxU5PyA?si=qPYdf0a4lXA3OeWE",
  },
  {
    id: "karya-2",
    student_name: "Djalu",
    program: "AI Machine Learning & Data Science B",
    project_title: "Human Fatigue Prediction System",
    description: "Sistem machine learning untuk memprediksi tingkat kelelahan manusia dari data aktivitas, tidur, stres, dan faktor kognitif.",
    image: "/img/karya/karya-2.webp",
    youtube_url: "https://youtu.be/pdAj9bfztJU?si=4Nd7_BRSvoTLa-mo",
  },
  {
    id: "karya-3",
    student_name: "Randika",
    program: "AI Enhanced Fullstack Website Bootcamp",
    project_title: "Website POS Koemau",
    description: "Aplikasi kasir dan POS untuk usaha frozen food, dengan pengelolaan produk, stok, transaksi, dan laporan penjualan.",
    image: "/img/karya/karya-3.webp",
    youtube_url: "https://youtu.be/04ibcjWawco?si=tWYjIf8wPvbP3Tec",
  },
  {
    id: "karya-4",
    student_name: "Bayu",
    program: "AI Digital Marketing Specialist Bootcamp",
    project_title: "Simulasi A/B Testing",
    description: "Simulasi pengujian dua variasi untuk membandingkan performa kampanye dan membantu menentukan strategi digital marketing.",
    image: "/img/karya/karya-4.webp",
    youtube_url: "https://youtu.be/YmsYTJPESjA?si=D5RP6HdkAYu4QPrj",
  },
  {
    id: "karya-5",
    student_name: "Nindya",
    program: "Microsoft Office Word Powered by AI",
    project_title: "Pembuatan Dokumen Sederhana",
    description: "Contoh penyusunan dokumen dasar menggunakan Microsoft Word dengan bantuan fitur AI.",
    image: "/img/karya/karya-5.webp",
    youtube_url: "https://youtu.be/fMylmatG63A?si=WeG_Hjk5rI2rR9GB",
  },
  {
    id: "karya-6",
    student_name: "Ihsan",
    program: "AI Enhanced Fullstack Android Bootcamp",
    project_title: "FOODGAL Mobile App",
    description: "Aplikasi Android untuk sistem POS frozen food, mencakup alur masuk dan pengelolaan kebutuhan operasional toko.",
    image: "/img/karya/karya-6.webp",
    youtube_url: "https://youtu.be/ffXP3nHdPnk?si=o-EiTLQU3IrZsufF",
  },
  {
    id: "karya-7",
    student_name: "M Gilang",
    program: "AI Powered Website Programming",
    project_title: "Website Infinibook",
    description: "Website perpustakaan digital dengan halaman login dan identitas visual Infinibook.",
    image: "/img/karya/karya-7.webp",
    youtube_url: "https://youtu.be/X6v89-XqWqs?si=-5CupG6-RnA7HSgt",
  },
  {
    id: "karya-8",
    student_name: "Ari Wirayudha",
    program: "Dev Ops Engineer with AI",
    project_title: "Project Flow for Front End & Back End",
    description: "Pipeline CI/CD Jenkins untuk alur front end dan back end, dari checkout dan pengujian hingga build serta push image.",
    image: "/img/karya/karya-8.webp",
    youtube_url: "https://youtu.be/xeOPp6_MipI?si=L6bSPMjq9shh93G2",
  },
];
