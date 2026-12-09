"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Database, Code2, Megaphone, ShieldCheck } from "lucide-react";

// Chip melayang di sekitar visual (mengikuti layout Career Path: teks singkat + visual)
const chips = [
  { icon: Database, label: "Data Science & AI", pos: "top-6 left-0 sm:-left-4", tint: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300", delay: 0 },
  { icon: Code2, label: "Software Engineering", pos: "top-24 right-0 sm:-right-6", tint: "bg-cyan-50 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-300", delay: 0.8 },
  { icon: Megaphone, label: "Digital Marketing", pos: "bottom-24 left-0 sm:-left-8", tint: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300", delay: 1.6 },
  { icon: ShieldCheck, label: "Cyber Security", pos: "bottom-6 right-2 sm:-right-2", tint: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300", delay: 2.4 },
];

export default function Hero() {
  return (
    <section className="relative flex items-center overflow-hidden bg-white dark:bg-slate-950 min-h-[72vh]">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full bg-blue-100 dark:bg-blue-600/8 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-[700px] h-[700px] rounded-full bg-cyan-100 dark:bg-cyan-500/8 blur-3xl" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(34,211,238,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.8) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 pb-10 lg:pt-36 grid lg:grid-cols-2 gap-14 items-center">
        {/* Teks singkat */}
        <div className="text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight mb-5">
            Belajar Teknologi &{" "}
            <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 bg-clip-text text-transparent">
              AI
            </span>{" "}
            dari Pemula hingga Profesional
          </h1>

          <p className="text-gray-500 dark:text-gray-400 text-lg max-w-md mx-auto lg:mx-0 mb-8">
            Kuasai skill digital terkini bersama mentor berpengalaman.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Link
              href="/programs"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-base hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/25"
            >
              Lihat Semua Program
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="#"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap px-6 py-3.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 text-gray-800 dark:text-white font-semibold text-base hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Konsultasi Gratis
            </Link>
          </div>
        </div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-md h-[420px] sm:h-[460px]">
          <div className="absolute inset-6 rounded-full bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-100 dark:from-blue-500/15 dark:via-slate-900 dark:to-cyan-500/10" />
          <div className="absolute inset-0 m-auto w-[78%] aspect-square rounded-full border border-cyan-200/70 dark:border-cyan-500/20" />
          <div className="absolute inset-0 m-auto w-[58%] aspect-square rounded-full border border-blue-200/70 dark:border-blue-500/20" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Image
              src="/img/Logo-Haltev-Transparan.png"
              alt="HALTEV"
              width={360}
              height={360}
              className="h-auto w-56 drop-shadow-[0_12px_30px_rgba(14,165,233,0.45)] sm:w-64 lg:w-72"
              priority
            />
          </div>

          {chips.map(({ icon: Icon, label, pos, tint, delay }) => (
            <motion.div
              key={label}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
              className={`absolute ${pos} flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-lg shadow-slate-900/10 text-sm font-semibold text-gray-800 dark:text-gray-100 whitespace-nowrap`}
            >
              <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${tint}`}>
                <Icon className="w-4 h-4" />
              </span>
              {label}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
