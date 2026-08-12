import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getCategory } from "@/data/content";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ categorySlug: string }>;
}) {
  const { categorySlug } = await params;
  const category = getCategory(categorySlug);

  if (!category) {
    notFound();
  }

  const categoryArticles = articles.filter(
    (article) => article.category === category.slug
  );

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-white border-b">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <Link
            href="/"
            className="text-sm text-slate-500 hover:text-slate-900"
          >
            ← Home
          </Link>

          <p className="mt-10 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Category
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">
            {category.name}
          </h1>

          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            {category.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-2xl font-bold text-slate-950">
          Explore Topics
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {category.topics.map((topic) => {
            const slug = topic.toLowerCase().replaceAll(" ", "-");

            return (
              <Link
                key={topic}
                href={`/topics/${slug}`}
                className="rounded-2xl border bg-white p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
              >
                <h3 className="font-semibold text-slate-950">
                  {topic}
                </h3>

                <p className="mt-4 text-sm font-medium text-blue-600">
                  Explore →
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {categoryArticles.length > 0 && (
        <section className="border-t bg-white">
          <div className="mx-auto max-w-7xl px-6 py-16">
            <h2 className="text-2xl font-bold text-slate-950">
              Latest Articles
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {categoryArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/articles/${article.slug}`}
                  className="rounded-2xl border p-6 transition hover:shadow-lg"
                >
                  <p className="text-xs font-semibold uppercase text-blue-600">
                    {article.topic.replaceAll("-", " ")}
                  </p>

                  <h3 className="mt-3 text-xl font-semibold">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {article.excerpt}
                  </p>

                  <p className="mt-5 text-xs text-slate-500">
                    {article.readTime}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}