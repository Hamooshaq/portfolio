import { z } from "zod";
const text = z.string().trim().max(12000);
const lines = z
  .array(z.string().max(2000))
  .max(40)
  .transform((values) => values.map((v) => v.trim()).filter(Boolean));
const link = z
  .string()
  .max(1500)
  .refine(
    (v) => !v || /^\/(?!\/)[a-zA-Z0-9/_.,-]+$/.test(v) || /^https:\/\//.test(v),
    "Use an HTTPS URL or local path",
  );
const image = z
  .string()
  .max(500)
  .refine(
    (v) =>
      !v ||
      /^\/(?:portfolio-artifacts|api\/cms\/media)\/[a-zA-Z0-9/_.,-]+$/.test(v),
    "Choose an uploaded image",
  );
const translatedSchema = z
  .object({
    title: z.string().max(160).optional(),
    label: z.string().max(180).default(""),
    summary: z.string().max(600).default(""),
    role: text.default(""),
    status: text.default(""),
    description: text.default(""),
    problem: text.default(""),
    solution: text.default(""),
    features: lines.default([]),
    architecture: lines.default([]),
    decisions: lines.default([]),
    evidence: text.default(""),
    imageAlt: z.string().max(300).default(""),
    seoTitle: z.string().max(160).default(""),
    seoDescription: z.string().max(300).default(""),
    galleryAlt: z.array(z.string().max(300)).max(12).default([]),
  })
  .strict();
export const projectSchema = z
  .object({
    translations: z
      .object({ id: translatedSchema.optional() })
      .strict()
      .optional(),
    slug: z
      .string()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      .max(100),
    title: z.string().trim().min(2).max(160),
    label: z.string().trim().min(2).max(180),
    category: z
      .array(z.enum(["full-stack", "ai", "business"]))
      .min(1)
      .max(3),
    summary: z.string().trim().min(10).max(600),
    role: text,
    status: text,
    stack: lines,
    problem: text,
    solution: text,
    features: lines,
    architecture: lines,
    decisions: lines,
    evidence: text,
    image: image.optional(),
    imageAlt: z.string().max(300).optional(),
    source: link.optional(),
    demo: link.optional(),
    description: text.default(""),
    projectType: z
      .enum(["business", "demonstration", "personal", "academic"])
      .default("personal"),
    period: z.string().max(120).default(""),
    seoTitle: z.string().max(160).default(""),
    seoDescription: z.string().max(300).default(""),
    gallery: z
      .array(z.object({ url: image, alt: z.string().trim().min(1).max(300) }))
      .max(12)
      .default([]),
    featured: z.boolean().default(false),
    visibility: z.enum(["draft", "published", "archived"]).default("draft"),
  })
  .strict();
export type ProjectContent = z.infer<typeof projectSchema>;
export interface ManagedProject {
  id: string;
  version: number;
  position: number;
  content: ProjectContent;
}
export class CmsError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export function missingTranslations(content: ProjectContent): string[] {
  const id = content.translations?.id;
  const required = ["label", "summary", "role", "imageAlt"] as const;
  const missing = required.filter((k) => !id?.[k]?.trim()) as string[];
  for (const k of [
    "status",
    "problem",
    "solution",
    "description",
    "evidence",
    "seoTitle",
    "seoDescription",
  ] as const)
    if (content[k]?.trim() && !id?.[k]?.trim()) missing.push(k);
  for (const k of ["features", "architecture", "decisions"] as const)
    if (content[k].length && !id?.[k]?.length) missing.push(k);
  if (content.gallery.some((_, i) => !id?.galleryAlt[i]?.trim()))
    missing.push("gallery alt text");
  return missing;
}
