"use client";

import { useEffect, useRef, useState } from "react";

type ActiveDocument = {
  variant: string;
  created_at: string;
  bytes: number;
};

async function readMainCV(): Promise<ActiveDocument | null> {
  const response = await fetch("/api/cms/cv-status");
  if (!response.ok) throw new Error("Could not load the current CV.");
  const documents: ActiveDocument[] = await response.json();
  return documents.find((doc) => doc.variant === "portfolio") ?? null;
}

export function CvUpload() {
  const [active, setActive] = useState<ActiveDocument | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [approved, setApproved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let current = true;
    readMainCV()
      .then((doc) => { if (current) { setActive(doc); setLoaded(true); } })
      .catch((err: unknown) => {
        if (current) setError(err instanceof Error ? err.message : "Could not load the current CV.");
      });
    return () => { current = false; };
  }, []);

  async function publish() {
    if (!file || !approved || busy || !loaded) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      if (file.size > 2000000) throw new Error("Choose a PDF under 2 MB.");
      const response = await fetch("/api/cms/cv", {
        method: "POST",
        headers: { "Content-Type": "application/pdf", "X-CV-Approved": "true" },
        body: file,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "CV could not be published.");
      setFile(null);
      setApproved(false);
      if (inputRef.current) inputRef.current.value = "";
      setMessage("Main CV published. The website now uses this PDF. The earlier version is retained.");
      try {
        setActive(await readMainCV());
      } catch {
        setMessage("Main CV published. Refresh this page to update the file status.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "CV was not saved.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="cms-backup cms-cv-panel">
      <h2>Main CV</h2>
      <p>The public resume page has one download button. Edit your PDF in your own document editor, then publish the finished file here. Previous uploads are retained.</p>
      <div className="cms-cv-slots cms-cv-slots--primary">
        <article>
          <h3>Current public CV</h3>
          <p>{!loaded ? "Checking current CV…" : active ? `Database copy · ${new Date(active.created_at).toLocaleDateString("en-GB")} · ${Math.ceil(active.bytes / 1024)} KB` : "Bundled release PDF"}</p>
          {loaded && <a href={active ? "/api/cms/cv" : "/resume-mohammad.pdf"} download>Download current CV ↗</a>}
        </article>
      </div>
      <fieldset disabled={busy || !loaded}>
        <legend>Replace the public CV</legend>
        <label>
          Choose your finished PDF (max. 2 MB)
          <input ref={inputRef} type="file" accept="application/pdf,.pdf" onChange={(event) => {
            const chosen = event.target.files?.[0] ?? null;
            setFile(chosen);
            setApproved(false);
            setMessage("");
            setError(chosen && chosen.size > 2000000 ? "Choose a PDF under 2 MB." : "");
          }} />
        </label>
        <label><input type="checkbox" checked={approved} disabled={!file || file.size > 2000000} onChange={(event) => setApproved(event.target.checked)} /> I have reviewed this PDF and approve public download.</label>
        <button className="cms-primary" type="button" disabled={!file || !approved || file.size > 2000000 || busy} onClick={() => void publish()}>
          {busy ? "Publishing…" : "Publish main CV"}
        </button>
      </fieldset>
      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
