export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="/" className="text-xl font-bold tracking-tight">
          Knowledge<span className="text-blue-600">.</span>
        </a>

        <nav className="hidden gap-7 text-sm text-slate-600 md:flex">
          <a href="#categories" className="hover:text-slate-950">Categories</a>
          <a href="#topics" className="hover:text-slate-950">Topics</a>
          <a href="#articles" className="hover:text-slate-950">Articles</a>
        </nav>

        <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-50">
          Search
        </button>
      </div>
    </header>
  );
}
