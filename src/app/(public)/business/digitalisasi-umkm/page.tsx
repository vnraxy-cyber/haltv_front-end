import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Globe2,
  LayoutTemplate,
  Mail,
  Search,
  ShoppingBag,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import Navbar from "@/components/public/navbar/Navbar";
import Footer from "@/components/public/footer/Footer";
import WebsiteProjectGallery from "./WebsiteProjectGallery";

const packages = [
  {
    name: "Digital Start",
    audience: "Mulai hadir online",
    price: "Rp 300.000",
    unit: "/ tahun",
    description: "Website sederhana untuk memperkenalkan usahamu.",
    features: ["1 halaman website", "Domain & hosting 1 tahun", "Tampilan mobile friendly", "Tombol WhatsApp"],
  },
  {
    name: "Digital Growth",
    audience: "Siap berkembang",
    price: "Rp 950.000",
    unit: "/ tahun",
    description: "Perluas informasi bisnis dan mudahkan pelanggan menemukanmu.",
    features: ["Hingga 6 halaman website", "Domain .com & hosting 1 tahun", "SEO dasar", "Akses admin WordPress"],
    featured: true,
  },
  {
    name: "Digital Scale",
    audience: "Kembangkan bisnis",
    price: "Rp 1.570.000",
    unit: "/ tahun",
    description: "Website lebih lengkap dengan dukungan kebutuhan bisnis lanjutan.",
    features: ["Hingga 12 halaman website", "Domain .com & hosting 1 tahun", "1 email bisnis", "SEO dasar & SSD 10 GB"],
  },
];

const benefits = [
  { icon: Globe2, title: "Jangkau lebih luas", text: "Bawa bisnismu ke pelanggan di mana pun mereka berada." },
  { icon: TrendingUp, title: "Tumbuh dengan data", text: "Kenali produk, pelanggan, dan peluang penjualan." },
  { icon: BadgeCheck, title: "Tampil terpercaya", text: "Bangun kehadiran online yang rapi dan profesional." },
];

const whatsapp = "https://wa.me/6287800092728?text=Halo%20HALTEV%2C%20saya%20ingin%20konsultasi%20Digitalisasi%20UMKM.";

const websiteShowcases = [
  { name: "Hakken Cafe & Coworking", href: "https://hakenn.vercel.app/", image: 1 },
  { name: "Bleum Florist", href: "https://bluem-website.vercel.app/", image: 2 },
  { name: "Bleum Florist", href: "https://bluem-website.vercel.app/", image: 2 },
  { name: "Royal Peony", href: "https://royal-peonyy.vercel.app/", image: 3 },
  { name: "Warisan Analog", href: "https://warisan-analog.vercel.app/", image: 4 },
  { name: "Mazaya", href: "https://mazaya-tau.vercel.app/", image: 5 },
  { name: "Joins Sepatu Roda", href: "https://joins-lovat.vercel.app/", image: 6 },
  { name: "Sate Taichan Bengawan", href: "https://taichan-bengawan.vercel.app/", image: 7 },
  { name: "Monic Laundry", href: "https://moniclaundry-two.vercel.app/", image: 8 },
  { name: "Rumah Yoga Galaxy", href: "https://rumah-yoga-galaxy.vercel.app/", image: 10 },
  { name: "Rumah Yoga Galaxy", href: "https://rumah-yoga-galaxy.vercel.app/", image: 10 },
  { name: "Best Kids", href: "https://bestkids.vercel.app/index.html", image: 11 },
  { name: "Frei Play", href: "https://frei-play.vercel.app/", image: 12 },
  { name: "AutoGlaze Express", href: "https://autoglaze-express.vercel.app/", image: 13 },
  { name: "Amore Vet & Pet Clinic", href: "https://amore-vet-pet-clinic.vercel.app/", image: 14 },
  { name: "Ban Truk", href: "https://ban-truk.vercel.app/", image: 15 },
  { name: "Gaura Skin Clinic", href: "https://gaura-skin.vercel.app/", image: 16 },
  { name: "Back & Forth Padel Club", href: "https://back-forth-padel-club-galaxy.vercel.app/", image: "/img/digitalisasi-projects/back-forth-padel-club-v2.png" },
  { name: "Galaxy Lawyer", href: "https://lawyear-galaxy.vercel.app/", image: "/img/digitalisasi-projects/galaxy-lawyer-v2.png" },
  { name: "Nangkring Seblak", href: "https://nangkring-seblak.vercel.app/", image: 20 },
];

