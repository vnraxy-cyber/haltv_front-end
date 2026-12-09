"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Users, BookOpen, Award, Briefcase, HeartHandshake, Compass, MessageCircle } from "lucide-react";
import SectionTitle from "./SectionTitle";

const reasons = [
  {
    icon: Briefcase,
    title: "Bootcamp untuk Persiapan Kerja",
    description:
      "Program intensif dengan pembelajaran terstruktur, proyek portofolio, career coaching, serta kesempatan internship dan penyaluran kerja sesuai program.",
  },
  {
    icon: BookOpen,
    title: "Kurikulum AI dan Proyek Praktik",
    description:
      "Materi mengikuti kebutuhan industri dan menerapkan AI untuk membantu peserta berlatih melalui proyek.",
  },
  {
    icon: MessageCircle,
    title: "Career Coaching",
    description:
      "Persiapkan CV dan portofolio, lalu berlatih wawancara melalui simulasi bersama tim HALTEV.",
  },
  {
    icon: HeartHandshake,
    title: "Kesempatan Magang dan Job Connector",
    description:
      "HALTEV menghubungkan peserta dengan kesempatan magang dan mitra rekrutmen; kesempatan mengikuti seleksi mengikuti kebutuhan perusahaan.",
  },
  {
    icon: Award,
    title: "Portofolio dan Sertifikasi",
    description:
      "Bangun portofolio proyek dan ikuti sertifikasi BNSP atau internasional sesuai program yang dipilih.",
  },
  {
    icon: Users,
    title: "Kelas Semi-Private",
    description:
      "Belajar online atau offline dalam kelas kecil berisi sekitar 3–5 peserta agar sesi lebih fokus.",
  },
  {
    icon: Compass,
    title: "Mentor Praktisi",
    description:
      "Belajar bersama instruktur profesional dan praktisi yang memiliki pengalaman di bidangnya.",
  },
];

export default function WhyChooseUs() {
  const cardsRef = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<{ x: number; scrollLeft: number } | null>(null);
  const dragged = useRef(false);

  return (
    <section className="bg-gray-50 dark:bg-slate-900/50 py-20 border-t border-gray-100 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Kenapa Harus HALTEV"
          title="Bukan Sekadar Kursus,"
          highlight="Investasi Karir Nyata"
          subtitle="Kenali program bootcamp dan dukungan belajar serta persiapan karier yang tersedia di HALTEV."
        />

        <div
          ref={cardsRef}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            pointerStart.current = { x: event.clientX, scrollLeft: event.currentTarget.scrollLeft };
            dragged.current = false;
          }}
          onPointerMove={(event) => {
            if (!pointerStart.current || !cardsRef.current) return;
            const distance = event.clientX - pointerStart.current.x;
            if (Math.abs(distance) > 5) dragged.current = true;
            if (dragged.current) cardsRef.current.scrollLeft = pointerStart.current.scrollLeft - distance;
          }}
          onPointerUp={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
            pointerStart.current = null;
            window.setTimeout(() => { dragged.current = false; }, 0);
          }}
          onPointerCancel={() => { pointerStart.current = null; }}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-smooth pb-4 touch-pan-x cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: "none" }}
          aria-label="Keunggulan HALTEV, geser untuk melihat lainnya"
        >
          {reasons.map((item, i) => {
            // Selang-seling biru dan putih di sepanjang carousel.
            const blue = i % 2 === 0;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.1 }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className={`group relative w-[300px] min-h-[300px] shrink-0 snap-start overflow-hidden flex flex-col p-8 rounded-[28px] transition-transform duration-300 hover:-translate-y-1 ${
                  blue
                    ? "bg-gradient-to-b from-sky-400 via-blue-500 to-blue-700 text-white shadow-xl shadow-blue-500/25 border border-blue-400/60"
                    : "bg-white dark:bg-slate-900 text-gray-900 dark:text-white border border-gray-200 dark:border-slate-800 shadow-lg shadow-slate-900/5"
                }`}
              >
                {/* lingkaran dekoratif kanan atas */}
                <span
                  aria-hidden="true"
                  className={`absolute -top-20 -right-20 w-60 h-60 rounded-full ${
                    blue ? "bg-white/15" : "bg-blue-50 dark:bg-slate-800/60"
                  }`}
                />
                {/* ikon watermark kanan bawah */}
                <item.icon
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className={`absolute -bottom-6 -right-6 w-40 h-40 ${
                    blue ? "text-white/20" : "text-blue-100 dark:text-slate-800"
                  }`}
                />

                <div
                  className={`relative w-14 h-14 rounded-2xl flex items-center justify-center ${
                    blue
                      ? "bg-white/25 border border-white/30 text-white"
                      : "bg-blue-50 dark:bg-cyan-500/10 border border-blue-100 dark:border-cyan-500/20 text-blue-600 dark:text-cyan-400"
                  }`}
                >
                  <item.icon className="w-6 h-6" />
                </div>

                <h3 className="relative mt-12 text-xl font-bold leading-snug">{item.title}</h3>
                <span
                  aria-hidden="true"
                  className={`relative block mt-3 h-[3px] w-10 rounded-full ${blue ? "bg-white/80" : "bg-blue-500"}`}
                />
                <p
                  className={`relative mt-4 text-sm leading-relaxed max-w-[85%] ${
                    blue ? "text-white/90" : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
