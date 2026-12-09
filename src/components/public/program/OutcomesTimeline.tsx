// Peta belajar: judul menempel di kiri, kemampuan disusun sebagai garis perjalanan bernomor di kanan.
export default function OutcomesTimeline({ outcomes }: { outcomes: string[] }) {
  return (
    <section className="grid lg:grid-cols-[320px_1fr] gap-10 lg:gap-16">
      <div className="lg:sticky lg:top-28 self-start">
        <span className="inline-block px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
          Perjalanan Belajar
        </span>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Yang Akan Kamu Pelajari</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6">
          Setiap langkah membawamu lebih dekat ke skill yang siap dipakai di dunia kerja.
        </p>
        <div className="inline-flex items-baseline gap-2 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white px-5 py-3 shadow-lg shadow-blue-500/20">
          <span className="text-3xl font-bold leading-none">{outcomes.length}</span>
          <span className="text-sm opacity-90">kemampuan yang dikuasai</span>
        </div>
      </div>

      <ol className="relative space-y-4">
        <span
          aria-hidden="true"
          className="absolute left-[19px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-400 to-transparent"
        />
        {outcomes.map((outcome, i) => (
          <li key={i} className="relative flex items-start gap-5 group">
            <span className="relative z-10 flex-shrink-0 w-10 h-10 rounded-full bg-white dark:bg-slate-900 border-2 border-cyan-400 text-cyan-600 dark:text-cyan-400 text-sm font-bold flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-white transition-colors">
              {i + 1}
            </span>
            <div className="flex-1 p-4 rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 group-hover:border-cyan-300 dark:group-hover:border-cyan-500/40 group-hover:shadow-md transition-all">
              <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{outcome}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
