"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { TranslationEditor } from "./translation-editor";
import { SiteSettingsEditor } from "./site-settings-editor";
import {CvUpload} from "./cv-upload";
import { MediaLibrary } from "./media-library";
import { BackupTools } from "./backup-tools";
import Link from "next/link";
import type { ManagedProject, ProjectContent } from "@/lib/cms/model";
const blank: ProjectContent = {
  slug: "",
  title: "",
  label: "",
  category: ["full-stack"],
  summary: "",
  role: "",
  status: "",
  stack: [],
  problem: "",
  solution: "",
  features: [],
  architecture: [],
  decisions: [],
  evidence: "",
  description: "",
  projectType: "demonstration",
  period: "",
  seoTitle: "",
  seoDescription: "",
  gallery: [],
  featured: false,
  visibility: "draft",
  image: "",
  imageAlt: "",
  demo: "",
  source: "",
};
async function api(path: string, method = "GET", body?: unknown) {
  const response = await fetch(`/api/cms/${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error ?? "Request failed.");
  return data;
}
const fields: [keyof ProjectContent, string, boolean?][] = [
  ["title", "Project name"],
  ["slug", "URL slug"],
  ["label", "Project headline"],
  ["summary", "Short description", true],
  ["description", "Overview", true],
  ["role", "Your role and contribution"],
  ["period", "Development period"],
  ["status", "Current status and limitations"],
  ["problem", "Business problem", true],
  ["solution", "Solution", true],
  ["evidence", "Verified results and known limitations", true],
  ["demo", "Live website or demo URL"],
  ["source", "GitHub URL"],
  ["seoTitle", "SEO title"],
  ["seoDescription", "SEO description", true],
];
const lists: [keyof ProjectContent, string][] = [
  ["stack", "Technologies"],
  ["features", "Main features"],
  ["architecture", "Architecture and data flow"],
  ["decisions", "Engineering decisions and challenges"],
];
export function Dashboard({ authenticated }: { authenticated: boolean }) {
  const [section, setSection] = useState("projects");
  const [signedIn, setSignedIn] = useState(authenticated);
  const [loading, setLoading] = useState(authenticated);
  const [rows, setRows] = useState<ManagedProject[]>([]);
  const [selected, setSelected] = useState<ManagedProject | null>(null);
  const [content, setContent] = useState<ProjectContent | null>(null);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [uploadAlt, setUploadAlt] = useState("");
  async function refresh() {
    setRows(await api("projects"));
  }
  useEffect(() => {
    if (signedIn) {
      let cancelled = false;
      api("projects")
        .then((data) => {
          if (!cancelled) {
            setRows(data);
            setLoading(false);
          }
        })
        .catch((e) => {
          if (!cancelled) {
            setError(e.message);
            setLoading(false);
          }
        });
      return () => {
        cancelled = true;
      };
    }
  }, [signedIn]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  function edit(p: ManagedProject | null) {
    if (dirty && !confirm("Discard unsaved changes?")) return;
    setSelected(p);
    setContent(p ? structuredClone(p.content) : structuredClone(blank));
    setDirty(false);
    setError("");
    setMessage("");
  }
  function change<K extends keyof ProjectContent>(
    key: K,
    value: ProjectContent[K],
  ) {
    setContent((c) => {
      if (!c) return c;
      if (key === "gallery" && c.translations?.id) {
        const gallery = value as ProjectContent["gallery"];
        const galleryAlt = gallery.map(
          (image) =>
            c.translations?.id?.galleryAlt[
              c.gallery.findIndex((old) => old.url === image.url)
            ] ?? "",
        );
        return {
          ...c,
          gallery,
          translations: { id: { ...c.translations.id, galleryAlt } },
        };
      }
      return { ...c, [key]: value };
    });
    setDirty(true);
  }
  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await action();
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Something went wrong. Try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function save(visibility = content!.visibility) {
    if (!content) return;
    const saved: ManagedProject = await api(
      selected ? `projects/${selected.id}` : "projects",
      selected ? "PUT" : "POST",
      selected
        ? { version: selected.version, content: { ...content, visibility } }
        : { ...content, visibility },
    );
    setSelected(saved);
    setContent(saved.content);
    setDirty(false);
    await refresh();
    setMessage(
      visibility === "published"
        ? "Published. The public portfolio now shows this version."
        : "Project saved.",
    );
  }
  async function move(id: string, delta: number) {
    const ids = rows.map((p) => p.id);
    const i = ids.indexOf(id),
      j = i + delta;
    if (j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j], ids[i]];
    await api("reorder", "POST", ids);
    await refresh();
    setSelected(null);
    setContent(null);
    setMessage("Project order updated.");
  }
  if (!signedIn)
    return (
      <main className="cms cms-login">
        <Link href="/">← Public portfolio</Link>
        <p className="cms-kicker">MOHAMMAD / PRIVATE STUDIO</p>
        <h1>Manage your work.</h1>
        <p>Sign in to edit projects, prepare case studies and publish.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const password = String(
              new FormData(e.currentTarget).get("password"),
            );
            void run(async () => {
              await api("login", "POST", { password });
              setLoading(true);
              setSignedIn(true);
            });
          }}
        >
          <input
            name="username"
            autoComplete="username"
            value="portfolio-owner"
            readOnly
            hidden
          />
          <label>
            Admin password
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
              maxLength={256}
            />
          </label>
          <button disabled={busy}>{busy ? "Signing in…" : "Sign in →"}</button>
        </form>
        {error && (
          <p role="alert" className="cms-error">
            {error}
          </p>
        )}
        <p className="cms-muted">
          Access is restricted to the portfolio owner.
        </p>
      </main>
    );
  return (
    <main className="cms">
      <header className="cms-top">
        <div>
          <p className="cms-kicker">Mohammad / CMS</p>
          <h1>Portfolio management</h1>
        </div>
        <nav>
          <a href="/" target="_blank" rel="noreferrer">
            View portfolio ↗
          </a>
          <button
            disabled={busy}
            onClick={() => {
              if (dirty && !confirm("Discard unsaved changes and sign out?"))
                return;
              void run(async () => {
                await api("logout", "POST", {});
                setSignedIn(false);
                setRows([]);
                setContent(null);
              });
            }}
          >
            Sign out
          </button>
        </nav>
      </header>
      <section className="cms-stats" aria-label="Project overview">
        {[
          ["All projects", rows.length],
          [
            "Archived",
            rows.filter((p) => p.content.visibility === "archived").length,
          ],
          [
            "Published",
            rows.filter((p) => p.content.visibility === "published").length,
          ],
          [
            "Drafts",
            rows.filter((p) => p.content.visibility === "draft").length,
          ],
          [
            "Featured",
            rows.filter(
              (p) => p.content.featured && p.content.visibility === "published",
            ).length,
          ],
        ].map(([label, n]) => (
          <div key={label}>
            <span>{label}</span>
            <strong>{n}</strong>
          </div>
        ))}
      </section>
      {message && (
        <p role="status" className="cms-success">
          {message}
        </p>
      )}
      {error && (
        <p role="alert" className="cms-error">
          {error}
        </p>
      )}
      <nav className="cms-sections" aria-label="CMS sections">
        {([["projects","Projects"],["profile","Profile & website"],["resumes","Resumes"],["media","Media"],["backups","Backups"]] as const).map(([key,label])=><button key={key} type="button" aria-pressed={section===key} onClick={()=>setSection(key)}>{label}</button>)}
      </nav>
      <div hidden={section!=="backups"}><BackupTools projects={rows} onComplete={refresh} /></div>
      <div hidden={section!=="profile"}><SiteSettingsEditor /></div>
      <div hidden={section!=="media"}><MediaLibrary /></div>
      <div hidden={section!=="resumes"}><CvUpload /></div>
      <div hidden={section!=="projects"}><div className="cms-columns">
        <aside>
          <div className="cms-list-head">
            <h2>Projects</h2>
            <button disabled={busy} onClick={() => edit(null)}>
              + Add project
            </button>
          </div>
          <label>
            Search projects
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name…"
            />
          </label>
          <label>
            Status
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All statuses</option>
              {["published", "draft", "archived"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <div className="cms-projects">
            {rows
              .filter(
                (p) =>
                  p.content.title.toLowerCase().includes(query.toLowerCase()) &&
                  (filter === "all" || p.content.visibility === filter),
              )
              .map((p) => (
                <div
                  key={p.id}
                  className={
                    selected?.id === p.id ? "cms-project active" : "cms-project"
                  }
                >
                  <button
                    className="cms-project-select"
                    disabled={busy}
                    onClick={() => edit(p)}
                  >
                    <strong>{p.content.title}</strong>
                    <span>
                      {p.content.visibility}
                      {p.content.featured ? " · featured" : ""}
                    </span>
                  </button>
                  <div className="cms-order">
                    <button
                      aria-label={`Move ${p.content.title} up`}
                      disabled={busy || dirty || rows[0]?.id === p.id}
                      onClick={() => void run(() => move(p.id, -1))}
                    >
                      ↑
                    </button>
                    <button
                      aria-label={`Move ${p.content.title} down`}
                      disabled={busy || dirty || rows.at(-1)?.id === p.id}
                      onClick={() => void run(() => move(p.id, 1))}
                    >
                      ↓
                    </button>
                  </div>
                </div>
              ))}
          </div>
          {loading && <p role="status">Loading projects…</p>}
          {!loading && !rows.length && (
            <p>
              No projects loaded. Initialize the portfolio database or add your
              first project.
            </p>
          )}
        </aside>
        <section className="cms-editor">
          {!content ? (
            <div className="cms-empty">
              <p className="cms-kicker">MAKE YOUR NEXT PROJECT COUNT</p>
              <h2>A clear story starts here.</h2>
              <p>
                Select a project to refine its case study, or add something new.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void run(() => save());
              }}
            >
              <div className="cms-editor-top">
                <div>
                  <p className="cms-kicker">
                    {selected ? "EDIT PROJECT" : "NEW PROJECT"}{" "}
                    {dirty ? "· UNSAVED CHANGES" : ""}
                  </p>
                  <h2>{content.title || "Untitled project"}</h2>
                </div>
                <span className="cms-badge">{content.visibility}</span>
              </div>
              <fieldset disabled={busy}>
                <legend>01 / Project story</legend>
                {fields
                  .filter(([key]) =>
                    [
                      "title",
                      "slug",
                      "label",
                      "summary",
                      "role",
                      "demo",
                      "source",
                    ].includes(key),
                  )
                  .map(([key, label, multiline]) => (
                    <label key={key}>
                      {label}
                      {multiline ? (
                        <textarea
                          rows={3}
                          value={String(content[key] ?? "")}
                          onChange={(e) => change(key, e.target.value as never)}
                          maxLength={12000}
                        />
                      ) : (
                        <input
                          value={String(content[key] ?? "")}
                          onChange={(e) => change(key, e.target.value as never)}
                          required={["title", "slug", "label"].includes(key)}
                        />
                      )}
                    </label>
                  ))}
                <label>
                  Project type
                  <select
                    value={content.projectType}
                    onChange={(e) =>
                      change(
                        "projectType",
                        e.target.value as ProjectContent["projectType"],
                      )
                    }
                  >
                    <option value="business">Real business</option>
                    <option value="demonstration">
                      Independent demonstration
                    </option>
                    <option value="personal">Personal project</option>
                    <option value="academic">Academic project</option>
                  </select>
                </label>
                <div className="cms-checks">
                  <span>Categories</span>
                  {(["full-stack", "business", "ai"] as const).map((c) => (
                    <label key={c}>
                      <input
                        type="checkbox"
                        checked={content.category.includes(c)}
                        onChange={(e) =>
                          change(
                            "category",
                            e.target.checked
                              ? [...content.category, c]
                              : content.category.filter((v) => v !== c),
                          )
                        }
                      />
                      {c}
                    </label>
                  ))}
                  <label>
                    <input
                      type="checkbox"
                      checked={content.featured}
                      onChange={(e) => change("featured", e.target.checked)}
                    />
                    Featured on the portfolio
                  </label>
                </div>
                <details>
                  <summary>Advanced case study & SEO (optional)</summary>
                  {fields
                    .filter(
                      ([key]) =>
                        ![
                          "title",
                          "slug",
                          "label",
                          "summary",
                          "role",
                          "demo",
                          "source",
                        ].includes(key),
                    )
                    .map(([key, label, multiline]) => (
                      <label key={key}>
                        {label}
                        {multiline ? (
                          <textarea
                            rows={3}
                            value={String(content[key] ?? "")}
                            onChange={(e) =>
                              change(key, e.target.value as never)
                            }
                            maxLength={12000}
                          />
                        ) : (
                          <input
                            value={String(content[key] ?? "")}
                            onChange={(e) =>
                              change(key, e.target.value as never)
                            }
                            required={["title", "slug", "label"].includes(key)}
                          />
                        )}
                      </label>
                    ))}
                  {lists.map(([key, label]) => (
                    <label key={key}>
                      {label} <small>One item per line</small>
                      <textarea
                        rows={4}
                        value={(content[key] as string[]).join("\n")}
                        onChange={(e) =>
                          change(key, e.target.value.split("\n") as never)
                        }
                      />
                    </label>
                  ))}
                </details>
              </fieldset>
              <fieldset disabled={busy}>
                <legend>02 / Screenshots</legend>
                <p>
                  Use actual application screenshots. JPEG, PNG or WebP, up to 4
                  MB. Uploads are optimized and saved permanently. Gallery order
                  is controlled below.
                </p>
                <label>
                  Describe the screenshot
                  <input
                    value={uploadAlt}
                    maxLength={300}
                    onChange={(e) => setUploadAlt(e.target.value)}
                    placeholder="Booking calendar showing stylist availability"
                  />
                </label>
                <label>
                  Upload screenshot
                  <input
                    type="file"
                    multiple
                    accept="image/png,image/jpeg,image/webp"
                    disabled={!uploadAlt.trim()}
                    onChange={(e) => {
                      const files = Array.from(e.target.files ?? []);
                      if (!files.length) return;
                      e.target.value = "";
                      void run(async () => {
                        const gallery = [...content.gallery];
                        if (gallery.length + files.length > 12)
                          throw new Error("Maximum 12 gallery images.");
                        for (const file of files) {
                          if (file.size > 4000000)
                            throw new Error("Choose an image under 4 MB.");
                          if (content.gallery.length >= 12)
                            throw new Error("Maximum 12 gallery images.");
                          const res = await fetch("/api/cms/media", {
                            method: "POST",
                            headers: {
                              "Content-Type": file.type,
                              "X-Image-Alt": encodeURIComponent(uploadAlt),
                            },
                            body: file,
                          });
                          const data = await res.json();
                          if (!res.ok) throw new Error(data.error);
                          gallery.push(data);
                          change("gallery", [...gallery]);
                        }
                        setUploadAlt("");
                        setMessage(
                          "Screenshot uploaded. Save the project to attach it.",
                        );
                      });
                    }}
                  />
                </label>
                {content.image && (
                  <div className="cms-cover">
                    <Image
                      src={content.image}
                      alt={content.imageAlt || "Project cover"}
                      width={600}
                      height={375}
                      unoptimized
                    />
                    <p>Current cover</p>
                    <button
                      type="button"
                      onClick={() => {
                        change("image", "");
                        change("imageAlt", "");
                      }}
                    >
                      Remove cover
                    </button>
                  </div>
                )}
                <label>
                  Cover alt text
                  <input
                    value={content.imageAlt ?? ""}
                    onChange={(e) => change("imageAlt", e.target.value)}
                  />
                </label>
                <div className="cms-gallery">
                  {content.gallery.map((img, i) => (
                    <div key={img.url + i}>
                      <Image
                        src={img.url}
                        alt={img.alt}
                        width={400}
                        height={250}
                        unoptimized
                      />
                      <label>
                        Alt text
                        <input
                          value={img.alt}
                          onChange={(e) =>
                            change(
                              "gallery",
                              content.gallery.map((g, j) =>
                                i === j ? { ...g, alt: e.target.value } : g,
                              ),
                            )
                          }
                        />
                      </label>
                      <div className="cms-actions">
                        <button
                          type="button"
                          onClick={() => {
                            setContent({
                              ...content,
                              image: img.url,
                              imageAlt: img.alt,
                            });
                            setDirty(true);
                          }}
                        >
                          Use as cover
                        </button>
                        <button
                          type="button"
                          disabled={i === 0}
                          aria-label={`Move screenshot ${i + 1} earlier`}
                          onClick={() => {
                            const g = [...content.gallery];
                            [g[i - 1], g[i]] = [g[i], g[i - 1]];
                            change("gallery", g);
                          }}
                        >
                          ←
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (
                              confirm(
                                "Remove this screenshot from the gallery?",
                              )
                            )
                              change(
                                "gallery",
                                content.gallery.filter((_, j) => i !== j),
                              );
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </fieldset>
              <TranslationEditor
                content={content}
                onChange={(next) => {
                  setContent(next);
                  setDirty(true);
                }}
              />
              <div className="cms-actions cms-save">
                <button disabled={busy}>
                  {busy ? "Saving…" : "Save changes"}
                </button>
                {selected && (
                  <a
                    href={`/dashboard/preview/${selected.id}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Preview English ↗
                  </a>
                )}
                <button
                  type="button"
                  disabled={
                    busy ||
                    dirty ||
                    !selected ||
                    content.visibility === "published"
                  }
                  onClick={() => {
                    if (
                      confirm(
                        "Publish this saved project to your public portfolio?",
                      )
                    )
                      void run(() => save("published"));
                  }}
                >
                  Publish
                </button>
                {content.visibility === "published" && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void run(() => save("draft"))}
                  >
                    Unpublish
                  </button>
                )}
              </div>
              {selected && (
                <a
                  href={`/dashboard/preview/${selected.id}?lang=id`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Preview Indonesian ↗
                </a>
              )}
              <p className="cms-muted">
                Save before previewing or publishing. Published edits appear
                immediately after saving.
              </p>
              {selected && (
                <div className="cms-actions cms-secondary">
                  <button
                    type="button"
                    disabled={busy || dirty}
                    onClick={() =>
                      void run(async () => {
                        const copy = {
                          ...content,
                          slug: `${content.slug}-copy-${Date.now().toString(36)}`,
                          title: `${content.title} (copy)`,
                          visibility: "draft" as const,
                          featured: false,
                        };
                        const p = await api("projects", "POST", copy);
                        await refresh();
                        edit(p);
                        setMessage("Duplicated as a private draft.");
                      })
                    }
                  >
                    Duplicate as draft
                  </button>
                  <button
                    type="button"
                    disabled={busy || dirty}
                    onClick={() => {
                      if (
                        confirm(
                          content.visibility === "archived"
                            ? "Restore as a draft?"
                            : "Archive this project and remove it from public view?",
                        )
                      )
                        void run(() =>
                          save(
                            content.visibility === "archived"
                              ? "draft"
                              : "archived",
                          ),
                        );
                    }}
                  >
                    {content.visibility === "archived"
                      ? "Restore as draft"
                      : "Archive"}
                  </button>
                  <button
                    className="cms-danger"
                    type="button"
                    disabled={busy}
                    onClick={() => {
                      if (
                        confirm(
                          `Permanently delete “${content.title}”? A recovery copy will be retained in the database.`,
                        )
                      )
                        void run(async () => {
                          await api(`projects/${selected.id}`, "DELETE", {
                            version: selected.version,
                          });
                          setSelected(null);
                          setContent(null);
                          setDirty(false);
                          await refresh();
                          setMessage("Project deleted.");
                        });
                    }}
                  >
                    Delete project
                  </button>
                </div>
              )}
            </form>
          )}
        </section>
      </div></div>
    </main>
  );
}
