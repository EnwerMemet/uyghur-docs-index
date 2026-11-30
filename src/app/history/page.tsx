import Link from 'next/link';

export default function HistoryPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <p className="text-xs font-bold tracking-widest text-sky-800 uppercase">
          Historical &amp; Cultural Context
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-slate-900">
          Who Are the Uyghurs?
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
          The Uyghurs are a Turkic-speaking, predominantly Muslim ethnic group with deep historical roots across the Tarim Basin and surrounding oases in Central and Inner Asia—regionally known to Uyghurs as East Turkestan and administratively designated by the People&apos;s Republic of China as the Xinjiang Uyghur Autonomous Region.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
          Positioned along historic Silk Road trade and intellectual corridors, Uyghur society developed distinct literary, musical, architectural, and legal traditions shaped by Turkic heritage, Islam, Buddhist and Manichaean pasts, and neighboring Central Asian civilizations.
        </p>
      </section>

      <section className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-serif text-lg font-bold text-slate-900">
            Language &amp; Literary Heritage
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Uyghur belongs to the Karluk branch of the Turkic language family and is closely related to Uzbek. Classical Chagatai and Turkic scholarship—from Mahmud al-Kashgari and Yusuf Balasaguni to Alisher Navoi—anchors a rich tradition of poetry, historiography, and oral narrative.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-serif text-lg font-bold text-slate-900">
            Modern State Integration &amp; Repression
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Following the incorporation of the region into the PRC in 1949, policies shifted across decades between nominal autonomy, migration, economic campaigns, and—since the mid-2010s—large-scale securitization, mass internment, surveillance, and coerced labor.
          </p>
        </div>
      </section>

      <div className="flex flex-wrap gap-4 pt-2 text-sm font-semibold">
        <Link href="/" className="text-sky-800 hover:underline">
          ← Browse Indexed Sources
        </Link>
        <Link href="/databases" className="text-sky-800 hover:underline">
          Explore External Databases →
        </Link>
      </div>
    </main>
  );
}