import Link from 'next/link';
export default function Navbar() {
  return <header className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
    <Link href="/" className="text-xl font-bold tracking-tight">Knowledge<span className="text-blue-600">.</span></Link>
    <nav className="hidden gap-7 text-sm text-slate-600 md:flex"><Link href="/#categories" className="hover:text-slate-950">Categories</Link><Link href="/#topics" className="hover:text-slate-950">Topics</Link><Link href="/#articles" className="hover:text-slate-950">Articles</Link></nav>
    <Link href="/search" className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-50">Search</Link>
  </div></header>;
}
