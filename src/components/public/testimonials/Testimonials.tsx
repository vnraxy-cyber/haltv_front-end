"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { getFeaturedTestimonials } from "@/data/testimonials";
import { programs } from "@/data/programs";
import SectionTitle from "@/components/public/shared/SectionTitle";

const cardClass =
  "rounded-3xl rounded-bl-none border border-slate-100 bg-white p-6 shadow-lg shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900";
const cardTitleClass = "text-base font-bold text-slate-800 dark:text-white sm:text-lg";
const cardTextClass = "mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base";

export default function Testimonials() {
  const items = getFeaturedTestimonials();
  const [active, setActive] = useState(0);
  const item = items[active];
  if (!item) return null;

  const program = programs.find((entry) => entry.id === item.program_id);
  const move = (step: number) => setActive((current) => (current + step + items.length) % items.length);

  return (
    <section className="overflow-hidden border-t border-gray-100 bg-white py-20 dark:border-slate-800/60 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle badge="Testimoni" title="Apa Kata" highlight="Alumni Kami" subtitle="Dengarkan pengalaman belajar alumni dari berbagai program HALTEV." />

        <div className="relative flex flex-col gap-5 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-8" aria-live="polite">
          {/* Latar abu di belakang nama, foto, dan kartu atas */}
          <div aria-hidden="true" className="absolute inset-x-10 top-0 hidden h-[420px] rounded-tl-[110px] rounded-tr-xl bg-slate-100 dark:bg-slate-900/60 lg:block" />

          {/* Kiri: nama alumni di atas, kartu kelas di bawah */}
          <div className="relative order-2 flex flex-col justify-between gap-8 lg:order-1 lg:min-h-[560px]">
            <div className="text-center lg:pl-28 lg:pt-12 lg:text-left">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">{item.author_name}</h3>
              <p className="mt-2 text-base text-slate-500 dark:text-slate-400 sm:text-lg">{item.company}</p>
            </div>
            <div className={cardClass}>
              <h4 className={cardTitleClass}>Kelas yang diikuti</h4>
              <p className={cardTextClass}>{program?.title ?? item.title}</p>
            </div>
          </div>

          {/* Tengah: foto alumni */}
          <div className="relative order-1 flex flex-col items-center justify-end lg:order-2 lg:h-[420px] lg:w-[340px]">
            <Quote aria-hidden="true" className="absolute -left-2 top-2 h-24 w-24 rotate-180 fill-slate-300 text-slate-300 dark:fill-slate-700 dark:text-slate-700" />
            {item.author_photo_url ? (
              <Image src={item.author_photo_url} alt={item.author_name} width={340} height={400} className="relative h-80 w-auto object-contain object-bottom lg:h-[372px]" />
            ) : (
              <div aria-hidden="true" className="relative mb-10 flex h-52 w-52 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-700 text-7xl font-bold text-white shadow-xl shadow-blue-500/25 lg:h-60 lg:w-60">
                {item.author_name.charAt(0)}
              </div>
            )}
            <div className="relative w-full max-w-[340px] rounded-t-2xl bg-slate-900 py-3 text-center text-lg font-bold text-white dark:bg-slate-700">
              Alumni HALTEV
            </div>
          </div>

          {/* Kanan: kutipan di atas, ajakan di bawah */}
          <div className="relative order-3 flex flex-col justify-between gap-5 lg:min-h-[560px]">
            <div className={`${cardClass} lg:mt-8`}>
              <h4 className={cardTitleClass}>Pengalaman belajar di HALTEV</h4>
              <p className={cardTextClass}>{item.quote}</p>
            </div>
            <div className={cardClass}>
              <h4 className={cardTitleClass}>Mau belajar seperti {item.author_name.split(" ")[0]}?</h4>
              <p className={cardTextClass}>{program?.short_description ?? "Lihat pilihan kelas HALTEV."}</p>
              <Link href={program ? `/programs/${program.slug}` : "/programs"} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline dark:text-cyan-400">
                Lihat kelas <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Pindah alumni */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button type="button" onClick={() => move(-1)} aria-label="Alumni sebelumnya" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="min-w-14 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
            {active + 1} / {items.length}
          </span>
          <button type="button" onClick={() => move(1)} aria-label="Alumni berikutnya" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
