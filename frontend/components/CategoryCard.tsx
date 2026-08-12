type Props = {
  name: string;
  description: string;
  count: number;
};

export default function CategoryCard({ name, description, count }: Props) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-600">
        {name.slice(0, 1)}
      </div>
      <h3 className="text-xl font-semibold">{name}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      <p className="mt-5 text-xs font-medium uppercase tracking-wide text-slate-400">
        {count} topics
      </p>
    </article>
  );
}
