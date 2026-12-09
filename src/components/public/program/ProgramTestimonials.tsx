"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Testimonial } from "@/types";

export default function ProgramTestimonials({ items }: { items: Testimonial[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<{ x: number; scrollLeft: number } | null>(null);
  const dragged = useRef(false);

  // Geser sejauh satu kartu; di ujung, kembali ke sisi sebaliknya
  const slide = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const max = track.scrollWidth - track.clientWidth;
    if (direction === 1 && track.scrollLeft >= max - 4) track.scrollTo({ left: 0, behavior: "smooth" });
    else if (direction === -1 && track.scrollLeft <= 4) track.scrollTo({ left: max, behavior: "smooth" });
    else track.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: "smooth" });
  };

  const endDrag = () => {
    pointerStart.current = null;
    if (trackRef.current) trackRef.current.style.scrollSnapType = "";
  };

  return (
    <section className="min-w-0 overflow-hidden" aria-label="Testimoni alumni program">
      <h2 className="mb-6 text-center text-2xl font-bold text-gray-900 dark:text-white">Kata Alumni</h2>
      <div
        ref={trackRef}
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse") return;
          event.currentTarget.setPointerCapture(event.pointerId);
          pointerStart.current = { x: event.clientX, scrollLeft: event.currentTarget.scrollLeft };
          dragged.current = false;
          event.currentTarget.style.scrollSnapType = "none";
        }}
        onPointerMove={(event) => {
          if (!pointerStart.current || !trackRef.current) return;
          const distance = event.clientX - pointerStart.current.x;
          if (Math.abs(distance) > 5) dragged.current = true;
          if (dragged.current) trackRef.current.scrollLeft = pointerStart.current.scrollLeft - distance;
        }}
        onPointerUp={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
          endDrag();
          window.setTimeout(() => { dragged.current = false; }, 0);
        }}
        onPointerCancel={endDrag}
        onClickCapture={(event) => { if (dragged.current) event.preventDefault(); }}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-4 [scrollbar-width:thin] [scrollbar-color:#22d3ee_transparent] cursor-grab active:cursor-grabbing select-none"
        aria-label="Geser untuk melihat testimoni alumni lainnya"
      >
        {items.map((item, index) => {
          const blue = index % 2 === 0;
          return (
            <article key={item.id} className={`flex min-h-[250px] w-[88%] shrink-0 snap-start flex-col rounded-2xl border p-5 shadow-sm sm:w-[48%] lg:w-[calc(33.333%-11px)] sm:p-6 ${blue ? "border-blue-400/50 bg-gradient-to-br from-sky-500 to-blue-700 text-white" : "border-slate-200 bg-white text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-white"}`}>
              <div className="flex items-center justify-between">
                <Quote className={`h-6 w-6 ${blue ? "text-white/70" : "text-cyan-600 dark:text-cyan-400"}`} />
                {item.rating > 0 && <div className="flex gap-0.5" aria-label={`${item.rating} dari 5 bintang`}>{Array.from({ length: item.rating }).map((_, starIndex) => <Star key={starIndex} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />)}</div>}
              </div>
              <p className={`mt-4 flex-1 text-sm leading-relaxed ${blue ? "text-white/95" : "text-slate-600 dark:text-slate-300"}`}>&ldquo;{item.quote}&rdquo;</p>
              <div className={`mt-5 border-t pt-4 ${blue ? "border-white/25" : "border-slate-100 dark:border-slate-800"}`}>
                <p className={`font-bold ${blue ? "text-white" : "text-slate-900 dark:text-white"}`}>{item.author_name}</p>
                <p className={`mt-1 text-xs ${blue ? "text-white/75" : "text-slate-500 dark:text-slate-400"}`}>{item.title}{item.company ? ` · ${item.company}` : ""}</p>
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-3 flex justify-center gap-3">
        {([-1, 1] as const).map((direction) => (
          <button
            key={direction}
            type="button"
            onClick={() => slide(direction)}
            aria-label={direction === -1 ? "Testimoni sebelumnya" : "Testimoni berikutnya"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {direction === -1 ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
          </button>
        ))}
      </div>
    </section>
  );
}
