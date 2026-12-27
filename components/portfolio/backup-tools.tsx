"use client";
import { useState } from "react";
import { z } from "zod";
import { projectSchema, type ManagedProject } from "@/lib/cms/model";
const backupSchema = z
  .object({
    schemaVersion: z.literal(1),
    projects: z.array(projectSchema).max(40),
    media: z
      .array(
        z.object({
          url: z.string().max(500),
          alt: z.string().max(300),
          data: z.string().max(6000000),
          type: z.enum(["image/webp", "image/jpeg", "image/png"]),
        }),
      )
      .max(100),
  })
  .strict();
function dataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
export function BackupTools({
  projects,
  onComplete,
}: {
  projects: ManagedProject[];
  onComplete: () => Promise<void>;
}) {
  const [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  async function exportBackup() {
    setBusy(true);
    setMessage("Preparing private backup…");
    try {
      const assets = new Map<string, string>();
      for (const p of projects) {
        if (p.content.image)
          assets.set(p.content.image, p.content.imageAlt || p.content.title);
        for (const g of p.content.gallery) assets.set(g.url, g.alt);
      }
      const media = [];
      for (const [url, alt] of assets) {
        const r = await fetch(url);
        if (!r.ok)
          throw new Error(
            "An image could not be downloaded. Backup not completed.",
          );
        const blob = await r.blob();
        media.push({ url, alt, type: blob.type, data: await dataUrl(blob) });
      }
      const backup = backupSchema.parse({
        schemaVersion: 1,
        projects: projects.map((p) => p.content),
        media,
      });
      const href = URL.createObjectURL(
        new Blob([JSON.stringify(backup)], { type: "application/json" }),
      );
      const a = document.createElement("a");
      a.href = href;
      a.download = `portfolio-private-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(href), 1000);
      setMessage(
        "Backup downloaded. It contains private drafts and images; keep it in a secure location.",
      );
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Backup failed.");
    } finally {
      setBusy(false);
    }
  }
  async function restore(file: File) {
    setBusy(true);
    let imported = 0;
    setMessage("Validating backup…");
    try {
      if (file.size > 75000000) throw new Error("Backup exceeds 75 MB.");
      const backup = backupSchema.parse(JSON.parse(await file.text()));
      const available = new Set(backup.media.map((m) => m.url));
      for (const project of backup.projects) {
        for (const url of [
          project.image,
          ...project.gallery.map((g) => g.url),
        ].filter(Boolean)) {
          if (!available.has(url!))
            throw new Error(
              "Backup is missing a referenced image. No changes made.",
            );
        }
      }
      if (
        !confirm(
          `Validated backup: ${backup.projects.length} projects, ${backup.media.length} images.\n${backup.projects.map((p) => p.title).join("\n")}\nImport as private draft copies? Existing projects will be preserved.`,
        )
      )
        return;
      const urls = new Map<string, string>();
      for (const m of backup.media) {
        if (!/^[A-Za-z0-9+/]*={0,2}$/.test(m.data))
          throw new Error("Invalid image encoding.");
        const bytes = Uint8Array.from(atob(m.data), (c) => c.charCodeAt(0));
        const r = await fetch("/api/cms/media", {
          method: "POST",
          headers: {
            "Content-Type": m.type,
            "X-Image-Alt": encodeURIComponent(m.alt),
          },
          body: bytes,
        });
        const data = await r.json();
        if (!r.ok) throw new Error(data.error);
        urls.set(m.url, data.url);
      }
      for (const content of backup.projects) {
        const image = content.image ? urls.get(content.image) : "";
        if (content.image && !image)
          throw new Error("Backup is missing a cover image.");
        const gallery = content.gallery.map((g) => {
          const url = urls.get(g.url);
          if (!url) throw new Error("Backup is missing a gallery image.");
          return { ...g, url };
        });
        const r = await fetch("/api/cms/projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...content,
            slug:
              content.slug.slice(0, 70) +
              "-restored-" +
              crypto.randomUUID().slice(0, 8),
            visibility: "draft",
            featured: false,
            image,
            gallery,
          }),
        });
        const data = await r.json();
        if (!r.ok) throw new Error(data.error);
        imported++;
        setMessage(`Imported ${imported} private drafts…`);
      }
      await onComplete();
      setMessage(
        `Restored ${imported} projects as private drafts. Review both languages and preview before publishing.`,
      );
    } catch (e) {
      await onComplete();
      setMessage(
        `Import stopped. ${imported} drafts were imported; existing projects are unchanged. ${e instanceof Error ? e.message : "Try again."}`,
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <details className="cms-backup" open>
      <summary>Backup & restore</summary>
      <p>
        Export content and images to a private JSON file. Restore creates draft
        copies and never replaces existing work. If interrupted, completed draft
        copies remain visible for review.
      </p>
      <button
        type="button"
        disabled={busy || !projects.length}
        onClick={() => void exportBackup()}
      >
        Download private backup
      </button>
      <label>
        Restore backup as drafts
        <input
          disabled={busy}
          type="file"
          accept="application/json,.json"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file) void restore(file);
          }}
        />
      </label>
      <p role="status">{message}</p>
    </details>
  );
}
