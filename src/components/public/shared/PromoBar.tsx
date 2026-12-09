import Link from "next/link";

const messages = [
  "Diskon Spesial Tenaga Pendidik",
  "Khusus Guru, Dosen & Tenaga Pendidik",
  "Belajar Skill Digital dengan Harga Lebih Hemat",
  "Hubungi Kami untuk Info Diskon",
];

// Satu rangkaian pesan diulang agar lebar cukup, lalu digandakan untuk loop mulus (-50%).
function Set({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div className="flex items-center shrink-0" aria-hidden={ariaHidden}>
      {[...messages, ...messages].map((text, i) => (
        <span key={i} className="flex items-center gap-8 pr-8 whitespace-nowrap">
          <span aria-hidden="true" className="text-white/90">✦</span>
          {text}
        </span>
      ))}
    </div>
  );
}

export default function PromoBar({ hidden = false }: { hidden?: boolean }) {
  return (
    <Link
      href="/programs"
      aria-label="Diskon untuk tenaga pendidik — lihat program"
      className={`marquee-pause block overflow-hidden bg-gradient-to-r from-blue-700 via-blue-600 to-blue-700 text-white text-sm font-semibold transition-[max-height,opacity] duration-300 ${
        hidden ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
      }`}
    >
      <div className="marquee-track h-10 items-center" style={{ "--marquee-duration": "40s" } as React.CSSProperties}>
        <Set />
        <Set ariaHidden />
      </div>
    </Link>
  );
}
