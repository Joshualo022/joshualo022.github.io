import DiaboloGame from "@/components/DiaboloGame";
import Hero from "@/components/Hero";
import { about, contact, education, experience, featuredProject, projects } from "@/content";

// External links open in a new tab; links within the site don't.
function A({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  );
}

export default function Home() {
  const f = featuredProject;
  return (
    <>
      <Hero />

      <main>
        <section className="sec" id="projects" aria-labelledby="projects-h">
          <h2 id="projects-h">Projects</h2>

          <article className="row feature">
            <h3>{f.name}</h3>
            <p className="yr">{f.year}</p>
            <p className="text">{f.text}</p>
            <a className="shot" href={f.link.href} target="_blank" rel="noreferrer">
              <img src={f.image} alt={f.imageAlt} loading="lazy" />
            </a>
            <p className="meta">{f.stack}</p>
            <p className="links">
              <A href={f.link.href}>{f.link.label}</A>
            </p>
          </article>

          {projects.map((p) => (
            <article className="row" key={p.name}>
              <h3>{p.name}</h3>
              <p className="yr">{p.year}</p>
              <p className="text">{p.text}</p>
              {p.link && (
                <p className="links">
                  <A href={p.link.href}>{p.link.label}</A>
                </p>
              )}
            </article>
          ))}
        </section>

        <section className="sec" id="experience" aria-labelledby="exp-h">
          <h2 id="exp-h">Experience</h2>
          {experience.map((e) => (
            <article className="row" key={e.org}>
              <h3>
                {e.org}, {e.role}
              </h3>
              <p className="yr">{e.year}</p>
              <p className="text">
                <span className="where">{e.where}. </span>
                {e.text}
              </p>
            </article>
          ))}
          <article className="row">
            <h3>{education.school}</h3>
            <p className="yr">{education.year}</p>
            <p className="text">{education.text}</p>
          </article>
        </section>

        <section className="band" id="about" aria-labelledby="about-h">
          <div className="sec about">
            <div className="about-text">
              <h2 id="about-h">About</h2>
              {about.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <DiaboloGame />
          </div>
        </section>
      </main>

      <footer className="sec contact" id="contact" aria-labelledby="contact-h">
        <h2 id="contact-h">{contact.heading}</h2>
        <p>{contact.text}</p>
        <p className="mail">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
        <p className="links">
          {contact.links.map((l) => (
            <A key={l.href} href={l.href}>
              {l.label}
            </A>
          ))}
        </p>
      </footer>
    </>
  );
}
