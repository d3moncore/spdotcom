"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { notes, profile, projects } from "../src/content";

type Theme = "light" | "dark";

export function PortfolioShell() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") {
      return "light";
    }

    const preset = document.documentElement.dataset.theme;
    if (preset === "light" || preset === "dark") {
      return preset;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const [sent, setSent] = useState(false);
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const year = useMemo(() => new Date().getFullYear(), []);
  const updatedMonthYear = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        month: "long",
        year: "numeric"
      }).format(new Date()),
    []
  );
  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));
  const toggleProject = (title: string) => {
    setExpandedProject((current) => (current === title ? null : title));
  };

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
  };

  return (
    <div className="page-shell">
      <header className="site-header">
        <Link className="wordmark" href="/">
          {profile.name}
        </Link>
        <div className="header-right">
          <nav className="site-nav" aria-label="Primary">
            <a href="#projects">Projects</a>
            <Link href="/writing">Writing</Link>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">Software Engineer</p>
          <h1>Creative work, shipped honestly.</h1>
          <p className="hero-copy">
            I build software, share what I learn, and keep the work grounded in reliability. This
            space is where my projects and notes live.
          </p>
          <div className="hero-links">
            <a href="#projects">View projects</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </section>

        <section id="projects" className="content-section">
          <div className="section-head">
            <h2>Projects</h2>
            <p>Simple cards, real work, including active builds.</p>
          </div>
          <div className="grid cards">
            {projects.map((project) => {
              const isExpanded = expandedProject === project.title;
              const stackItems = isExpanded ? project.stack : project.stack.slice(0, 3);
              const hiddenStackCount = project.stack.length - stackItems.length;
              const detailId = `project-${project.title
                .toLowerCase()
                .replace(/[^a-z0-9\s-]/g, "")
                .replace(/\s+/g, "-")}`;

              return (
                <article key={project.title} className={`card ${isExpanded ? "open" : ""}`}>
                  <button
                    type="button"
                    className="card-trigger"
                    onClick={() => toggleProject(project.title)}
                    aria-expanded={isExpanded}
                    aria-controls={detailId}
                  >
                    <div className="card-top">
                      <p className={`status ${project.status}`}>
                        {project.status === "live" ? "Live" : "In progress"}
                      </p>
                      <span className="card-chevron" aria-hidden="true">
                        {isExpanded ? "−" : "+"}
                      </span>
                    </div>
                    <h3>{project.title}</h3>
                    <p className="card-summary">{project.summary}</p>
                    <ul className="stack-list">
                      {stackItems.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                      {!isExpanded && hiddenStackCount > 0 ? (
                        <li className="stack-more">+{hiddenStackCount}</li>
                      ) : null}
                    </ul>
                  </button>

                  {isExpanded ? (
                    <div id={detailId} className="card-detail">
                      <p>{project.details}</p>
                      <ul className="detail-list">
                        {project.highlights.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                      <p className="card-meta-links">
                        {project.links.map((link, index) => (
                          <span key={link.label}>
                            <a href={link.href} target="_blank" rel="noopener noreferrer">
                              {link.label === "Live"
                                ? "Demo"
                                : link.label === "Code"
                                  ? "Source"
                                  : link.label}
                            </a>
                            {index < project.links.length - 1 ? " / " : ""}
                          </span>
                        ))}
                      </p>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>

        <section id="notes" className="content-section">
          <div className="section-head">
            <h2>Writing</h2>
            <p>Personal notebook-style entries. No schedule, only useful thoughts.</p>
          </div>
          <div className="grid notes">
            {notes.map((note) => (
              <article key={note.title} className="note-card">
                <Link className="note-link" href={`/writing/${note.slug}`}>
                  <p className="note-date">{note.date}</p>
                  <h3>{note.title}</h3>
                  <p>{note.excerpt}</p>
                  <p className="note-open">Read entry</p>
                </Link>
              </article>
            ))}
          </div>
          <p className="notes-all-link-wrap">
            <Link className="notes-all-link" href="/writing">
              View all writing →
            </Link>
          </p>
        </section>

        <section id="contact" className="content-section contact">
          <div className="contact-v5">
            <p className="contact-kicker">Contact</p>
            <h2>Say hello.</h2>
            <p className="contact-intro">
              If there&apos;s a role, a collaboration, or an idea worth discussing, send me a
              note.
            </p>

            <form className="contact-form-v5" onSubmit={submitContact}>
              <div className="contact-grid-v5">
                <label className="field-v5" htmlFor="contact-name">
                  <span>Name</span>
                  <input id="contact-name" name="name" type="text" required />
                </label>
                <label className="field-v5" htmlFor="contact-email">
                  <span>Email</span>
                  <input id="contact-email" name="email" type="email" required />
                </label>
              </div>

              <label className="field-v5 field-v5-message" htmlFor="contact-message">
                <span>Message</span>
                <textarea id="contact-message" name="message" rows={6} required />
              </label>

              <div className="contact-actions-v5">
                <button className="contact-send" type="submit">
                  <span>Send</span>
                  <span aria-hidden="true">
                    <svg viewBox="0 0 24 24" role="img" focusable="false">
                      <path d="M3 11.5 20.5 4l-6.1 16-2.8-6-6.6-2.5Z" />
                    </svg>
                  </span>
                </button>
                <a href={`mailto:${profile.email}`}>Or email directly</a>
              </div>
              {sent ? <p className="sent-note">Mail app opened with your message draft.</p> : null}
            </form>
          </div>
        </section>
      </main>

      <button
        className="theme-fab"
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle color theme"
      >
        {theme === "light" ? "Dark" : "Light"}
      </button>

      <footer className="site-footer">
        <p className="updated-note">Updated {updatedMonthYear}</p>
        <p>
          {profile.name} · {year}
        </p>
      </footer>
    </div>
  );
}
