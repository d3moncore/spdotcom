import { profile } from "../src/content";
import { PortfolioShell } from "./portfolio-shell";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: profile.domain,
    sameAs: [profile.github, profile.linkedin],
    email: `mailto:${profile.email}`,
    jobTitle: "Software Engineer"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <PortfolioShell />
    </>
  );
}
