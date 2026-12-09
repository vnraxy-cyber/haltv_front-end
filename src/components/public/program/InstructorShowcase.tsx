"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, GraduationCap, Sparkles } from "lucide-react";
import type { Instructor } from "@/types";

export default function InstructorShowcase({
  instructors,
  programTitle,
}: {
  instructors: Instructor[];
  programTitle: string;
}) {
  const [index, setIndex] = useState(0);
  const ins = instructors[index];

  return (
    <section className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
            Pendamping Belajar
          </span>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Belajar dari Praktisi</h2>
        </div>

        {instructors.length > 1 && (
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih instruktur">
            {instructors.map((i, idx) => (
              <button
                key={i.id}
                role="tab"
                aria-selected={idx === index}
                onClick={() => setIndex(idx)}
                className={`flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full border text-sm font-medium transition-colors ${
                  idx === index
                    ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white"
                    : "bg-white dark:bg-slate-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-slate-700 hover:border-cyan-400"
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    idx === index ? "bg-white/20 text-inherit" : "bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400"
                  }`}
                >
                  {i.name.charAt(0)}
                </span>
                {i.name.split(" ")[0]}
              </button>
            ))}
          </div>
        )}
      </div>

      <article
        key={ins.id}
        className="grid md:grid-cols-[360px_1fr] rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 shadow-xl shadow-slate-900/5 dark:shadow-black/30"
      >
        {/* Panel profil */}
        <div className="relative min-h-[360px] bg-gradient-to-br from-blue-700 via-blue-500 to-cyan-400 overflow-hidden">
          <span aria-hidden="true" className="absolute -right-24 -top-16 w-80 h-80 rounded-full border border-white/30 shadow-[0_0_0_28px_rgba(255,255,255,0.07),0_0_0_58px_rgba(255,255,255,0.05)]" />

          <div className="absolute left-1/2 top-16 -translate-x-1/2 w-44 h-44 rounded-full bg-gradient-to-br from-white to-sky-200 ring-[10px] ring-white/20 flex items-center justify-center overflow-hidden">
            {ins.photo_url ? (
              <Image src={ins.photo_url} alt={ins.name} fill className="object-cover" sizes="176px" />
            ) : (
              <span className="text-7xl font-bold text-blue-600/60">{ins.name.charAt(0)}</span>
            )}
          </div>

          <div className="absolute top-5 left-5 flex items-center gap-2 px-3 py-2 rounded-xl bg-white shadow-lg text-xs font-semibold text-gray-800">
            <Sparkles className="w-4 h-4 text-cyan-500" />
            {ins.expertise.length} bidang keahlian
          </div>
          <div className="absolute top-[200px] right-5 flex items-center gap-2 px-3 py-2 rounded-xl bg-white shadow-lg text-xs font-semibold text-gray-800 max-w-[180px]">
            <GraduationCap className="w-4 h-4 text-blue-500 flex-shrink-0" />
            <span className="truncate">Mentor {programTitle}</span>
          </div>

          <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 px-5 py-4 text-white">
            <p className="font-bold text-lg leading-tight">{ins.name}</p>
            <p className="text-sm text-white/85 mt-0.5">{ins.title}</p>
          </div>
        </div>

        {/* Detail */}
        <div className="p-8 sm:p-10 flex flex-col justify-center gap-5">
          <p className="text-xl sm:text-2xl font-semibold leading-snug text-gray-900 dark:text-white">
            {ins.bio}
          </p>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500 mb-3">
              Keahlian
            </p>
            <div className="flex flex-wrap gap-2">
              {ins.expertise.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 text-xs font-medium border border-cyan-200 dark:border-cyan-500/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          {ins.linkedin_url && (
            <a
              href={ins.linkedin_url}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors self-start"
            >
              Lihat profil LinkedIn <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </article>
    </section>
  );
}
