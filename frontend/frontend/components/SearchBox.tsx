'use client';
import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SearchBox() {
  const [query, setQuery] = useState('');
  const router = useRouter();
  function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); const q = query.trim(); if (q) router.push(`/search?q=${encodeURIComponent(q)}`); }
  return <form onSubmit={submit} className="mx-auto flex w-full max-w-2xl items-center rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
    <input value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search knowledge" placeholder="What do you want to learn?" className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none" />
    <button className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">Search</button>
  </form>;
}
