"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const promotions = [
  { src: "/img/promotions/promo-1.jpg", alt: "Buka lebih banyak peluang dengan digital skills di era AI" },
  { src: "/img/promotions/promo-2.jpg", alt: "Skill digital yang bisa langsung digunakan" },
  { src: "/img/promotions/promo-3.jpg", alt: "Lebih dari pelatihan, ruang tumbuh dan komunitas" },
  { src: "/img/promotions/promo-4.jpg", alt: "Investasi skill yang memberikan return nyata" },
  { src: "/img/promotions/promo-5.jpg", alt: "Belajar terhubung dengan praktik industri" },
];

export default function PromoCards() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const next = useCallback(() => setCurrent((index) => (index + 1) % promotions.length), []);
  const previous = useCallback(() => setCurrent((index) => (index - 1 + promotions.length) % promotions.length), []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(next, 5000);
    return () => window.clearInterval(timer);
  }, [next]);

  useEffect(() => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>("[data-promo-card]");
    if (!track || !card) return;
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap || "0");
    track.scrollTo({ left: current * (card.getBoundingClientRect().width + gap), behavior: "smooth" });
  }, [current]);

  return (
    <section aria-label="Promosi HALTEV" className="w-full overflow-hidden bg-slate-50 pt-2 pb-4 dark:bg-slate-950 sm:pt-3 sm:pb-5">
      <div className="relative">
      <div ref={trackRef} className="grid w-full auto-cols-[min(86vw,1580px)] grid-flow-col gap-6 overflow-x-auto overscroll-x-contain scroll-smooth snap-x snap-center px-[7vw] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {promotions.map((promotion, index) => (
          <Link key={promotion.src} data-promo-card href="/programs" aria-label={`${promotion.alt} — lihat program HALTEV`} className="group relative block w-full snap-start overflow-hidden rounded-[24px] bg-white shadow-lg shadow-slate-900/10 dark:bg-slate-900">
            <div className="relative aspect-[1366/428] w-full">
              <Image src={promotion.src} alt={promotion.alt} fill priority={index === 0} sizes="86vw" className="object-contain" />
            </div>
          </Link>
        ))}
      </div>
      <button onClick={previous} aria-label="Iklan sebelumnya" className="absolute left-[7.5vw] top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 text-blue-600 shadow-md transition hover:bg-white sm:p-3"><ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" /></button>
      <button onClick={next} aria-label="Iklan berikutnya" className="absolute right-[7.5vw] top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 text-blue-600 shadow-md transition hover:bg-white sm:p-3"><ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" /></button>
      </div>
      <div className="mt-4 flex justify-center gap-2" aria-label="Pilih iklan">
        {promotions.map((promotion, index) => <button key={promotion.src} onClick={() => setCurrent(index)} aria-label={`Tampilkan iklan ${index + 1}`} aria-current={current === index} className={`h-2.5 rounded-full transition-all ${current === index ? "w-7 bg-blue-600" : "w-2.5 bg-slate-300 hover:bg-blue-400 dark:bg-slate-700"}`} />)}
      </div>
    </section>
  );
}
