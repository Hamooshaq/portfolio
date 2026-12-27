import { z } from "zod";
import { siteConfig } from "@/config/site";
import { resumeDefaults } from "@/config/resume";
import { serviceCopy } from "@/config/services";
import type { Database } from "./database";
import { CmsError } from "./model";
const copy = z
  .object({
    headline: z.string().trim().min(3).max(160),
    description: z.string().trim().min(10).max(600),
    profile: z.string().trim().max(2000),
  })
  .strict();
const secureUrl = z
  .string()
  .url()
  .max(500)
  .refine((value) => new URL(value).protocol === "https:", "Use HTTPS");
const resumeEntry = z.object({
  title: z.string().trim().min(2).max(180),
  period: z.string().trim().min(2).max(80),
  description: z.string().trim().min(2).max(1200),
}).strict();
const resumeCopy = z.object({
  role: z.string().trim().min(2).max(140),
  location: z.string().trim().min(2).max(160),
  summary: z.string().trim().min(2).max(1200),
  experience: z.array(resumeEntry).max(12),
  education: z.array(resumeEntry).max(8),
  skills: z.array(z.object({title:z.string().min(2).max(80),description:z.string().min(2).max(600)}).strict()).max(12),
  credentials: z.string().trim().max(1800),
  languages: z.string().trim().max(400),
}).strict();
export const settingsSchema = z
  .object({
    resume: z.object({en:resumeCopy,id:resumeCopy}).strict().default(resumeDefaults),
    portraitUrl: z.string().regex(/^\/portfolio-artifacts\/profile\.webp$|^\/api\/cms\/media\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i).default("/portfolio-artifacts/profile.webp"),
    email: z.string().email().max(250),
    githubUrl: secureUrl,
    linkedinUrl: secureUrl,
    en: copy,
    id: copy,
    services: z
      .array(
        z
          .object({
            en: z.tuple([
              z.string().min(2).max(100),
              z.string().min(10).max(600),
            ]),
            id: z.tuple([
              z.string().min(2).max(100),
              z.string().min(10).max(600),
            ]),
          })
          .strict(),
      )
      .min(1)
      .max(8),
  })
  .strict();
export type SiteSettings = z.infer<typeof settingsSchema>;
export const defaultSettings: SiteSettings = {
  resume: resumeDefaults,
  portraitUrl: "/portfolio-artifacts/profile.webp",
  email: siteConfig.email,
  githubUrl: siteConfig.githubUrl,
  linkedinUrl: siteConfig.linkedinUrl,
  en: {
    headline: "I build the systems behind the interface.",
    description:
      "Business websites, booking systems, internal dashboards and AI tools. I connect the screens people use with the data and workflows your business needs.",
    profile:
      "I build web interfaces, backend services and database-driven applications, with AI integration where it helps the product.",
  },
  id: {
    headline: "Saya membangun sistem di balik antarmuka.",
    description:
      "Website bisnis, sistem booking, dashboard internal, dan fitur AI. Saya menghubungkan antarmuka pengguna dengan data dan alur kerja yang dibutuhkan bisnis Anda.",
    profile:
      "Saya mengembangkan antarmuka web, backend, dan aplikasi berbasis database, serta integrasi AI sesuai kebutuhan produk.",
  },
  services: serviceCopy.map((s) => ({
    en: [s.en[0], s.en[1]],
    id: [s.id[0], s.id[1]],
  })),
};
export async function readSettings(db: Database) {
  const r = await db.query(
    "SELECT content,version FROM portfolio.settings WHERE singleton=true",
  );
  return r.rows.length
    ? {
        content: settingsSchema.parse(r.rows[0].content),
        version: Number(r.rows[0].version),
      }
    : { content: defaultSettings, version: 0 };
}
export async function saveSettings(
  db: Database,
  input: unknown,
  version: number,
) {
  const content = settingsSchema.parse(input);
  if (content.portraitUrl.startsWith("/api/")) {
    const media = await db.query("SELECT id FROM portfolio.media WHERE id=$1", [content.portraitUrl.split("/").pop()]);
    if (!media.rows.length) throw new CmsError(400, "The selected portrait does not exist.");
  }
  const r =
    version === 0
      ? await db.query(
          "INSERT INTO portfolio.settings(singleton,content) VALUES(true,$1) ON CONFLICT DO NOTHING RETURNING version",
          [content],
        )
      : await db.query(
          "UPDATE portfolio.settings SET content=$1,version=version+1 WHERE singleton=true AND version=$2 RETURNING version",
          [content, version],
        );
  if (!r.rows.length)
    throw new CmsError(
      409,
      "Settings changed in another tab. Reload before saving.",
    );
  return { content, version: Number(r.rows[0].version) };
}
