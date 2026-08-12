import Navbar from "@/components/Navbar";
import CategoryCard from "@/components/CategoryCard";
import ArticleCard from "@/components/ArticleCard";

const categories = [
  {
    name: "Technology",
    description: "Understand AI, software, cybersecurity, cloud and modern technology.",
    count: 12
  },
  {
    name: "Science",
    description: "Explore physics, biology, chemistry, space and scientific ideas.",
    count: 9
  },
  {
    name: "History",
    description: "Discover people, events, civilizations and ideas that shaped the world.",
    count: 8
  }
];

const articles = [
  {
    category: "Artificial Intelligence",
    title: "What is Machine Learning?",
    excerpt: "A clear introduction to how machines learn patterns from data."
  },
  {
    category: "Science",
    title: "How Do Black Holes Work?",
    excerpt: "A beginner-friendly journey through gravity, spacetime and black holes."
  },
  {
    category: "Technology",
    title: "What Happens When You Open a Website?",
    excerpt: "Follow the journey from your browser to a web server and back."
  }
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-6 py-24 text-center md:py-32">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Learn. Explore. Understand.
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">
              Knowledge, organized for curious minds.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
              Explore subjects through simple explanations, useful visuals,
              articles and videos — one topic at a time.
            </p>

            <div className="mx-auto mt-9 flex max-w-xl items-center rounded-2xl border border-slate-200 bg-slate-50 p-2 shadow-sm">
              <input
                aria-label="Search knowledge"
                placeholder="What do you want to learn?"
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none"
              />
              <button className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">
                Search
              </button>
            </div>
          </div>
        </section>

        <section id="categories" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10">
            <p className="text-sm font-semibold text-blue-600">EXPLORE</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              Start with a subject
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              Choose a broad area and drill down into topics and subtopics.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.name} {...category} />
            ))}
          </div>
        </section>

        <section id="topics" className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <div className="grid gap-6 md:grid-cols-4">
              {["Artificial Intelligence", "Space", "Cybersecurity", "Web Development"].map(
                (topic) => (
                  <div
                    key={topic}
                    className="rounded-2xl border border-slate-200 p-6 hover:border-blue-300"
                  >
                    <p className="text-sm text-slate-500">Popular topic</p>
                    <h3 className="mt-2 font-semibold">{topic}</h3>
                    <p className="mt-3 text-sm text-slate-500">Explore →</p>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        <section id="articles" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-blue-600">READ</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                Featured articles
              </h2>
            </div>
            <button className="hidden text-sm font-semibold md:block">
              View all →
            </button>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.title} {...article} />
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10 text-sm text-slate-500">
          Knowledge Platform — built for learning.
        </div>
      </footer>
    </>
  );
}
