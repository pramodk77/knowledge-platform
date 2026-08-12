type Props = {
  category: string;
  title: string;
  excerpt: string;
};

export default function ArticleCard({ category, title, excerpt }: Props) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-lg">
      <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
        {category}
      </p>
      <h3 className="mt-3 text-xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{excerpt}</p>
      <button className="mt-5 text-sm font-semibold text-slate-900">
        Read article →
      </button>
    </article>
  );
}
