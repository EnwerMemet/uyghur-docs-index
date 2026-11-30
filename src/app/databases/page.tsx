import Link from 'next/link';
import { EXTERNAL_DATABASES } from '@/data/databases';

export default function DatabasesPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <p className="text-xs font-bold tracking-widest text-sky-800 uppercase">
          Specialized Repositories
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-slate-900">
          External Databases &amp; Archives
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Dedicated external platforms hosting searchable victim records, satellite mapping layers, translated state directives, and human rights briefings.
        </p>
        <div className="mt-5">
          <Link href="/" className="text-sm font-semibold text-sky-800 hover:underline">
            ← Back to Full Index
          </Link>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {EXTERNAL_DATABASES.map((db) => (
          <article
            key={db.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <div>
              <p className="text-xs font-semibold tracking-wide text-sky-800 uppercase">
                {db.category}
              </p>
              <h2 className="mt-2 font-serif text-xl font-bold text-slate-900">
                {db.name}
              </h2>
              <p className="mt-1 text-xs font-medium text-slate-500">
                {db.organization}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {db.description}
              </p>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <a
                href={db.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-800 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-900"
              >
                <span>Open Database</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}