import Link from "next/link";
import { articles } from "@/data/content";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;

  const query = q.trim().toLowerCase();

  const results = query
    ? articles.filter((article) =>
        [
          article.title,
          article.excerpt,
          article.category,
          article.topic,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query)
      )
    : [];

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-white border-b">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <Link
            href="/"
            className="text-sm text-slate-500"
          >
            ← Home
          </Link>

          <p className="mt-10 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Search
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            {query
              ? `Results for "${q}"`
              : "Search the knowledge base"}
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        {results.length > 0 ? (
          <div className="space-y-4">
            {results.map((article) => (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}`}
                className="block rounded-2xl border bg-white p-6 transition hover:border-blue-300 hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase text-blue-600">
                  {article.category}
                </p>

                <h2 className="mt-2 text-xl font-semibold">
                  {article.title}
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {article.excerpt}
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed bg-white p-10 text-center text-slate-600">
            {query
              ? "No matching articles yet."
              : "Enter a topic to start searching."}
          </div>
        )}
      </section>
    </main>
  );
}