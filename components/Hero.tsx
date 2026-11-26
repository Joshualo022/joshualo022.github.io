"use client";

import { useEffect, useRef } from "react";
import { hero } from "@/content";

// Three-layer hero: clean sky plate (back), name (middle), cutout of Josh and the rock (front).
// Scrolling writes one CSS variable; globals.css turns it into transforms, slower for deeper layers.
export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = -1;

    const update = () => {
      frame = 0;
      // Stop changing once the hero has scrolled out of view.
      const y = Math.round(Math.min(Math.max(window.scrollY, 0), el.offsetHeight));
      if (y === last) return;
      last = y;
      el.style.setProperty("--scroll", `${y}px`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const stop = () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      frame = 0;
      last = -1;
      el.style.removeProperty("--scroll");
    };
    const sync = () => {
      stop();
      if (reduce.matches) return;
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
    };

    sync();
    reduce.addEventListener("change", sync);
    return () => {
      stop();
      reduce.removeEventListener("change", sync);
    };
  }, []);

  return (
    <header className="hero" ref={ref}>
      <div className="stage-photo">
        <img className="layer-back" src="/hero-bg.jpg" alt={hero.photoAlt} fetchPriority="high" />
        <div className="title">
          <h1>{hero.name}</h1>
        </div>
        <img className="layer-front" src="/hero-fg.png" alt="" fetchPriority="high" />
      </div>
      <p className="tagline">{hero.tagline}</p>
      <nav className="nav" aria-label="Sections">
        <a href="/" className="nav-home">
          joshualo.me
        </a>
        <div>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
    </header>
  );
}
