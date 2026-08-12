import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle } from "@/data/content";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <article className="mx-auto max-w-3xl px-6 py-16">
        <Link
          href={`/topics/${article.topic}`}
          className="text-sm font-medium text-blue-600"
        >
          ← {article.topic.replaceAll("-", " ")}
        </Link>

        <header className="mt-8 border-b pb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
            {article.category}
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            {article.title}
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            {article.excerpt}
          </p>

          <p className="mt-6 text-sm text-slate-500">
            {article.readTime}
          </p>
        </header>

        <div className="py-10">
          {article.sections.map((section) => (
            <section
              key={section.heading}
              className="mb-10"
            >
              <h2 className="text-2xl font-bold">
                {section.heading}
              </h2>

              <p className="mt-4 text-[17px] leading-8 text-slate-700">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}