export default function DigitalisasiUMKMPage() {
  return (
    <>
      <Navbar />
      <main className="overflow-hidden bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
        <section className="relative isolate bg-gradient-to-br from-[#06122f] via-blue-950 to-cyan-950 px-4 pb-16 pt-32 text-white sm:px-6 sm:pb-24 sm:pt-40">
          <div aria-hidden="true" className="absolute -right-32 -top-28 -z-10 h-[32rem] w-[32rem] rounded-full bg-cyan-400/15 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-44 left-1/4 -z-10 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-white/5 px-4 py-2 text-sm font-semibold text-cyan-200"><Globe2 className="h-4 w-4" />HALTEV Digital Services</span>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">Digitalisasi UMKM</p>
              <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-tight sm:text-6xl">Bisnismu siap tumbuh di dunia digital</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">Bangun website bisnis yang praktis, mudah diakses, dan sesuai kebutuhan usahamu.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#paket-website" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3.5 font-bold text-white shadow-lg shadow-cyan-950/30 transition hover:brightness-110">Lihat paket <ArrowRight className="h-4 w-4" /></a>
                <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 font-semibold text-white transition hover:bg-white/15">Konsultasi gratis <ArrowUpRight className="h-4 w-4" /></a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-5 rounded-[2rem] bg-cyan-400/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-slate-900/80 p-4 shadow-2xl shadow-black/30 backdrop-blur sm:p-6">
                <div className="flex items-center gap-2 border-b border-white/10 pb-4">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-3 h-7 flex-1 rounded-lg bg-white/5 px-3 py-1.5 text-xs text-slate-400">websiteusahamu.com</span>
                </div>
                <div className="grid gap-4 py-5 sm:grid-cols-[1fr_0.8fr] sm:items-center">
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300"><ShoppingBag className="h-5 w-5" /></span>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">Etalase bisnismu</p>
                    <p className="mt-2 text-2xl font-bold">Cerita usahamu, tampil lebih profesional.</p>
                    <span className="mt-4 inline-flex rounded-lg bg-cyan-400 px-3 py-2 text-xs font-bold text-slate-950">Hubungi kami</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[{ icon: LayoutTemplate, label: "Profil bisnis" }, { icon: Search, label: "Mudah ditemukan" }, { icon: Smartphone, label: "Ramah mobile" }, { icon: Mail, label: "Kontak pelanggan" }].map(({ icon: Icon, label }) => <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-400/15 text-blue-200"><Icon className="h-4 w-4" /></span><p className="mt-3 text-xs font-semibold text-slate-200">{label}</p></div>)}
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-emerald-300/15 bg-emerald-300/5 px-3 py-2 text-xs text-emerald-200"><Check className="h-4 w-4" />Satu website untuk memperkenalkan usahamu</div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">Manfaat digitalisasi</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Lebih mudah ditemukan. Lebih siap berkembang.</h2>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {benefits.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-slate-200 bg-gradient-to-br from-cyan-50 to-white p-6 dark:border-slate-800 dark:from-cyan-950/30 dark:to-slate-900"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300"><Icon className="h-6 w-6" /></span><h3 className="mt-5 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{text}</p></article>)}
          </div>
        </section>

        <section className="bg-slate-50 px-4 py-16 dark:bg-slate-900/60 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">Portofolio digital</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Website yang sudah kami bantu wujudkan</h2>
              <p className="mt-3 text-slate-600 dark:text-slate-300">Geser ke samping untuk melihat proyek lainnya. Pilih gambar untuk mengunjungi websitenya.</p>
            </div>
            <WebsiteProjectGallery projects={websiteShowcases} />
          </div>
        </section>

        <section id="paket-website" className="scroll-mt-24 bg-slate-50 px-4 py-16 dark:bg-slate-900/60 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">Paket website</p><h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Pilih yang pas untuk usahamu</h2><p className="mt-3 max-w-xl text-slate-600 dark:text-slate-300">Mulai dari website sederhana hingga kebutuhan bisnis yang lebih lengkap.</p></div>
              <a href="https://haltev.id/digitalisasi-umkm/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-cyan-600 dark:text-cyan-300">Info resmi HALTEV <ArrowUpRight className="h-4 w-4" /></a>
            </div>
            <div className="mt-9 grid gap-5 lg:grid-cols-3">
              {packages.map((plan) => <article key={plan.name} className={`relative flex flex-col overflow-hidden rounded-3xl border p-6 sm:p-7 ${plan.featured ? "border-cyan-400 bg-gradient-to-br from-blue-700 via-blue-700 to-cyan-700 text-white shadow-xl shadow-blue-900/15 lg:-translate-y-2" : "border-slate-200 bg-white text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-white"}`}>
                {plan.featured && <span className="absolute right-5 top-5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-cyan-100">Paling dipilih</span>}
                <p className={`text-xs font-bold uppercase tracking-[0.16em] ${plan.featured ? "text-cyan-100" : "text-cyan-700 dark:text-cyan-300"}`}>{plan.audience}</p>
                <h3 className="mt-3 text-2xl font-extrabold">{plan.name}</h3>
                <p className={`mt-2 min-h-12 text-sm leading-relaxed ${plan.featured ? "text-blue-100" : "text-slate-600 dark:text-slate-300"}`}>{plan.description}</p>
                <p className="mt-6"><span className="text-3xl font-extrabold">{plan.price}</span><span className={`ml-1 text-sm ${plan.featured ? "text-blue-100" : "text-slate-500 dark:text-slate-400"}`}>{plan.unit}</span></p>
                <ul className="mt-6 flex-1 space-y-3">{plan.features.map((feature) => <li key={feature} className={`flex items-start gap-2.5 text-sm ${plan.featured ? "text-blue-50" : "text-slate-600 dark:text-slate-300"}`}><Check className={`mt-0.5 h-4 w-4 shrink-0 ${plan.featured ? "text-cyan-200" : "text-cyan-600 dark:text-cyan-400"}`} />{feature}</li>)}</ul>
                <a href={`${whatsapp}%20Paket%20${encodeURIComponent(plan.name)}.`} target="_blank" rel="noreferrer" className={`mt-8 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-bold transition ${plan.featured ? "bg-white text-blue-800 hover:bg-cyan-50" : "bg-blue-700 text-white hover:bg-blue-600"}`}>Pilih paket <ArrowUpRight className="h-4 w-4" /></a>
              </article>)}
            </div>
            <p className="mt-5 text-center text-xs text-slate-500 dark:text-slate-400">Perlu sistem inventory, POS, e-commerce, atau website khusus? <a href={whatsapp} target="_blank" rel="noreferrer" className="font-semibold text-blue-700 hover:text-cyan-600 dark:text-cyan-300">Konsultasikan kebutuhanmu.</a></p>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-[2rem] bg-gradient-to-r from-[#071433] via-blue-950 to-cyan-950 p-7 text-white sm:p-10 md:flex-row md:items-center">
            <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Butuh arahan?</p><h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Ceritakan kebutuhan bisnismu ke HALTEV.</h2><p className="mt-2 max-w-2xl text-sm text-slate-300">Tim HALTEV siap membantu memilih solusi digital yang sesuai.</p></div>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-300">Konsultasi sekarang <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
