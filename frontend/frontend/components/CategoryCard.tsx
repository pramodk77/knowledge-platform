import Link from 'next/link';
export default function CategoryCard({ name, slug, description, count }: { name: string; slug: string; description: string; count: number }) {
  return <Link href={`/categories/${slug}`} className="group block rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-600">{name[0]}</div>
    <h3 className="text-xl font-semibold">{name}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{description}</p><p className="mt-5 text-xs font-medium uppercase tracking-wide text-slate-400">{count} topics</p>
  </Link>;
}
