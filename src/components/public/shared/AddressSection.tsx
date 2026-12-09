import { MapPin, Navigation } from "lucide-react";
import SectionTitle from "./SectionTitle";

const locations = [
  { name: "Headquarter HALTEV", address: "South Quarter Dome Tower A Lt. 18, Jl. R.A. Kartini Kav. 8, Jakarta Selatan", query: "South Quarter Dome Tower A Jakarta" },
  { name: "Grand Galaxy City", address: "Jl. Boulevard Raya Blok RGA No. 30, Grand Galaxy City, Bekasi Selatan, Jawa Barat 17147", query: "HALTEV Grand Galaxy City Bekasi" },
  { name: "Bintara", address: "Jl. Bintara IV No. 01, Bintara, Bekasi Barat, Kota Bekasi, Jawa Barat 17134", query: "HALTEV Bintara Bekasi" },
  { name: "Lippo Cikarang", address: "Ruko Paragon Lippo Cikarang, Jl. Gn. Mandala, Cikarang Selatan, Kabupaten Bekasi", query: "HALTEV Ruko Paragon Lippo Cikarang" },
  { name: "Summarecon Bekasi", address: "Ruko Emerald Summarecon Bekasi, Bekasi Utara, Kota Bekasi, Jawa Barat", query: "HALTEV Summarecon Bekasi" },
  { name: "Ujung Menteng", address: "Jl. Raya Bekasi KM 25, Ujung Menteng, Cakung, Jakarta Timur", query: "HALTEV Ujung Menteng Cakung" },
];

export default function AddressSection() {
  return (
    <section id="alamat-haltev" className="bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle badge="Lokasi HALTEV" title="Belajar lebih dekat" highlight="denganmu" subtitle="Kunjungi kantor pusat atau training center HALTEV. Tanyakan ketersediaan kelas sebelum datang." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((location) => (
            <article key={location.name} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
              <MapPin className="h-6 w-6 text-cyan-400" />
              <h3 className="mt-4 font-bold text-white">{location.name}</h3>
              <p className="mt-2 min-h-12 text-sm leading-relaxed text-slate-400">{location.address}</p>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.query)}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200">Buka peta <Navigation className="h-4 w-4" /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
