import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  Clock,
  Users,
  BarChart2,
  Calendar,
  Download,
  MessageCircle,
  ChevronRight,
  CheckCircle2,
  CreditCard,
} from "lucide-react";
import Navbar from "@/components/public/navbar/Navbar";
import Footer from "@/components/public/footer/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getProgramBySlug, programs } from "@/data/programs";
import { getInstructorsByIds } from "@/data/instructors";
import CurriculumAccordion from "@/components/public/program/CurriculumAccordion";
import OutcomesTimeline from "@/components/public/program/OutcomesTimeline";
import InstructorShowcase from "@/components/public/program/InstructorShowcase";
import ProgramTestimonials from "@/components/public/program/ProgramTestimonials";
import { getTestimonialsByProgramId, getFeaturedTestimonials } from "@/data/testimonials";
import { testimoniKelas } from "@/data/testimoniKelas";
import { getFAQsByProgramId, getGlobalFAQs } from "@/data/faqs";
import { getCategoryById } from "@/data/categories";
import { careerPathsById } from "@/data/careerpaths";
import {
  PROGRAM_TYPE_LABEL,
  PROGRAM_LEVEL_LABEL,
  Program,
} from "@/types";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return programs
    .filter((p) => p.is_published)
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) return {};
  return {
    title: `${program.title} — HALTEV`,
    description: program.short_description,
  };
}

// Light + dark variants
const typeBadgeClass: Record<Program["type"], string> = {
  bootcamp:
    "bg-blue-50 dark:bg-blue-500/20 text-blue-600 dark:text-blue-300 border-blue-200 dark:border-blue-500/30",
  reguler:
    "bg-cyan-50 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 border-cyan-200 dark:border-cyan-500/30",
  intensive:
    "bg-purple-50 dark:bg-purple-500/20 text-purple-600 dark:text-purple-300 border-purple-200 dark:border-purple-500/30",
  certification:
    "bg-amber-50 dark:bg-amber-500/20 text-amber-600 dark:text-amber-300 border-amber-200 dark:border-amber-500/30",
};

