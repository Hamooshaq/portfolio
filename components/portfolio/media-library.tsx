"use client";
import { useEffect, useState } from "react";
interface Storage {
  used: number;
  limit: number;
  media: { id: string; alt: string; bytes: number }[];
}
export function MediaLibrary() {
  const [data, setData] = useState<Storage | null>(null),
    [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false);
  async function refresh() {
    const r = await fetch("/api/cms/storage");
    const result = await r.json();
    if (!r.ok) throw new Error(result.error);
    setData(result);
  }
  useEffect(() => {
    let active = true;
    fetch("/api/cms/storage")
      .then(async (r) => {
        const result = await r.json();
        if (!r.ok) throw new Error(result.error);
        if (active) setData(result);
      })
      .catch((e) => {
        if (active) setMessage(e.message);
      });
    return () => {
      active = false;
    };
  }, []);
  async function remove(id: string) {
    if (
      !confirm(
        "Delete this stored image? Only images detached from every saved project and the profile can be deleted.",
      )
    )
      return;
    setBusy(true);
    try {
      const r = await fetch(`/api/cms/media/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
      const result = await r.json();
      if (!r.ok) throw new Error(result.error);
      await refresh();
      setMessage("Unused image deleted. Storage reclaimed.");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Image was not deleted.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <details className="cms-backup" open>
      <summary>
        Media library ·{" "}
        {data ? `${(data.used / 1000000).toFixed(2)} / 50 MB` : "storage usage"}
      </summary>
      <button
        type="button"
        disabled={busy}
        onClick={() => void refresh().catch((e) => setMessage(e.message))}
      >
        Refresh storage
      </button>
      <p>
        Detach images from the profile, covers, and galleries, then save before
        deleting stored files.
      </p>
      {data?.media.map((m) => (
        <div className="cms-media-row" key={m.id}>
          <a href={`/api/cms/media/${m.id}`} target="_blank" rel="noreferrer">
            {m.alt}
          </a>
          <span>{Math.round(m.bytes / 1000)} KB</span>
          <button
            type="button"
            disabled={busy}
            onClick={() => void remove(m.id)}
          >
            Delete unused image
          </button>
        </div>
      ))}
      <p role="status">{message}</p>
    </details>
  );
}
