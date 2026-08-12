import Navbar from '@/components/Navbar';
import SearchBox from '@/components/SearchBox';
import CategoryCard from '@/components/CategoryCard';
import ArticleCard from '@/components/ArticleCard';
import Link from 'next/link';
import { categories, topics, articles } from '@/data/content';

export default function Home() {
  return <><Navbar /><main>
    <section className="border-b border-slate-200 bg-white"><div className="mx-auto max-w-5xl px-6 py-24 text-center md:py-32">
      <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Learn. Explore. Understand.</p>
      <h1 className="text-4xl font-bold tracking-tight md:text-6xl">Knowledge, organized for curious minds.</h1>
      <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">Explore subjects through simple explanations, useful visuals, articles and videos — one topic at a time.</p>
      <div className="mt-9"><SearchBox /></div>
    </div></section>
    <section id="categories" className="mx-auto max-w-7xl px-6 py-20"><p className="text-sm font-semibold text-blue-600">EXPLORE</p><h2 className="mt-2 text-3xl font-bold tracking-tight">Start with a subject</h2><div className="mt-10 grid gap-5 md:grid-cols-3">{categories.map(c => <CategoryCard key={c.slug} {...c} count={c.topics.length} />)}</div></section>
    <section id="topics" className="border-y border-slate-200 bg-white"><div className="mx-auto max-w-7xl px-6 py-20"><p className="text-sm font-semibold text-blue-600">DISCOVER</p><h2 className="mt-2 text-3xl font-bold tracking-tight">Popular topics</h2><div className="mt-10 grid gap-4 md:grid-cols-4">{topics.map(t => <Link key={t.slug} href={`/topics/${t.slug}`} className="rounded-2xl border border-slate-200 p-6 transition hover:border-blue-300"><p className="text-sm text-slate-500">{t.category}</p><h3 className="mt-2 font-semibold">{t.name}</h3><p className="mt-3 text-sm text-slate-500">Explore →</p></Link>)}</div></div></section>
    <section id="articles" className="mx-auto max-w-7xl px-6 py-20"><p className="text-sm font-semibold text-blue-600">READ</p><h2 className="mt-2 text-3xl font-bold tracking-tight">Featured articles</h2><div className="mt-10 grid gap-5 md:grid-cols-3">{articles.map(a => <ArticleCard key={a.slug} {...a} />)}</div></section>
  </main><footer className="border-t border-slate-200 bg-white"><div className="mx-auto max-w-7xl px-6 py-10 text-sm text-slate-500">Knowledge Platform — built for learning.</div></footer></>;
}
