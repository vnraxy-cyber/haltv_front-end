"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

type WebsiteProject = {
  name: string;
  href: string;
  image: number | string;
};

export default function WebsiteProjectGallery({ projects }: { projects: WebsiteProject[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<{ x: number; scrollLeft: number } | null>(null);
  const dragged = useRef(false);

  return (
    <div
      ref={trackRef}
      onPointerDown={(event) => {
        if (event.pointerType !== "mouse") return;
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
      onClickCapture={(event) => {
        if (dragged.current) {
          event.preventDefault();
          event.stopPropagation();
        }
      }}
      className="flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-3 [scrollbar-width:thin] [scrollbar-color:#22d3ee_transparent] cursor-grab active:cursor-grabbing"
      aria-label="Portofolio website UMKM, geser untuk melihat proyek lainnya"
    >
      {Array.from({ length: Math.ceil(projects.length / 6) }, (_, pageIndex) => (
        <div key={pageIndex} className="grid w-full flex-none snap-center grid-cols-2 grid-rows-3 gap-4 sm:grid-cols-3 sm:grid-rows-2 sm:gap-5">
          {projects.slice(pageIndex * 6, pageIndex * 6 + 6).map((project, projectIndex) => (
            <a
              key={`${project.name}-${pageIndex * 6 + projectIndex}`}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Buka website ${project.name} di tab baru`}
              className={`group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-slate-950 ${project.name === "Nangkring Seblak" ? "col-start-1 row-start-2" : ""}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-200 dark:bg-slate-800">
                <Image
                  src={typeof project.image === "number" ? `/img/digitalisasi-projects/project-${String(project.image).padStart(2, "0")}.png` : project.image}
                  alt={`Tampilan website ${project.name}`}
                  fill
                  sizes="(max-width: 640px) 44vw, (max-width: 1280px) 30vw, 380px"
                  draggable={false}
                  className="pointer-events-none object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-3 sm:px-4">
                <h3 className="truncate text-sm font-bold text-slate-800 dark:text-white sm:text-base">{project.name}</h3>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-cyan-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-cyan-400" />
              </div>
            </a>
          ))}
        </div>
      ))}
    </div>
  );
}
