"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";

export default function PopupAd() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-[min(700px,92vw)] max-h-[92vh] rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 z-10 flex items-center justify-center w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors"
          aria-label="Tutup iklan"
        >
          <X size={18} />
        </button>

        <Link
          href="/programs?type=reguler"
          onClick={() => setOpen(false)}
          className="block max-h-[82vh] overflow-y-auto rounded-2xl"
          aria-label="Lihat program kursus HALTEV"
        >
          <Image
            src="/img/nav-popups/program-kursus-unggulan.png"
            alt="Skill baru, peluang baru. Temukan kelas yang sesuai dengan tujuanmu."
            width={700}
            height={500}
            sizes="(max-width: 768px) 92vw, 700px"
            className="block h-auto w-full"
            priority
          />
        </Link>
        <button
          onClick={() => setOpen(false)}
          className="absolute bottom-2 right-3 z-10 rounded-full bg-slate-950/55 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur hover:bg-slate-950/75 transition-colors"
        >
          Tidak, terima kasih
        </button>
      </div>
    </div>
  );
}
