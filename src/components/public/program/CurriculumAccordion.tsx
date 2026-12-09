"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, BookOpen } from "lucide-react";
import { ProgramPhase } from "@/types";

const topicExplanations: Record<string, string> = {
  "WordPress": "Platform untuk membuat dan mengelola website tanpa membangun semua fitur dari awal.",
  "WooCommerce": "Plugin toko online WordPress untuk menampilkan produk dan mengelola pesanan.",
  "Canva": "Aplikasi desain visual untuk membuat konten media sosial dan materi promosi.",
  "SEO": "Search Engine Optimization: cara meningkatkan peluang website muncul di hasil pencarian Google.",
  "Google Business": "Profil bisnis di Google agar pelanggan mudah menemukan lokasi, jam buka, dan informasi usaha.",
  "Email Marketing": "Pengiriman pesan promosi atau informasi kepada pelanggan melalui email.",
  "Social Media Marketing": "Perencanaan konten dan aktivitas media sosial untuk menjangkau audiens yang tepat.",
  "Copywriting": "Penulisan pesan persuasif untuk menarik perhatian dan mendorong tindakan audiens.",
  "Iklan Digital": "Promosi berbayar di platform digital dengan sasaran dan tujuan kampanye yang terukur.",
  "AI untuk Konten": "Pemanfaatan AI untuk membantu mencari ide, menyusun, dan mengembangkan materi konten.",
  "AI untuk Desain dan Video": "Pemanfaatan alat AI untuk membantu proses pembuatan visual dan video promosi.",
  "Optimasi Materi Iklan": "Pengujian dan penyempurnaan konten iklan berdasarkan respons audiens.",
  "Algoritma dan logika": "Langkah berpikir runtut untuk memecahkan masalah dan menyusun instruksi program.",
  "HTML": "Bahasa markup untuk menyusun struktur halaman website, seperti judul, teks, dan gambar.",
  "CSS": "Bahasa untuk mengatur tampilan website, termasuk warna, tata letak, dan responsivitas.",
  "JavaScript": "Bahasa pemrograman yang membuat halaman website dapat merespons aksi pengguna.",
  "JavaScript ES6": "Versi modern JavaScript dengan sintaks untuk menulis aplikasi lebih terstruktur.",
  "PHP": "Bahasa pemrograman sisi server yang dapat memproses data dan membangun website dinamis.",
  "MySQL": "Sistem basis data relasional untuk menyimpan dan mengelola data aplikasi.",
  "CRUD": "Create, Read, Update, Delete: operasi dasar untuk menambah, melihat, mengubah, dan menghapus data.",
  "API": "Antarmuka yang memungkinkan aplikasi saling bertukar data dan menggunakan layanan lain.",
  "Laravel": "Framework PHP untuk membangun aplikasi web dengan struktur dan fitur yang siap digunakan.",
  "AI untuk pengembangan website": "Penggunaan alat AI untuk membantu coding, mencari solusi, dan mempercepat pekerjaan web.",
  "Python Programming": "Bahasa pemrograman serbaguna yang banyak digunakan untuk mengolah data dan membangun AI.",
  "Statistic": "Metode untuk merangkum, membaca, dan menarik kesimpulan dari data.",
  "Data Analysis": "Proses membersihkan dan memeriksa data untuk menemukan pola serta insight.",
  "Clustering": "Teknik machine learning yang mengelompokkan data berdasarkan kemiripan karakteristik.",
  "Machine Learning": "Metode AI yang membuat komputer mempelajari pola dari data untuk menghasilkan prediksi.",
  "Prediction": "Perkiraan hasil atau kondisi berdasarkan pola yang ditemukan dari data.",
  "Artificial Intelligence": "Teknologi yang membuat komputer menjalankan tugas yang biasanya memerlukan kecerdasan manusia.",
  "Java Programming": "Bahasa pemrograman untuk membangun aplikasi, termasuk aplikasi Android.",
  "XML": "Format markup untuk menyusun layout dan konfigurasi tertentu pada aplikasi Android.",
  "Android Studio": "Lingkungan pengembangan resmi untuk membuat dan menguji aplikasi Android.",
  "Native Android": "Aplikasi Android yang dibuat khusus untuk platform Android.",
  "Authentication": "Proses memverifikasi identitas pengguna sebelum memberi akses ke aplikasi.",
  "SQLite": "Basis data lokal ringan yang dapat menyimpan data langsung di perangkat.",
  "Firebase": "Layanan cloud untuk aplikasi, termasuk basis data, autentikasi, dan sinkronisasi data.",
  "AI untuk aplikasi": "Pemanfaatan AI untuk mendukung fitur dan proses pengembangan aplikasi.",
  "Upload to Play Store": "Tahapan menyiapkan dan menerbitkan aplikasi Android melalui Google Play.",
  "Kerentanan website": "Kelemahan pada website yang berpotensi dimanfaatkan untuk mengganggu atau mengakses sistem.",
  "Perlindungan aplikasi": "Praktik untuk mengurangi risiko serangan dan menjaga aplikasi serta datanya.",
  "Social Engineering": "Teknik manipulasi yang menargetkan manusia untuk memperoleh akses atau informasi.",
  "Session Hijacking": "Serangan yang mencoba mengambil alih sesi aktif pengguna pada suatu layanan.",
  "Sniffing": "Pemantauan lalu lintas jaringan untuk memahami data yang dikirim antar perangkat.",
  "Malware Analysis": "Pemeriksaan perangkat lunak berbahaya untuk memahami cara kerja dan dampaknya.",
  "DoS": "Serangan yang berusaha membuat layanan tidak tersedia dengan membanjiri sumber dayanya.",
  "Wireless Network Hacking": "Pengujian keamanan jaringan nirkabel untuk menemukan dan memahami celahnya.",
  "Modern UI/UX": "Perancangan tampilan dan alur penggunaan aplikasi agar jelas dan mudah dipakai.",
  "React Native": "Framework JavaScript untuk membangun aplikasi mobile lintas platform.",
  "Node.js": "Runtime JavaScript untuk membangun layanan dan aplikasi sisi server.",
  "SQL & Database": "Bahasa query dan konsep basis data untuk menyimpan serta mengambil informasi aplikasi.",
  "React JS E-Commerce": "Pembuatan antarmuka toko online interaktif menggunakan React.",
  "API Integration": "Menghubungkan aplikasi dengan API agar dapat bertukar data dengan layanan lain.",
  "AI": "Teknologi yang membantu aplikasi menjalankan tugas cerdas atau mengotomatisasi pekerjaan tertentu.",
  "Hosting Server": "Layanan server yang membuat website atau aplikasi dapat diakses melalui internet.",
  "Logika Pemrograman": "Cara memecah masalah menjadi instruksi sederhana yang dapat dijalankan komputer.",
  "Algoritma Pemrograman": "Urutan langkah terstruktur untuk menyelesaikan masalah menggunakan program.",
  "Design": "Perancangan tampilan dan elemen visual sebelum dibuat menjadi karya digital.",
  "Character & Movement": "Pembuatan karakter dan pengaturan gerakannya dalam proyek interaktif.",
  "Pemrograman": "Penulisan instruksi agar komputer menjalankan fungsi yang diinginkan.",
  "MIT Scratch": "Lingkungan belajar pemrograman visual dengan blok perintah untuk membuat animasi dan game.",
  "Pembuatan Game": "Penyusunan aturan, interaksi, dan elemen permainan menjadi game yang dapat dimainkan.",
  "Unity": "Game engine untuk membuat dan menjalankan proyek game 2D maupun 3D.",
  "C#": "Bahasa pemrograman yang umum digunakan untuk membuat gameplay di Unity.",
  "Game Design": "Perancangan aturan, tujuan, tantangan, dan pengalaman bermain sebuah game.",
  "Level Design": "Penyusunan level, tantangan, dan jalur yang dilalui pemain dalam game.",
  "Animation": "Pembuatan gerak untuk karakter dan objek di dalam game.",
  "Sound": "Penggunaan musik dan efek suara untuk mendukung suasana dan umpan balik game.",
  "UI and Game Management": "Pembuatan antarmuka dan pengaturan alur seperti menu, skor, serta status game.",
  "Polishing and Enhancements": "Penyempurnaan visual, suara, kontrol, dan detail sebelum game dipublikasikan.",
  "AI untuk konten": "Pemanfaatan AI untuk membantu ide dan pembuatan materi pemasaran.",
  "AI untuk copywriting, desain, video, dan iklan": "Alat AI untuk mendukung pembuatan materi promosi dari teks hingga visual.",
  "Hiragana dan Katakana": "Dua sistem huruf dasar bahasa Jepang yang digunakan dalam membaca dan menulis.",
  "Tata bahasa dasar": "Pola kalimat dan aturan dasar untuk menyampaikan maksud dalam bahasa Jepang.",
  "Kosakata IT": "Istilah teknologi informasi dalam bahasa Jepang untuk komunikasi kerja.",
  "Java": "Bahasa pemrograman untuk membangun aplikasi dan layanan backend.",
  "Spring Boot": "Framework Java untuk membangun layanan backend dan API.",
  "MyBatis": "Framework pemetaan antara kode Java dan query basis data SQL.",
  "SQL": "Bahasa untuk membaca, menambah, dan mengelola data dalam basis data relasional.",
  "SVN": "Sistem version control untuk mencatat dan mengelola perubahan kode bersama tim.",
  "Hou-Ren-Sou": "Kebiasaan komunikasi kerja Jepang: melaporkan, menghubungi, dan berkonsultasi.",
  "Komunikasi dengan klien Jepang": "Praktik komunikasi profesional untuk koordinasi proyek dengan klien Jepang.",
  "AI-assisted coding": "Penggunaan asisten AI untuk membantu menulis dan memahami kode.",
  "Code review": "Pemeriksaan kode oleh rekan atau tim untuk menemukan masalah dan meningkatkan kualitas.",
  "Waterfall": "Metode proyek berurutan, dari perencanaan hingga pengujian dan rilis.",
  "Agile": "Pendekatan kerja iteratif yang membagi proyek menjadi siklus kecil dan evaluasi rutin.",
};

