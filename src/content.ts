export type Project = {
  title: string;
  summary: string;
  details: string;
  status: "live" | "in-progress";
  stack: string[];
  highlights: string[];
  links: {
    label: string;
    href: string;
  }[];
};

export type Note = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  readTime: string;
  content: string[];
};

export const profile = {
  name: "Sabarish Padmakumar",
  email: "sabarishpadmakumar19@gmail.com",
  domain: "https://www.sabarishpadmakumar.com",
  github: "https://github.com/d3moncore",
  linkedin: "https://www.linkedin.com/in/sabarish-padmakumar/"
};

export const projects: Project[] = [
  {
    title: "insure.ai",
    summary:
      "A comprehensive training platform for insurance agents to practice pitching to clients.",
    details:
      "Built as an end-to-end training workflow that combines structured practice flows with modern full-stack architecture.",
    status: "live",
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Python"],
    highlights: ["Training-focused UX", "Full-stack delivery", "Production deployment"],
    links: [
      { label: "Live", href: "https://refreshmint.vercel.app" },
      { label: "Code", href: "https://github.com/d3moncore/rm" }
    ]
  },
  {
    title: "Blend",
    summary:
      "A people-matching app that prioritizes personality over superficial attributes for meaningful connections.",
    details:
      "Designed as a matching system with strong emphasis on compatibility quality and intent-driven interactions.",
    status: "in-progress",
    stack: ["React Native", "Golang", "MongoDB", "Pinecone", "Python"],
    highlights: ["Personality-first matching", "Mobile-first product", "Search and recommendation stack"],
    links: [{ label: "Code", href: "https://github.com/blendify-app/mothership" }]
  },
  {
    title: "NBA Game Outcome Prediction",
    summary:
      "A prediction project that accurately predicted the winner of the 2023 NBA Season.",
    details:
      "Built as an ML workflow focused on clear data preparation, model iteration, and interpretable result tracking.",
    status: "live",
    stack: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Matplotlib"],
    highlights: ["Data-driven modeling", "Season-level forecasting", "Reproducible analysis flow"],
    links: [{ label: "Code", href: "https://github.com/d3moncore/nba-prediction-2023" }]
  },
  {
    title: "Reddit Clone using Shapes API",
    summary:
      "A salty Reddit bot powered by the Shapes API. Talks trash, never backs down, and probably needs therapy.",
    details:
      "A playful API-driven experiment focused on conversational behavior, response generation, and personality tuning.",
    status: "live",
    stack: ["React", "Vite", "TypeScript", "Express"],
    highlights: ["Character-driven responses", "API orchestration", "Fast iteration loop"],
    links: [{ label: "Code", href: "https://github.com/d3moncore/shapes-redditor" }]
  }
];

export const notes: Note[] = [
  {
    slug: "building-in-public-without-overthinking",
    title: "Building in public without overthinking",
    date: "March 2026",
    readTime: "4 min read",
    excerpt:
      "Short entry on shipping small iterations, not waiting for the perfect idea, and staying honest in the process.",
    content: [
      "Most side projects die quietly because we load too much pressure into version one. I have been forcing myself to ship smaller, even when the output is rough.",
      "The practical shift is simple: reduce the scope until it can be finished this week, then publish what exists. Not a promise. Not a roadmap. Just a working increment.",
      "Building in public works best when it is factual. Show what changed, what broke, and what you are trying next. People trust process more than polish.",
      "For me, this approach keeps momentum alive. I do not need every project to become a company. I need every project to teach me something concrete."
    ]
  },
  {
    slug: "tiny-patterns-clean-react-state",
    title: "Tiny patterns that clean up React state",
    date: "February 2026",
    readTime: "5 min read",
    excerpt:
      "A notebook-style post: practical patterns I keep reaching for while building product UIs.",
    content: [
      "Complex state usually starts as a clean object and then slowly turns noisy as edge cases grow. The biggest improvement for me has been naming state transitions clearly.",
      "I keep update helpers small and intentional. If an update path starts to feel magical, I split it into an explicit function and make the call sites boring again.",
      "Another useful habit: keep view-only transforms out of state whenever possible. Derived data should stay derived so the source remains trustworthy.",
      "None of this is fancy. It just keeps components readable three weeks later when context is gone."
    ]
  }
];

export const getNoteBySlug = (slug: string) => notes.find((note) => note.slug === slug);
