"use client";
import { missingTranslations, type ProjectContent } from "@/lib/cms/model";
const scalar = [
  "label",
  "summary",
  "role",
  "status",
  "problem",
  "solution",
  "description",
  "evidence",
  "imageAlt",
  "seoTitle",
  "seoDescription",
] as const;
const labels = {
  label: "Headline",
  summary: "Short description",
  role: "Your contribution",
  status: "Project status",
  problem: "Problem",
  solution: "Solution",
  description: "Overview",
  evidence: "Evidence and limitations",
  imageAlt: "Cover alt text",
  seoTitle: "SEO title",
  seoDescription: "SEO description",
};
export function TranslationEditor({
  content,
  onChange,
}: {
  content: ProjectContent;
  onChange: (next: ProjectContent) => void;
}) {
  const id = content.translations?.id;
  const missing = missingTranslations(content);
  function update(key: string, value: unknown) {
    onChange({
      ...content,
      translations: {
        id: {
          label: "",
          summary: "",
          role: "",
          status: "",
          problem: "",
          solution: "",
          description: "",
          evidence: "",
          imageAlt: "",
          seoTitle: "",
          seoDescription: "",
          features: [],
          architecture: [],
          decisions: [],
          galleryAlt: [],
          ...id,
          [key]: value,
        },
      },
    });
  }
  return (
    <details className="cms-translation">
      <summary>
        Indonesian content ·{" "}
        {missing.length
          ? `${missing.length} items to complete`
          : "Ready to publish"}
      </summary>
      <p>
        Use natural Indonesian. Project names and technology names can stay
        unchanged. Required translations follow the English content you have
        entered.
      </p>
      {scalar.map((key) => (
        <label key={key}>
          {labels[key]} <small>English: {content[key] || "Not provided"}</small>
          <textarea
            rows={key === "summary" ? 3 : 2}
            value={id?.[key] ?? ""}
            onChange={(e) => update(key, e.target.value)}
          />
        </label>
      ))}
      {(["features", "architecture", "decisions"] as const).map((key) => (
        <label key={key}>
          {key} (one per line)<small>English: {content[key].join(" / ")}</small>
          <textarea
            rows={4}
            value={id?.[key]?.join("\n") ?? ""}
            onChange={(e) => update(key, e.target.value.split("\n"))}
          />
        </label>
      ))}
      {content.gallery.map((g, i) => (
        <label key={g.url + i}>
          Screenshot {i + 1} alt text <small>English: {g.alt}</small>
          <input
            value={id?.galleryAlt[i] ?? ""}
            onChange={(e) => {
              const alts = [...(id?.galleryAlt ?? [])];
              alts[i] = e.target.value;
              update("galleryAlt", alts);
            }}
          />
        </label>
      ))}
    </details>
  );
}
