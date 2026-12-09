"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { portfolios } from "@/data/portfolios";

const GAP = 24; // gap-6

export default function PortfolioSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateButtons();
    window.addEventListener("resize", updateButtons);
    return () => window.removeEventListener("resize", updateButtons);
  }, [updateButtons]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + GAP), behavior: "smooth" });
  };

  const btn =
    "flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-600 dark:text-gray-300 shadow-sm transition-colors hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-400 disabled:opacity-40 disabled:pointer-events-none";

  return (
    <section className="bg-gray-50 dark:bg-slate-900/50 py-20 border-t border-gray-100 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Portofolio Alumni"
          title="Karya Nyata dari"
          highlight="Murid HALTEV"
          subtitle="Bukan sekadar teori — lihat project yang sudah dibangun dan dipresentasikan oleh alumni kami."
        />

        <div className="relative">
          <div
            ref={trackRef}
            onScroll={updateButtons}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {portfolios.map((item) => (
              <a
                key={item.id}
                href={item.youtube_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Tonton final project ${item.project_title} oleh ${item.student_name} di YouTube`}
                className="group snap-start shrink-0 basis-full sm:basis-[calc(50%-12px)] lg:basis-[calc(33.333%-16px)] flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 hover:border-cyan-400/60 hover:shadow-xl hover:shadow-gray-200/80 dark:hover:shadow-black/30 overflow-hidden transition-all duration-300"
              >
                <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <Image
                    src={item.image}
                    alt={`Presentasi ${item.project_title}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/35 transition-colors">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white opacity-0 scale-90 shadow-lg transition-all group-hover:opacity-100 group-hover:scale-100">
                      <Play className="h-6 w-6 translate-x-0.5" fill="currentColor" />
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-gray-900 dark:text-white font-semibold text-lg leading-snug group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                    {item.program} - {item.project_title} - {item.student_name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {item.description}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button type="button" onClick={() => scrollByCard(-1)} disabled={!canPrev} aria-label="Karya sebelumnya" className={btn}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => scrollByCard(1)} disabled={!canNext} aria-label="Karya berikutnya" className={btn}>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