export default function CurriculumAccordion({ phases }: { phases: ProgramPhase[] }) {
  const [openPhase, setOpenPhase] = useState<number | null>(null);

  const toggle = (phase: number) =>
    setOpenPhase((prev) => (prev === phase ? null : phase));

  return (
    <div className="space-y-3">
      {phases.map((phase, idx) => {
        const isOpen = openPhase === phase.phase;
        return (
          <div
            key={phase.phase}
            className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
              isOpen
                ? "border-cyan-400 dark:border-cyan-500/50 bg-white dark:bg-slate-900"
                : "border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-gray-300 dark:hover:border-slate-700"
            }`}
          >
            {/* Header */}
            <button
              onClick={() => toggle(phase.phase)}
              className="w-full flex items-center gap-4 p-5 text-left"
            >
              {/* Phase number */}
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 transition-colors duration-200 ${
                  isOpen
                    ? "bg-gradient-to-br from-cyan-500 to-blue-600 text-white"
                    : "bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400"
                }`}
              >
                {phase.phase}
              </div>

              {/* Title */}
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-400 dark:text-gray-500 mb-0.5">
                  Fase {phase.phase} · {phase.topics.length} topik
                </p>
                <h3
                  className={`font-semibold text-sm sm:text-base transition-colors duration-200 ${
                    isOpen
                      ? "text-cyan-600 dark:text-cyan-400"
                      : "text-gray-900 dark:text-white"
                  }`}
                >
                  {phase.title}
                </h3>
              </div>

              {/* Chevron */}
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="flex-shrink-0"
              >
                <ChevronDown
                  className={`w-5 h-5 transition-colors duration-200 ${
                    isOpen ? "text-cyan-500" : "text-gray-400 dark:text-gray-500"
                  }`}
                />
              </motion.div>
            </button>

            {/* Expandable content */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="px-5 pb-5 border-t border-gray-100 dark:border-slate-800 pt-4">
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4">
                      {phase.description}
                    </p>
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="w-3.5 h-3.5 text-cyan-500" />
                      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Topik yang dipelajari
                      </span>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {phase.topics.map((topic, i) => (
                        <motion.article
                          key={topic}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.04, duration: 0.2 }}
                          className="rounded-xl border border-cyan-100 bg-cyan-50/70 p-4 dark:border-cyan-900/60 dark:bg-cyan-950/25"
                        >
                          <h4 className="text-sm font-bold text-cyan-900 dark:text-cyan-100">{topic}</h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{topicExplanations[topic] ?? `Penerapan ${topic} sebagai salah satu materi praktik dalam program ini.`}</p>
                        </motion.article>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
