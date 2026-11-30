import { Suspense } from 'react';
import Link from 'next/link';
import CatalogExplorer from '@/components/CatalogExplorer';
import { RESOURCES } from '@/data/resources';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <p className="text-xs font-bold tracking-widest text-sky-800 uppercase">
          Link-First Research Index
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Uyghur Docs Index
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          An organized English-language index of foundational books, UN and human rights reports, leaked official files, investigative journalism, and documentaries. Each entry provides structured metadata, citations, and direct links to the original source rather than hosting full copyrighted texts.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/start-here"
            className="rounded-lg bg-sky-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-900"
          >
            Reading &amp; Research Paths
          </Link>
          <Link
            href="/databases"
            className="rounded-lg border border-slate-300 bg-stone-50 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-stone-100"
          >
            External Databases
          </Link>
          <Link
            href="/history"
            className="rounded-lg border border-slate-300 bg-stone-50 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-stone-100"
          >
            Who Are the Uyghurs?
          </Link>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
            Loading catalog...
          </div>
        }
      >
        <CatalogExplorer resources={RESOURCES} />
      </Suspense>
    </main>
  );
}