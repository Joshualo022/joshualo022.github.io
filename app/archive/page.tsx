import type { Metadata } from "next";
import { archive } from "@/content";

export const metadata: Metadata = {
  title: "Earlier work | Josh Lo",
  description: "Projects Josh Lo built in high school.",
};

export default function Archive() {
  return (
    <main className="archive">
      <nav className="nav nav-plain" aria-label="Site">
        <a href="/" className="nav-home">
          joshualo.me
        </a>
        <div>
          <a href="/#projects">Back to projects</a>
        </div>
      </nav>
      <section className="sec" aria-labelledby="archive-h">
        <h1 id="archive-h">{archive.heading}</h1>
        <p className="lede">{archive.intro}</p>
        {archive.items.map((w) => (
          <article className="row" key={w.name}>
            <h3>{w.name}</h3>
            <p className="yr">{w.year}</p>
            <p className="text">{w.text}</p>
            <p className="meta">{w.stack}</p>
            {w.link && (
              <p className="links">
                <a href={w.link} target="_blank" rel="noreferrer">
                  Source on GitHub
                </a>
              </p>
            )}
          </article>
        ))}
      </section>
    </main>
  );
}
