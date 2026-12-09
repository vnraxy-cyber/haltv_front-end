import Link from "next/link";
import { ArrowUpRight, BadgeCheck, BriefcaseBusiness, CheckCircle2, ShieldCheck } from "lucide-react";
import Navbar from "@/components/public/navbar/Navbar";
import Footer from "@/components/public/footer/Footer";

const areas = ["Office & operator komputer", "Digital marketing", "Jaringan komputer", "Web & mobile programmer", "Database & data science", "Teknologi informasi"];
const benefits = [
  { icon: BadgeCheck, title: "Standar nasional", text: "Sertifikasi kompetensi BNSP." },
  { icon: CheckCircle2, title: "Validasi skill", text: "Buktikan kemampuan profesionalmu." },
  { icon: BriefcaseBusiness, title: "Dukung karier", text: "Perkuat profil profesional." },
];

export default function SertifikasiBNSPPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#071433] via-blue-950 to-cyan-950 px-4 pb-16 pt-28 text-white sm:pb-20 sm:pt-36">
          <div aria-hidden="true" className="absolute -right-20 -top-24 -z-10 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-40 left-1/3 -z-10 h-80 w-80 rounded-full bg-blue-400/15 blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_300px]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-white/5 px-4 py-2 text-sm font-semibold text-cyan-200"><BadgeCheck className="h-4 w-4" />Sertifikasi nasional</span>
              <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">Sertifikasi BNSP</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-300">Validasi kompetensi dan perkuat langkah kariermu.</p>
              <Link href="https://haltev.id/sertifikasi-bnsp/" target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-white transition hover:bg-cyan-400">Lihat skema <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/[0.08] p-7 text-center shadow-2xl shadow-cyan-950/20 backdrop-blur-sm">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-200"><ShieldCheck className="h-8 w-8" /></span>
              <p className="mt-4 text-4xl font-extrabold">3 tahun</p>
              <p className="mt-1 text-sm text-slate-300">Masa berlaku sertifikat</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-3">
            {benefits.map(({ icon: Icon, title, text }) => <article key={title} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-gradient-to-br from-cyan-50 to-white p-5 dark:border-slate-800 dark:from-cyan-950/30 dark:to-slate-900"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300"><Icon className="h-6 w-6" /></span><div><h2 className="font-bold">{title}</h2><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{text}</p></div></article>)}
          </div>
          <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-400">Pilihan bidang</p><h2 className="mt-2 text-2xl font-bold">Temukan skema yang sesuai</h2></div>
              <Link href="https://haltev.id/sertifikasi-bnsp/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 hover:text-blue-700 dark:text-cyan-300 dark:hover:text-white">Detail sertifikasi <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">{areas.map((area) => <span key={area} className="rounded-full border border-cyan-200 bg-white px-4 py-2 text-sm font-medium text-cyan-900 dark:border-cyan-900 dark:bg-slate-950 dark:text-cyan-100">{area}</span>)}</div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
