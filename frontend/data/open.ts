export type Category = {
  name: string;
  slug: string;
  description: string;
  topics: string[];
};

export type Article = {
  slug: string;
  category: string;
  topic: string;
  title: string;
  excerpt: string;
  readTime: string;
  sections: {
    heading: string;
    body: string;
  }[];
};

export const categories: Category[] = [
  {
    name: "Technology",
    slug: "technology",
    description:
      "Understand the systems and ideas behind modern technology.",
    topics: [
      "Artificial Intelligence",
      "Web Development",
      "Cybersecurity",
      "Cloud Computing",
    ],
  },
  {
    name: "Science",
    slug: "science",
    description:
      "Explore the ideas that help us understand the natural world.",
    topics: ["Physics", "Biology", "Chemistry", "Space"],
  },
  {
    name: "History",
    slug: "history",
    description:
      "Learn about people, events and civilizations that shaped our world.",
    topics: [
      "Ancient Civilizations",
      "World Wars",
      "Indian History",
      "Modern History",
    ],
  },
];

export const topics = [
  {
    name: "Artificial Intelligence",
    slug: "artificial-intelligence",
    category: "technology",
    description:
      "How machines learn, reason, perceive and generate.",
  },
  {
    name: "Web Development",
    slug: "web-development",
    category: "technology",
    description:
      "How websites and web applications are built.",
  },
  {
    name: "Cybersecurity",
    slug: "cybersecurity",
    category: "technology",
    description:
      "How systems and information are protected.",
  },
  {
    name: "Space",
    slug: "space",
    category: "science",
    description:
      "Stars, planets, galaxies, black holes and the universe.",
  },
];

export const articles: Article[] = [
  {
    slug: "what-is-machine-learning",
    category: "technology",
    topic: "artificial-intelligence",
    title: "What Is Machine Learning?",
    excerpt:
      "A beginner-friendly explanation of how computers learn patterns from data.",
    readTime: "7 min read",
    sections: [
      {
        heading: "The basic idea",
        body:
          "Machine learning is a way of building software that learns useful patterns from examples. Instead of writing every rule manually, we give a model data and a learning procedure.",
      },
      {
        heading: "A simple example",
        body:
          "Suppose we want to predict whether an email is spam. We can provide examples of spam and non-spam messages. The model learns patterns associated with each class and uses those patterns when it sees a new message.",
      },
      {
        heading: "Why data matters",
        body:
          "The quality, quantity and relevance of training data strongly affect what a model can learn.",
      },
    ],
  },

  {
    slug: "what-happens-when-you-open-a-website",
    category: "technology",
    topic: "web-development",
    title: "What Happens When You Open a Website?",
    excerpt:
      "Follow a browser request from your device to a server and back again.",
    readTime: "6 min read",
    sections: [
      {
        heading: "You enter a URL",
        body:
          "Your browser interprets the address and determines which server it needs to contact.",
      },
      {
        heading: "The request travels",
        body:
          "DNS helps map a domain name to an IP address, after which the browser establishes a network connection and sends an HTTP request.",
      },
      {
        heading: "The response becomes a page",
        body:
          "The server returns resources such as HTML, CSS and JavaScript. The browser processes them and renders the interface you see.",
      },
    ],
  },

  {
    slug: "how-do-black-holes-work",
    category: "science",
    topic: "space",
    title: "How Do Black Holes Work?",
    excerpt:
      "A beginner-friendly journey through gravity, spacetime and black holes.",
    readTime: "8 min read",
    sections: [
      {
        heading: "What is a black hole?",
        body:
          "A black hole is a region of spacetime where gravity is extremely strong.",
      },
      {
        heading: "The event horizon",
        body:
          "The event horizon is a boundary around a black hole beyond which escaping to the outside universe is not possible.",
      },
      {
        heading: "How we detect them",
        body:
          "Astronomers can study the effects black holes have on nearby matter, stars, radiation and gravitational waves.",
      },
    ],
  },
];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getTopic(slug: string) {
  return topics.find((topic) => topic.slug === slug);
}

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}