"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import SectionTitle from "@/components/public/shared/SectionTitle";

const featured = [
  {
    label: "AI Enhanced Fullstack Android Development Bootcamp",
    category: "Bootcamp",
    description: "Bangun aplikasi Android native dengan Java, Android Studio, API, database, Firebase, dan dukungan AI.",
    href: "/programs/ai-fullstack-android-bootcamp",
    image: "/img/suasana-belajar/program-android-bootcamp.jpg",
  },
  {
    label: "Website Programming",
    category: "Bootcamp",
    description: "Belajar membangun website fullstack dari dasar melalui HTML, CSS, JavaScript, database, Laravel, dan AI.",
    href: "/programs/ai-fullstack-website-bootcamp",
    image: "/img/website-programming-showcase.jpg",
  },
  {
    label: "Digital Marketing",
    category: "Bootcamp",
    description: "Pelajari website dan toko online, SEO, konten, social media, iklan digital, serta penerapan AI untuk marketing.",
    href: "/programs/ai-digital-marketing-bootcamp",
    image: "/img/digital-marketing-showcase.jpg",
  },
  {
    label: "Microsoft Office",
    category: "Program Kursus",
    description: "Tingkatkan produktivitas kerja dengan Word, Excel, PowerPoint, dan alat bantu AI.",
    href: "/programs",
    image: "/img/suasana-belajar/program-microsoft-office.jpg",
  },
  {
    label: "Android Development",
    category: "Program Kursus",
    description: "Pelajari dasar membuat aplikasi Android dengan Java, memahami alur aplikasi, dan memanfaatkan AI saat proses pengembangan.",
    href: "/programs",
    image: "/img/suasana-belajar/IMG-20241128-WA0046.jpg",
  },
  {
    label: "Data Science",
    category: "Bootcamp",
    description: "Olah data dengan Python, statistik, machine learning, dan bangun model untuk membuat prediksi.",
    href: "/programs/ai-machine-learning-bootcamp",
    image: "/img/suasana-belajar/IMG-20241128-WA0042.jpg",
  },
];

export default function ProgramShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<{ x: number; scrollLeft: number } | null>(null);
  const dragged = useRef(false);

  return (
    <section id="program-showcase" className="overflow-hidden bg-white py-20 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Pilihan Program HALTEV"
          title="Program Paling Diminati"
          highlight="di HALTEV"
          subtitle="Pilih jalur belajar yang sesuai dengan tujuanmu. Geser deretan program untuk melihat pilihan lainnya."
        />

        <div
          ref={trackRef}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            pointerStart.current = { x: event.clientX, scrollLeft: event.currentTarget.scrollLeft };
            dragged.current = false;
          }}
          onPointerMove={(event) => {
            if (!pointerStart.current || !trackRef.current) return;
            const distance = event.clientX - pointerStart.current.x;
            if (Math.abs(distance) > 5) dragged.current = true;
            if (dragged.current) trackRef.current.scrollLeft = pointerStart.current.scrollLeft - distance;
          }}
          onPointerUp={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
            pointerStart.current = null;
            window.setTimeout(() => { dragged.current = false; }, 0);
          }}
          onPointerCancel={() => { pointerStart.current = null; }}
          onClickCapture={(event) => { if (dragged.current) event.preventDefault(); }}
          className="grid auto-cols-[88%] grid-flow-col grid-rows-1 gap-5 overflow-x-auto overscroll-x-contain scroll-smooth snap-x snap-mandatory pb-4 cursor-grab active:cursor-grabbing sm:auto-cols-[48%] lg:auto-cols-[calc(33.333%_-_13.333px)] [scrollbar-width:thin] [scrollbar-color:#22d3ee_transparent]"
          aria-label="Daftar program pilihan, geser untuk melihat lainnya"
        >
          {featured.map((item) => (
            <Link key={item.label} href={item.href} draggable={false} className="group relative flex min-h-[340px] snap-start flex-col overflow-hidden rounded-[28px] border border-blue-400/60 bg-gradient-to-b from-sky-400 via-blue-500 to-blue-700 p-5 text-white shadow-xl shadow-blue-500/20 transition hover:-translate-y-1 hover:shadow-blue-500/30 sm:p-6">
              <div className="relative mb-5 h-32 shrink-0 rounded-[22px] border-2 border-cyan-100/90 bg-gradient-to-br from-cyan-200 via-blue-300 to-blue-500 p-1 shadow-lg shadow-blue-950/25 ring-1 ring-white/30 sm:h-36">
                <div className="relative h-full overflow-hidden rounded-[16px] bg-blue-950">
                  <Image src={item.image} alt="" fill sizes="(max-width: 640px) 88vw, (max-width: 1024px) 48vw, 31vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-blue-950/35 via-transparent to-blue-950/20" />
                  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-blue-950/35 to-transparent" />
                </div>
              </div>
              <div aria-hidden="true" className="pointer-events-none absolute -right-12 top-24 h-40 w-40 rounded-full border-[24px] border-white/15 transition-transform duration-500 group-hover:scale-110" />
              <span className="relative inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white"><Sparkles className="h-3.5 w-3.5" />{item.category}</span>
              <h3 className="relative mt-5 max-w-sm text-xl font-bold leading-snug text-white">{item.label}</h3>
              <p className="relative mt-3 flex-1 text-sm leading-relaxed text-white/85">{item.description}</p>
              <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">Lihat program <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link href="/programs" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 transition-colors hover:border-cyan-400 hover:text-cyan-700 dark:border-slate-700 dark:text-slate-200 dark:hover:text-cyan-300">Lihat Semua Program</Link>
        </div>
      </div>
    </section>
  );
}
