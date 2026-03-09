import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNoteBySlug, notes } from "../../../src/content";

type WritingPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: WritingPageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    return {
      title: "Writing",
      description: "Writing by Sabarish Padmakumar."
    };
  }

  return {
    title: note.title,
    description: note.excerpt,
    alternates: {
      canonical: `/writing/${note.slug}`
    },
    openGraph: {
      title: `${note.title} | Sabarish Padmakumar`,
      description: note.excerpt,
      url: `/writing/${note.slug}`,
      type: "article"
    },
    twitter: {
      card: "summary",
      title: `${note.title} | Sabarish Padmakumar`,
      description: note.excerpt
    }
  };
}

export default async function WritingEntryPage({ params }: WritingPageProps) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  return (
    <main className="writing-page">
      <div className="writing-column">
        <header className="writing-hero">
          <h1>{note.title}</h1>
          <p className="writing-date">{note.date}</p>
        </header>

        <article className="writing-article">
          {note.content.map((paragraph, index) => (
            <p key={`${note.slug}-${index}`}>{paragraph}</p>
          ))}
        </article>

        <div className="writing-footer-nav">
          <Link className="writing-back-arrow" href="/writing" aria-label="Back to writing">
            ←
          </Link>
        </div>
      </div>
    </main>
  );
}