export default async function ProgramDetailPage({ params }: Props) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) notFound();

  const category = getCategoryById(program.category_id);
  const instructors = getInstructorsByIds(program.instructor_ids);
  // Testimoni kelas ini lebih dulu; bila kurang dari 6, ditambah testimoni alumni lain
  const classTestimonials = [
    ...getTestimonialsByProgramId(program.id),
    ...(testimoniKelas[program.slug] ?? []).map((t, i) => ({
      id: `${program.slug}-${i}`,
      author_name: t.name,
      title: program.title,
      company: t.from ?? "",
      quote: t.quote,
      rating: 0,
      is_featured: false,
      is_published: true,
    })),
  ];
  const testimonials = [
    ...classTestimonials,
    ...getFeaturedTestimonials()
      .filter((t) => !classTestimonials.some((c) => c.author_name === t.author_name))
      .slice(0, Math.max(0, 6 - classTestimonials.length)),
  ];
  const faqs =
    getFAQsByProgramId(program.id).length > 0
      ? getFAQsByProgramId(program.id)
      : getGlobalFAQs();
  const careerPathCards = (program.career_path_ids ?? [])
    .map((id) => careerPathsById[id])
    .filter((path) => Boolean(path));
  const scheduleParts = (program.schedule_summary ?? "").split("\n\n").filter(Boolean);
  const scheduleIntro = scheduleParts[0] ?? "Pilihan jadwal untuk kelas ini dapat dikonfirmasi kepada HALTEV.";
  const scheduleEntries = scheduleParts.slice(1).map((entry) => {
    const [heading, ...details] = entry.split("\n");
    return { heading, details };
  });
  const courseSchedules = scheduleEntries.filter(({ heading }) => !heading.toLowerCase().includes("after office"));
  const afterOfficeSchedules = scheduleEntries.filter(({ heading }) => heading.toLowerCase().includes("after office"));
  const whatsapp = `https://wa.me/6287800092728?text=${encodeURIComponent(`Halo HALTEV, saya ingin konsultasi tentang kelas ${program.title}.`)}`;
  const paymentMethods = program.payment_methods ?? [];
  const paymentPlans = [
    {
      id: "haltev",
      title: "Cicilan langsung HALTEV",
      terms: paymentMethods.flatMap((method) => method.toLowerCase().includes("haltev") ? (method.match(/\d+/g) ?? []).map((term) => `Cicilan ${term} Bulan`) : []),
      href: whatsapp,
    },
    {
      id: "danacita",
      title: "Pembiayaan Danacita",
      terms: paymentMethods.flatMap((method) => method.toLowerCase().includes("danacita") ? (method.match(/\d+/g) ?? []).map((term) => `Cicilan ${term} Bulan`) : []),
      href: "https://danacita.co.id/",
    },
  ];
  const hasNamedPaymentPlan = paymentPlans.some((plan) => plan.terms.length > 0);
  const otherPaymentMethods = paymentMethods.filter((method) => !/haltev|danacita/i.test(method));

  const durationLabel = program.duration_label ?? program.price_options?.[0]?.sessions ?? (
    program.type === "bootcamp"
      ? `${program.duration_weeks / 4} Bulan`
      : program.type === "intensive"
      ? "24 Sesi"
      : "16 Sesi");

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white dark:bg-slate-950">
        {/* ─── Hero ─────────────────────────────────────────────────────── */}
        <section className="relative pt-20 pb-0 bg-gray-50 dark:bg-slate-950 border-b border-gray-200 dark:border-slate-800/60 overflow-hidden">
          {/* Background blobs */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-blue-200/40 dark:bg-blue-600/10 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-cyan-200/40 dark:bg-cyan-500/10 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
              style={{
                backgroundImage: `linear-gradient(rgba(34,211,238,1) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,1) 1px, transparent 1px)`,
                backgroundSize: "60px 60px",
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-500 mb-8">
              <Link
                href="/"
                className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                Home
              </Link>
              <ChevronRight className="w-3 h-3" />
              <Link
                href="/programs"
                className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                Program
              </Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-gray-400 dark:text-gray-500 truncate max-w-[200px]">
                {program.title}
              </span>
            </nav>

            <div className="grid lg:grid-cols-[1fr_420px] gap-12 items-start">
              {/* Left */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-5">
                  <span
                    className={`px-3 py-1 rounded-full border text-xs font-semibold ${typeBadgeClass[program.type]}`}
                  >
                    {PROGRAM_TYPE_LABEL[program.type]}
                  </span>
                  </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                  {program.title}
                </h1>

                <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6 max-w-xl line-clamp-2">
                  {program.short_description}
                </p>

                {/* Stats */}
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 dark:text-gray-400 mb-8">
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-cyan-600 dark:text-cyan-500" />
                    <span>{durationLabel}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <BarChart2 className="w-4 h-4 text-cyan-600 dark:text-cyan-500" />
                    <span>{PROGRAM_LEVEL_LABEL[program.level]}</span>
                  </span>
                </div>

              </div>

              {/* Video preview — desktop sidebar */}
              <div className="mt-10">
                <ProgramVideo programTitle={program.title} />
              </div>
            </div>
          </div>
        </section>

        {/* ─── Main Content ─────────────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

          {/* Halaman 2 — Tentang program & yang akan dipelajari */}
          <section className="space-y-12">
          {/* Tentang Program — judul di kiri, penjelasan di kanan */}
          <section className="grid lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-16 items-start">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
                Overview
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
                Tentang{" "}
                <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  Program
                </span>
              </h2>
            </div>
            <div className="lg:border-l lg:border-gray-200 lg:dark:border-slate-800 lg:pl-12">
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base">
                {program.description}
              </p>
              {program.prerequisites && (
                <div className="mt-4 p-4 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20">
                  <p className="text-amber-700 dark:text-amber-400 text-sm">
                    <span className="font-semibold">Prasyarat: </span>
                    {program.prerequisites}
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Yang Akan Kamu Pelajari — peta perjalanan bernomor */}
          {program.outcomes.length > 0 && <OutcomesTimeline outcomes={program.outcomes} />}
          </section>

          {/* Curriculum — wider centered */}
          {program.phases && program.phases.length > 0 && (
            <section className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Kurikulum & Fase Belajar
                </h2>
                <span className="text-sm text-gray-400 dark:text-gray-500">
                  {program.phases.length} fase
                </span>
              </div>
              <CurriculumAccordion phases={program.phases} />
              {program.syllabus_url && (
                <div className="flex justify-center mt-6">
                  <a
                    href={program.syllabus_url}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 font-medium text-sm hover:bg-blue-100 dark:hover:bg-blue-500/15 hover:border-blue-300 dark:hover:border-blue-500/30 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download Silabus
                  </a>
                </div>
              )}
            </section>
          )}
          {(!program.phases || program.phases.length === 0) && (
            <section className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Kurikulum & Fase Belajar</h2>
              <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">Rincian kurikulum untuk kelas ini belum dipublikasikan. Hubungi HALTEV untuk mendapatkan silabus terbaru.</p>
              <Link href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-500">Tanya silabus kelas</Link>
            </section>
          )}

          {/* Features — 2-col centered */}
          <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#071433] via-[#0a1d3f] to-[#082c4b] px-6 py-12 text-white sm:px-10 sm:py-14 lg:px-14">
            <div className="pointer-events-none absolute -right-28 -top-32 h-96 w-96 rounded-full border-[56px] border-cyan-300/[0.06]" />
            <div className="relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div className="max-w-md self-center">
                <span className="inline-flex rounded-full border border-cyan-200/20 bg-cyan-300/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">Pengalaman belajar HALTEV</span>
                <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">Keunggulan Program</h2>
                <p className="mt-4 leading-relaxed text-slate-300">Belajar dengan materi relevan, praktik nyata, dan pendampingan yang membantu menyiapkan langkah karier.</p>
              </div>
              <div className="relative divide-y divide-white/15">
                {[
                  { title: "Kurikulum relevan dengan industri", text: "Materi terstruktur yang mengikuti perkembangan skill digital dan penggunaan AI." },
                  { title: "Belajar lewat proyek praktik", text: "Terapkan konsep pada latihan dan proyek untuk membangun portofolio." },
                  { title: "Didampingi mentor praktisi", text: "Dapatkan arahan dan umpan balik selama proses belajar bersama instruktur." },
                  { title: "Persiapan karier", text: "Bangun kesiapan kerja melalui dukungan CV, coaching, dan simulasi interview." },
                ].map((item, index) => (
                  <article key={item.title} className="grid gap-3 py-5 sm:grid-cols-[3rem_1fr] sm:gap-5 first:pt-0 last:pb-0">
                    <span className="text-sm font-bold tracking-widest text-cyan-300">0{index + 1}</span>
                    <div><h3 className="text-lg font-bold text-white">{item.title}</h3><p className="mt-1.5 text-sm leading-relaxed text-slate-300">{item.text}</p></div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Profesi dan jadwal berdampingan */}
          <section className="mx-auto grid w-full max-w-7xl items-start gap-8 xl:grid-cols-2">
          <section className="min-w-0 w-full">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">Profesi yang Dapat Ditekuni</h2>
            {careerPathCards.length > 0 ? (
              <div className={`mt-6 grid gap-5 ${careerPathCards.length === 1 ? "max-w-2xl" : "md:grid-cols-2"} mx-auto`}>
                {careerPathCards.map((path) => (
                  <article key={path.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <div className="border-b border-slate-100 bg-gradient-to-r from-cyan-50 to-blue-50 px-6 py-5 dark:border-slate-800 dark:from-cyan-950/40 dark:to-blue-950/40">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-700 dark:text-cyan-300">Peluang karier</p>
                      <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">{path.title}</h3>
                    </div>
                    <ul className="grid gap-3 p-6 sm:grid-cols-2">
                      {path.roles.map((role) => (
                        <li key={role} className="flex items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-200">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300"><Check className="h-3.5 w-3.5" /></span>
                          {role}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-2xl border border-dashed border-cyan-300 dark:border-cyan-800 bg-cyan-50/60 dark:bg-cyan-950/20 p-6 text-center">
                <p className="text-sm text-gray-600 dark:text-gray-300">Daftar profesi untuk program ini belum tersedia. Hubungi HALTEV untuk rekomendasi jalur karier yang relevan.</p>
              </div>
            )}
          </section>

          {/* Jadwal tampil sebelum instruktur, mengikuti format batch HALTEV */}
          <section className="min-w-0 w-full">
            <div className="mx-auto mb-8 max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-400">Pilih waktu belajar</span>
              <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">Jadwal Kelas</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{scheduleIntro}</p>
            </div>
            {courseSchedules.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2">
                {courseSchedules.map(({ heading, details }, index) => {
                  const blue = index % 2 === 0;
                  return (
                    <article key={heading} className={`relative overflow-hidden rounded-[26px] border p-6 sm:p-7 ${blue ? "border-blue-400/60 bg-gradient-to-br from-sky-400 via-blue-500 to-blue-700 text-white shadow-lg shadow-blue-500/20" : "border-slate-200 bg-white text-slate-900 shadow-md"}`}>
                      <span aria-hidden="true" className={`absolute -right-12 -top-14 h-40 w-40 rounded-full ${blue ? "bg-white/10" : "bg-blue-50"}`} />
                      <div className="relative flex items-center gap-3">
                        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${blue ? "bg-white/20 text-white" : "bg-blue-50 text-blue-600"}`}><Calendar className="h-5 w-5" /></span>
                        <h3 className={`text-lg font-bold ${blue ? "text-white" : "text-slate-900"}`}>{heading}</h3>
                      </div>
                      <div className={`relative mt-5 space-y-2 border-l-2 pl-4 text-sm leading-relaxed ${blue ? "border-white/50 text-white/90" : "border-blue-300 text-slate-600"}`}>
                        {details.map((detail) => <p key={detail}>{detail}</p>)}
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <article className="mx-auto max-w-2xl rounded-[26px] border border-blue-200 bg-blue-50 p-6 text-center text-slate-700 dark:border-blue-900 dark:bg-blue-950/30 dark:text-slate-200">Jadwal batch untuk kelas ini belum tercantum pada kalender. Silakan konfirmasi pilihan hari dan jam kepada HALTEV.</article>
            )}
            {afterOfficeSchedules.length > 0 && (
              <div className="mt-12">
                <h3 className="mb-5 text-center text-2xl font-bold text-slate-900 dark:text-white">Jadwal Kelas After Office</h3>
                <div className="mx-auto grid max-w-2xl gap-5">
                  {afterOfficeSchedules.map(({ heading, details }) => (
                    <article key={heading} className="rounded-[26px] border border-blue-400/60 bg-gradient-to-br from-sky-400 via-blue-500 to-blue-700 p-6 text-white shadow-lg shadow-blue-500/20 sm:p-7">
                      <h4 className="text-lg font-bold">{heading}</h4>
                      <div className="mt-4 space-y-2 border-l-2 border-white/50 pl-4 text-sm leading-relaxed text-white/90">{details.map((detail) => <p key={detail}>{detail}</p>)}</div>
                    </article>
                  ))}
                </div>
              </div>
            )}
            <div className="mt-6 text-center">
              <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">Konfirmasi ketersediaan batch dan kecocokan hari/tanggal kepada HALTEV sebelum mendaftar.</p>
            </div>
          </section>
          </section>

          {/* Instruktur */}
          {instructors.length > 0 && <InstructorShowcase instructors={instructors} programTitle={program.title} />}
          {instructors.length === 0 && (
            <section className="mx-auto w-full max-w-6xl rounded-3xl border border-slate-200 bg-slate-50 px-6 py-10 text-center dark:border-slate-800 dark:bg-slate-900 sm:px-10">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300"><Users className="h-7 w-7" /></span>
              <h2 className="mt-5 text-2xl font-bold text-slate-900 dark:text-white">Instruktur Program</h2>
              <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-300">Kelas didampingi instruktur HALTEV. Informasi mentor untuk program ini dapat dikonfirmasi melalui tim konsultasi.</p>
              <Link href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-500">Tanya tim HALTEV</Link>
            </section>
          )}

          {/* Halaman 8 — Biaya & metode pembayaran */}
          <section className="space-y-12">
          {/* Biaya Kelas — harga mengikuti pilihan kursus resmi HALTEV */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">
              Biaya Kelas
            </h2>
            {program.price_options && program.price_options.length > 0 ? (
              <div className={`grid ${program.price_options.length === 1 ? "md:grid-cols-1 max-w-xl" : "md:grid-cols-2 max-w-4xl"} gap-6 mx-auto`}>
                {program.price_options.map((option, index) => (
                  <div key={option.label} className={`flex flex-col rounded-2xl bg-white dark:bg-slate-900 ${index === 0 ? "border-2 border-cyan-400 dark:border-cyan-500/60 shadow-lg shadow-cyan-500/10" : "border border-gray-200 dark:border-slate-800 shadow-sm"} overflow-hidden`}>
                    <div className="px-7 pt-7 pb-5 border-b border-gray-100 dark:border-slate-800">
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="text-cyan-600 dark:text-cyan-400 font-bold text-base">{option.label}</span>
                        {option.schedule_label && <span className="px-2 py-0.5 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400 text-xs font-medium">{option.schedule_label}</span>}
                      </div>
                      {option.original_price !== undefined && option.original_price > option.discounted_price && <p className="text-gray-400 dark:text-gray-500 line-through text-base mb-1">{formatPrice(option.original_price)}</p>}
                      <p className="text-3xl font-bold text-gray-900 dark:text-white">{formatPrice(option.discounted_price)}</p>
                      {option.sessions && <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">{option.sessions}</p>}
                    </div>
                    <div className="flex-1 px-7 py-5">
                      <ul className="space-y-3">
                        {program.features.slice(0, 6).map((feat, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400"><Check className="w-4 h-4 text-cyan-500 flex-shrink-0 mt-0.5" />{feat}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="px-7 pb-7">
                      <Link href={whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-md shadow-blue-500/20">Pilih Kelas</Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="max-w-xl mx-auto rounded-2xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-900 p-7 text-center">
                <p className="text-gray-600 dark:text-gray-300 mb-5">Informasi harga kelas ini belum tersedia. Hubungi HALTEV untuk harga dan silabus terbaru.</p>
                <Link href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm">Hubungi HALTEV</Link>
              </div>
            )}

            <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-6">
              * Harga dapat berbeda tergantung batch dan promo yang berlaku. Hubungi kami untuk info terkini.
            </p>
          </section>

          {/* Metode pembayaran mengikuti informasi yang ditampilkan untuk kelas ini */}
          <section className="max-w-5xl mx-auto w-full">
            <div className="mb-9 text-center">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-400">Pilihan cicilan</span>
              <h2 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">Metode Pembayaran</h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-500 dark:text-gray-400">Pilih cara pembayaran yang tersedia untuk kelas ini. Persetujuan pembiayaan mengikuti ketentuan masing-masing penyedia.</p>
            </div>
            {hasNamedPaymentPlan ? (
              <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
                {paymentPlans.filter((plan) => plan.terms.length > 0).map((plan) => (
                  <article key={plan.id} className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
                    <div className="flex h-16 items-center justify-center border-b border-slate-100 pb-5 dark:border-slate-800">
                      {plan.id === "haltev" ? (
                        <Image src="/img/Logo-Haltev-New.png" alt="HALTEV" width={220} height={72} className="h-12 w-auto object-contain" />
                      ) : (
                        <div className="flex items-center gap-3 text-3xl font-extrabold tracking-tight text-blue-700 dark:text-blue-400"><span aria-hidden="true" className="inline-flex flex-col gap-1"><i className="h-2 w-7 -skew-x-12 rounded-sm bg-blue-700 dark:bg-blue-400" /><i className="h-2 w-5 -skew-x-12 rounded-sm bg-blue-500 dark:bg-blue-300" /></span>Danacita</div>
                      )}
                    </div>
                    <h3 className="mt-5 text-center text-lg font-bold text-slate-900 dark:text-white">{plan.title}</h3>
                    <ul className="mt-5 flex-1 space-y-3">
                      {plan.terms.map((term) => <li key={term} className="flex items-center gap-3 text-slate-600 dark:text-slate-300"><CheckCircle2 className="h-5 w-5 shrink-0 fill-cyan-100 text-cyan-600 dark:fill-cyan-950 dark:text-cyan-300" />{term}</li>)}
                    </ul>
                    <a href={plan.href} target={plan.href.startsWith("http") ? "_blank" : undefined} rel={plan.href.startsWith("http") ? "noreferrer" : undefined} className="mt-7 inline-flex items-center justify-center rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-600">Ajukan Pembiayaan</a>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mx-auto max-w-2xl rounded-3xl border border-blue-200 bg-blue-50 p-7 text-center dark:border-blue-900 dark:bg-blue-950/30">
                <CreditCard className="mx-auto h-9 w-9 text-blue-600 dark:text-blue-300" />
                <p className="mt-3 font-semibold text-slate-900 dark:text-white">Metode cicilan dikonfirmasi sesuai kelas</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{otherPaymentMethods.join(" ") || "Hubungi tim HALTEV untuk pilihan cicilan yang berlaku."}</p>
                <Link href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-600">Tanya HALTEV</Link>
              </div>
            )}
          </section>
          </section>

          {/* Kata alumni */}
          {testimonials.length > 0 && (
            <ProgramTestimonials items={testimonials} />
          )}

          {/* Pertanyaan umum berada di section terpisah dari testimoni */}
          {faqs.length > 0 && (
            <section className="min-w-0 rounded-[2rem] bg-slate-50 p-6 dark:bg-slate-900/60 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-[0.72fr_1.5fr]">
                <div className="lg:sticky lg:top-24 lg:self-start">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-400">Butuh jawaban?</span>
                  <h2 className="mt-3 text-3xl font-bold leading-tight text-gray-900 dark:text-white">Pertanyaan Umum</h2>
                  <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">Informasi seputar program, jadwal, pembayaran, dan pengalaman belajar.</p>
                </div>
                <Accordion className="min-w-0 space-y-3">
                  {faqs.map((faq, i) => (
                    <AccordionItem key={faq.id} value={i} className="rounded-xl border border-gray-200 bg-white px-5 dark:border-slate-700/60 dark:bg-slate-900">
                      <AccordionTrigger className="py-4 text-left text-sm font-medium text-gray-800 hover:text-cyan-600 dark:text-gray-200 dark:hover:text-cyan-400">{faq.question}</AccordionTrigger>
                      <AccordionContent className="pb-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </section>
          )}
          {/* Foto peserta (kiri) + Masih bingung pilih kelas (kanan), satu card */}
          <section className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 rounded-3xl overflow-hidden border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl shadow-slate-900/5 dark:shadow-black/30">
              <div className="relative flex items-center justify-center overflow-hidden p-4 sm:p-6 bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-100 dark:from-[#0a1d4d] dark:via-[#071433] dark:to-[#0b2a5e] md:border-r border-b md:border-b-0 border-gray-200 dark:border-slate-800">
                <div className="absolute -bottom-16 left-1/2 h-48 w-3/4 -translate-x-1/2 rounded-full bg-blue-500/25 blur-3xl" />
                <Image
                  src="/img/haltev-students.webp"
                  alt="Peserta HALTEV belajar bersama"
                  width={1100}
                  height={619}
                  sizes="(max-width: 768px) 100vw, 512px"
                  className="relative w-full h-auto"
                />
              </div>

              <div className="p-8 sm:p-10 flex flex-col justify-center">
                <MessageCircle className="w-10 h-10 text-cyan-500 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  Masih bingung mau pilih kelas apa?
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
                  Tim konsultan kami siap bantu kamu menemukan program yang paling sesuai dengan tujuan karir dan latar belakangmu — gratis!
                </p>
                <Link
                  href={whatsapp} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center self-start gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/20"
                >
                  <MessageCircle className="w-4 h-4" />
                  Konsultasi Gratis Sekarang
                </Link>
              </div>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
}

// ─── Program videos ─────────────────────────────────────────────────────────

function ProgramVideo({ programTitle }: { programTitle: string }) {
  const video = programTitle.toLowerCase().includes("website")
    ? { id: "04ibcjWawco", title: "AI-Enhanced Fullstack Website Bootcamp" }
    : { id: "cjUYiI4FO3c", title: "AI Digital Marketing Specialist Bootcamp" };

  return (
    <div>
      <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">Video program — {programTitle}</p>
      <div className="mt-3 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md dark:border-slate-800 dark:bg-slate-900">
        <div className="relative aspect-video bg-slate-950">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`}
            title={video.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>
        <p className="px-4 py-3 text-xs font-medium leading-relaxed text-gray-700 dark:text-gray-300">{video.title}</p>
      </div>
    </div>
  );
}

