import Link from "next/link";
import { ArrowUpRight, BadgeCheck, BookOpenCheck, Globe2, ShieldCheck } from "lucide-react";
import Navbar from "@/components/public/navbar/Navbar";
import Footer from "@/components/public/footer/Footer";

const areas = ["Artificial Intelligence", "Cloud Computing", "Cybersecurity", "Data Analytics", "Python & Java", "Microsoft Office"];
const benefits = [
  { icon: Globe2, title: "Standar global", text: "Sertifikasi dengan jangkauan internasional." },
  { icon: BookOpenCheck, title: "Validasi skill", text: "Tunjukkan kompetensi yang kamu kuasai." },
  { icon: ShieldCheck, title: "Dukung karier", text: "Perkuat profil untuk peluang profesional." },
];

export default function SertifikasiInternasionalPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-blue-950 px-4 pb-16 pt-28 text-white sm:pb-20 sm:pt-36">
          <div aria-hidden="true" className="absolute -right-20 -top-24 -z-10 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-40 left-1/3 -z-10 h-80 w-80 rounded-full bg-indigo-400/15 blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_300px]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/20 bg-white/5 px-4 py-2 text-sm font-semibold text-blue-200"><Globe2 className="h-4 w-4" />Sertifikasi internasional</span>
              <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">Sertifikasi untuk level global</h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-300">Tunjukkan skill digitalmu dengan sertifikasi internasional.</p>
              <Link href="https://haltev.id/sertifikasi-internasional/" target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-500 px-6 py-3 font-semibold text-white transition hover:bg-blue-400">Lihat sertifikasi <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/[0.08] p-7 text-center shadow-2xl shadow-blue-950/20 backdrop-blur-sm">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-200"><BadgeCheck className="h-8 w-8" /></span>
              <p className="mt-4 text-3xl font-extrabold">Certiport</p>
              <p className="mt-1 text-sm text-slate-300">Salah satu pilihan sertifikasi</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-3">
            {benefits.map(({ icon: Icon, title, text }) => <article key={title} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-gradient-to-br from-blue-50 to-white p-5 dark:border-slate-800 dark:from-blue-950/30 dark:to-slate-900"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"><Icon className="h-6 w-6" /></span><div><h2 className="font-bold">{title}</h2><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{text}</p></div></article>)}
          </div>
          <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">Pilihan bidang</p><h2 className="mt-2 text-2xl font-bold">Sertifikasi tersedia</h2></div>
              <Link href="https://haltev.id/sertifikasi-internasional/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-cyan-700 dark:text-blue-300 dark:hover:text-white">Detail sertifikasi <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">{areas.map((area) => <span key={area} className="rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-900 dark:border-blue-900 dark:bg-slate-950 dark:text-blue-100">{area}</span>)}</div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
