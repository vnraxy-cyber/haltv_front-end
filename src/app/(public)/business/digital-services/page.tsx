import Link from "next/link";
import { ArrowUpRight, Check, Globe2, Megaphone, MousePointerClick, Search, ShoppingBag, TrendingUp } from "lucide-react";
import Navbar from "@/components/public/navbar/Navbar";
import Footer from "@/components/public/footer/Footer";

const umkmPackages = [
  { name: "Digital Start", price: "Rp 300.000 / tahun", description: "Untuk UMKM yang baru memulai digitalisasi.", features: ["Website 1 halaman", "Gratis domain dan hosting 1 tahun", "Desain mobile friendly", "Tombol WhatsApp"] },
  { name: "Digital Growth", price: "Rp 950.000 / tahun", description: "Untuk UMKM yang ingin meningkatkan penjualan.", features: ["Website hingga 6 halaman", "Gratis domain .com dan hosting 1 tahun", "SEO dasar", "Akses admin panel"] },
  { name: "Digital Scale", price: "Rp 1.570.000 / tahun", description: "Untuk bisnis yang siap berkembang lebih cepat.", features: ["Website hingga 12 halaman", "Gratis domain .com dan hosting 1 tahun", "SEO dasar dan email bisnis", "SSD diskspace 10 GB"] },
];

const growthPackages = [
  { name: "LITE", price: "Rp 1.750.000 / bulan", amount: "10 konten", description: "Membangun brand awareness dan memperkenalkan produk ke audiens baru." },
  { name: "PRO", price: "Rp 2.750.000 / bulan", amount: "15 konten", description: "Meningkatkan traffic dan konversi melalui konten serta pengelolaan iklan." },
  { name: "SCALE", price: "Rp 4.500.000 / bulan", amount: "20 konten", description: "Mengoptimalkan ROI, retargeting, dan pertumbuhan penjualan." },
];

const growthServices = [
  { icon: Search, title: "Google Ads", text: "Iklan search, display, dan video yang ditargetkan ke calon pelanggan." },
  { icon: Megaphone, title: "Social Media Ads", text: "Pengelolaan iklan Instagram, Facebook, TikTok, LinkedIn, dan YouTube." },
  { icon: ShoppingBag, title: "Konten dan desain", text: "Materi visual dan copywriting untuk memperkuat komunikasi brand." },
  { icon: TrendingUp, title: "Analisis dan optimasi", text: "Pemantauan performa, evaluasi, dan optimasi kampanye secara berkala." },
];

const packages = [
  { title: "Digitalisasi UMKM", href: "https://haltev.id/digitalisasi-umkm/" },
  { title: "Digital Growth & Revenue Optimation", href: "https://haltev.id/digital-growth-revenue-optimation/" },
];

export default function DigitalServicesPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
        <section className="relative overflow-hidden bg-gradient-to-br from-[#06122f] via-blue-950 to-cyan-950 px-4 py-24 text-white sm:py-32">
          <div className="absolute -right-20 -top-24 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="relative mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">HALTEV Digital Services</p>
            <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight sm:text-6xl">Bawa bisnis lebih siap ke dunia digital</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">Bangun kehadiran online, rapikan operasional usaha, dan kembangkan jangkauan pelanggan dengan layanan digital HALTEV.</p>
            <div className="mt-8 flex flex-wrap gap-3">{packages.map((item) => <a key={item.title} href={item.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-white transition hover:bg-cyan-400">{item.title}<ArrowUpRight className="h-4 w-4" /></a>)}</div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300"><Globe2 className="h-6 w-6" /></span>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-400">Website untuk bisnis</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Digitalisasi UMKM</h2>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">Kelola penjualan, stok, keuangan, pelanggan, dan promosi dengan lebih praktis. Website membantu usaha ditemukan pelanggan dan mendukung keputusan bisnis berbasis data.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {umkmPackages.map((plan, index) => <article key={plan.name} className={`flex flex-col rounded-3xl border p-6 shadow-sm sm:p-7 ${index === 1 ? "border-cyan-300 bg-gradient-to-br from-cyan-50 to-blue-50 shadow-cyan-900/5 dark:border-cyan-800 dark:from-cyan-950/50 dark:to-blue-950/40" : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"}`}>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">Paket Website</span>
              <h3 className="mt-3 text-2xl font-bold">{plan.name}</h3>
              <p className="mt-2 min-h-12 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{plan.description}</p>
              <p className="mt-5 text-xl font-extrabold text-blue-700 dark:text-cyan-300">{plan.price}</p>
              <ul className="mt-5 flex-1 space-y-3">{plan.features.map((feature) => <li key={feature} className="flex gap-2 text-sm text-slate-600 dark:text-slate-300"><Check className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />{feature}</li>)}</ul>
              <a href="https://haltev.id/digitalisasi-umkm/" target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600">Lihat paket <ArrowUpRight className="h-4 w-4" /></a>
            </article>)}
          </div>
          <p className="mt-5 text-center text-xs text-slate-500 dark:text-slate-400">Detail paket dan ketersediaan layanan mengikuti informasi resmi HALTEV.</p>
        </section>

        <section id="digital-growth-revenue" className="bg-slate-50 px-4 py-20 dark:bg-slate-900/60 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"><TrendingUp className="h-6 w-6" /></span>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">Strategi dan pemasaran digital</p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Digital Growth & Revenue Optimation</h2>
              <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">Tingkatkan traffic, leads, dan penjualan melalui iklan serta konten profesional. Kampanye dipantau dan dioptimasi berdasarkan performa.</p>
            </div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {growthServices.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300"><Icon className="h-5 w-5" /></span><h3 className="mt-4 font-bold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{text}</p></article>)}
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {growthPackages.map((plan, index) => <article key={plan.name} className={`rounded-3xl border p-6 sm:p-7 ${index === 1 ? "border-blue-300 bg-white shadow-lg shadow-blue-900/5 dark:border-blue-800 dark:bg-slate-950" : "border-slate-200 bg-white/70 dark:border-slate-800 dark:bg-slate-950/70"}`}>
                <div className="flex items-start justify-between gap-3"><h3 className="text-2xl font-extrabold">{plan.name}</h3><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">{plan.amount}</span></div>
                <p className="mt-4 text-xl font-extrabold text-blue-700 dark:text-cyan-300">{plan.price}</p>
                <p className="mt-3 min-h-12 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{plan.description}</p>
                <a href="https://haltev.id/digital-growth-revenue-optimation/" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-cyan-600 dark:text-blue-300">Detail paket<ArrowUpRight className="h-4 w-4" /></a>
              </article>)}
            </div>
            <div className="mt-8 rounded-2xl border border-blue-200 bg-blue-50 p-5 text-sm leading-relaxed text-slate-700 dark:border-blue-900 dark:bg-blue-950/30 dark:text-slate-200"><MousePointerClick className="mr-2 inline h-4 w-4 text-blue-600 dark:text-blue-300" />Biaya saldo iklan mengikuti kebutuhan kampanye dan ketentuan pada paket resmi. Hubungi HALTEV untuk konsultasi dan rincian layanan terbaru.</div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
