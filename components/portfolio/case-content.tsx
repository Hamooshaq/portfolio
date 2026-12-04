import Image from "next/image";
import Link from "next/link";
import type { PortfolioProject } from "@/config/portfolio";
export function CaseContent({ project: p }: { project: PortfolioProject }) {
  return (
    <article className="case-study content-width">
      <Link className="text-action" href="/#selected-work">
        ← All projects
      </Link>
      <p className="eyebrow">{p.label}</p>
      <h1>{p.title}</h1>
      <p className="case-lead">{p.summary}</p>
      <p className="case-status">{p.status}</p>
      <div className="case-links">
        {p.demo && (
          <a className="primary-action" href={p.demo}>
            {p.projectType === "business"
              ? "Visit website"
              : "Explore demonstration"}{" "}
            ↗
          </a>
        )}
        {p.source && (
          <a className="text-action" href={p.source}>
            View source ↗
          </a>
        )}
      </div>
      {p.image && (
        <div className="case-image">
          <Image
            src={p.image}
            alt={p.imageAlt ?? p.title}
            fill
            sizes="(max-width:1100px) 100vw,1100px"
            priority
            unoptimized={p.image.startsWith("/api/")}
          />
        </div>
      )}
      <div className="case-meta">
        <div>
          <p className="eyebrow">ROLE / PROJECT TYPE</p>
          <p>{p.role}</p>
          <p>
            {p.projectType} {p.period && `· ${p.period}`}
          </p>
        </div>
        <div>
          <p className="eyebrow">STACK</p>
          <p>{p.stack.join(" · ")}</p>
        </div>
      </div>
      <div className="case-body">
        {p.description && (
          <section>
            <h2>Overview</h2>
            <p>{p.description}</p>
          </section>
        )}
        <section>
          <h2>The problem</h2>
          <p>{p.problem}</p>
        </section>
        <section>
          <h2>The solution</h2>
          <p>{p.solution}</p>
        </section>
        <section>
          <h2>What it does</h2>
          <ul>
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>How it works</h2>
          <ol className="architecture-flow">
            {p.architecture.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ol>
        </section>
        <section>
          <h2>Engineering decisions & challenges</h2>
          {p.decisions.map((d) => (
            <p key={d}>{d}</p>
          ))}
        </section>
        <section className="evidence-note">
          <h2>Evidence & current limits</h2>
          <p>{p.evidence}</p>
        </section>
        {p.gallery?.map((img, i) => (
          <figure key={img.url + i}>
            <Image
              src={img.url}
              alt={img.alt}
              width={1600}
              height={1000}
              sizes="(max-width:800px) 100vw,800px"
              style={{ width: "100%", height: "auto" }}
              unoptimized={img.url.startsWith("/api/")}
            />
            <figcaption>{img.alt}</figcaption>
          </figure>
        ))}
      </div>
    </article>
  );
}
