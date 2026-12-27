"use client";
import { useEffect } from "react";
/** Progressive enhancement: content remains visible without JavaScript. */
export function PortfolioMotion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const elements = document.querySelectorAll<HTMLElement>(
      ".section-intro, .project-card, .service-grid article, .case-body section",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.08 },
    );
    elements.forEach((element) => {
      element.classList.add("scroll-reveal");
      observer.observe(element);
    });
    const reset = () =>
      elements.forEach((element) => element.classList.remove("scroll-reveal"));
    reduced.addEventListener("change", reset);
    return () => {
      observer.disconnect();
      reset();
      reduced.removeEventListener("change", reset);
    };
  }, []);
  return null;
}
