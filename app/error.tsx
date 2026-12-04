"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="content-width case-study">
      <p className="eyebrow">TEMPORARILY UNAVAILABLE</p>
      <h1>The project library is taking a moment.</h1>
      <p className="case-lead">
        Please try again shortly. You can still contact me directly about your
        project.
      </p>
      <div className="case-links">
        <button className="primary-action" onClick={reset}>
          Try again
        </button>
        <a className="text-action" href="mailto:mohishaaqq@gmail.com">
          Contact Mohammad ↗
        </a>
        <Link href="/resume">View resume</Link>
      </div>
    </main>
  );
}
