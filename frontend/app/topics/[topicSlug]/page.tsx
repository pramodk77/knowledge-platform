import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getTopic } from "@/data/content";

export default async function TopicPage({
  params,
}: {
  params: Promise<{ topicSlug: string }>;
}) {
  const { topicSlug } = await params;
  const topic = getTopic(topicSlug);

  if (!topic) {
    notFound();
  }

  const topicArticles = articles.filter(
    (article) => article.topic === topic.slug
  );

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-white border-b">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <Link
            href={`/categories/${topic.category}`}
            className="text-sm text-slate-500 hover:text-slate-900"
          >
            ← Back to category
          </Link>

          <p className="mt-10 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Topic
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            {topic.name}
          </h1>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            {topic.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-2xl font-bold">
          Articles in this topic
        </h2>

        <div className="mt-8 space-y-4">
          {topicArticles.length > 0 ? (
            topicArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}`}
                className="block rounded-2xl border bg-white p-6 transition hover:border-blue-300 hover:shadow-md"
              >
                <h3 className="text-xl font-semibold">
                  {article.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {article.excerpt}
                </p>

                <p className="mt-4 text-xs text-slate-500">
                  {article.readTime}
                </p>
              </Link>
            ))
          ) : (
            <p className="rounded-2xl border border-dashed p-8 text-slate-600">
              More articles are coming soon.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}