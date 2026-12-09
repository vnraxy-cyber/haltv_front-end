"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionTitle from "./SectionTitle";

const photos = [
  {
    id: 1,
    src: "/img/suasana-belajar/ff10dbad-bdc4-4dcd-9fbe-8b3ca7b8930a.jpg",
    label: "Suasana Belajar HALTEV",
  },
  {
    id: 2,
    src: "/img/suasana-belajar/IMG_4512.jpg",
    label: "Sesi Belajar",
  },
  {
    id: 3,
    src: "/img/suasana-belajar/IMG_4516.jpg",
    label: "Aktivitas Kelas",
  },
  {
    id: 4,
    src: "/img/suasana-belajar/IMG_4913.jpg",
    label: "Belajar Bersama",
  },
  {
    id: 5,
    src: "/img/suasana-belajar/IMG_4918.jpg",
    label: "Suasana Kelas HALTEV",
  },
  {
    id: 6,
    src: "/img/suasana-belajar/IMG-20241128-WA0042.jpg",
    label: "Kegiatan Belajar",
  },
  {
    id: 7,
    src: "/img/suasana-belajar/IMG-20241128-WA0046.jpg",
    label: "Belajar di HALTEV",
  },
  {
    id: 8,
    src: "/img/suasana-belajar/IMG-20241128-WA0053.jpg",
    label: "Belajar dan Berkolaborasi",
  },
];

const INTERVAL = 3500;

export default function GallerySection() {
  const n = photos.length;
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((p) => (p + 1) % n), [n]);
  const prev = () => setCurrent((p) => (p - 1 + n) % n);

  // Auto-geser; `current` jadi dependency supaya timer ter-reset
  // setelah user klik tombol/dot (tidak langsung geser lagi).
  useEffect(() => {
    const t = setInterval(next, INTERVAL);
    return () => clearInterval(t);
  }, [next, current]);

  return (
    <section className="bg-white dark:bg-slate-950 py-20 border-t border-gray-100 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Galeri"
          title="Suasana Belajar"
          highlight="di HALTEV"
          subtitle="Dari kelas intensif hingga demo day — inilah pengalaman belajar nyata yang menunggu kamu."
        />

        {/* Carousel melengkung: kartu tengah paling tinggi, kartu tepi turun dan miring mengikuti busur */}
        <div className="relative h-[340px] sm:h-[400px] overflow-hidden [--step:190px] sm:[--step:310px]">
          {photos.map((photo, i) => {
            const half = Math.floor(n / 2);
            const o = ((i - current + n + half) % n) - half;
            const a = Math.abs(o);
            const hidden = a > 2;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={photo.label}
                aria-hidden={hidden}
                tabIndex={hidden ? -1 : 0}
                className="absolute left-1/2 top-4 w-[230px] h-[260px] sm:w-[300px] sm:h-[310px] rounded-2xl overflow-hidden shadow-xl shadow-slate-900/15 transition-[transform,opacity] duration-700 ease-out group"
                style={{
                  transform: `translateX(calc(-50% + ${o} * var(--step))) translateY(${a * a * 28}px) rotate(${o * 5}deg) scale(${1 - a * 0.06})`,
                  opacity: hidden ? 0 : 1 - a * 0.2,
                  zIndex: 10 - a,
                  pointerEvents: hidden ? "none" : "auto",
                }}
              >
                <Image
                  src={photo.src}
                  alt={photo.label}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 230px, 300px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-white text-xs font-semibold bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-full">
                  {photo.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            onClick={prev}
            aria-label="Foto sebelumnya"
            className="p-2 rounded-full border border-gray-200 dark:border-slate-700 text-gray-500 dark:text-gray-400 hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {photos.map((p, i) => (
              <button
                key={p.id}
                aria-label={`Tampilkan ${p.label}`}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-5 h-2 bg-cyan-500"
                    : "w-2 h-2 bg-gray-300 dark:bg-slate-700 hover:bg-cyan-300"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Foto berikutnya"
            className="p-2 rounded-full border border-gray-200 dark:border-slate-700 text-gray-500 dark:text-gray-400 hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
