import Link from 'next/link';
export default function ArticleCard({ slug, category, title, excerpt, readTime }: { slug: string; category: string; title: string; excerpt: string; readTime: string }) {
  return <Link href={`/articles/${slug}`} className="block rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-lg">
    <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">{category}</p><h3 className="mt-3 text-xl font-semibold tracking-tight">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{excerpt}</p><p className="mt-5 text-xs text-slate-500">{readTime}</p>
  </Link>;
}
