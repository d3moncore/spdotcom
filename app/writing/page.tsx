import Link from "next/link";
import type { Metadata } from "next";
import { notes } from "../../src/content";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Writing by Sabarish Padmakumar: notes, experiments, and practical lessons from building software.",
  alternates: {
    canonical: "/writing"
  },
  openGraph: {
    title: "Writing | Sabarish Padmakumar",
    description:
      "Notes, experiments, and practical lessons from building software.",
    url: "/writing",
    type: "website"
  },
  twitter: {
    card: "summary",
    title: "Writing | Sabarish Padmakumar",
    description:
      "Notes, experiments, and practical lessons from building software."
  }
};

export default function WritingIndexPage() {
  return (
    <main className="writing-index-page">
      <div className="writing-index-column">
        <header className="writing-index-header">
          <p className="writing-kicker">Writing</p>
          <h1>Notes, experiments, and things I learned while building.</h1>
          <p>
            Personal entries. No publishing schedule. Just useful ideas, practical lessons, and
            honest process notes.
          </p>
        </header>

        <section className="writing-list" aria-label="All writing">
          {notes.map((note) => (
            <article key={note.slug} className="writing-list-item">
              <p className="writing-list-date">{note.date}</p>
              <h2>
                <Link href={`/writing/${note.slug}`}>{note.title}</Link>
              </h2>
              <p>{note.excerpt}</p>
            </article>
          ))}
        </section>

        <Link className="writing-back-home" href="/">
          ← Home
        </Link>
      </div>
    </main>
  );
}
