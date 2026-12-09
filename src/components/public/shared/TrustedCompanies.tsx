import Image from "next/image";
import SectionTitle from "./SectionTitle";
import { partners } from "@/data/partners";

type Partner = (typeof partners)[number];

// Setiap baris diulang supaya marquee tetap tersambung saat bergerak.
function Lane({ items, duration, reverse }: { items: Partner[]; duration: number; reverse?: boolean }) {
  const set = [...items, ...items];
  return (
    <div className="marquee-pause overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div
        className={`marquee-track items-center py-3 ${reverse ? "marquee-reverse" : ""}`}
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5" aria-hidden={copy === 1}>
            {set.map((partner, i) => (
              <div
                key={`${partner.id}-${i}`}
                className="flex h-20 w-36 shrink-0 items-center justify-center px-1 opacity-85 transition-opacity duration-200 hover:opacity-100 sm:w-44"
              >
                <Image
                  src={partner.logo_url}
                  alt={`Logo ${partner.name}`}
                  width={208}
                  height={72}
                  loading="lazy"
                  className="max-h-16 max-w-full w-auto object-contain"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TrustedCompanies() {
  const active = partners.filter((p) => p.is_active);
  const half = Math.ceil(active.length / 2);

  return (
    <section className="bg-gray-50 dark:bg-slate-900 py-20 border-t border-gray-100 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Mitra Kami"
          title="Dipercaya oleh"
          highlight="Perusahaan Terkemuka"
          subtitle="Alumni HALTEV kini berkarir di perusahaan teknologi dan korporasi terkemuka di Indonesia dan Asia Tenggara."
        />
        {/* Dua lajur berjalan sendiri-sendiri: arah dan kecepatan berbeda */}
        <div className="space-y-2">
          <Lane items={active.slice(0, half)} duration={58} />
          <Lane items={active.slice(half)} duration={64} reverse />
        </div>
      </div>
    </section>
  );
}
