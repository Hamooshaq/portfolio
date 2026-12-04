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
export const projectSchema = z
  .object({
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
