import { z } from "zod";
import { siteConfig } from "@/config/site";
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
export const settingsSchema = z
  .object({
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
  email: siteConfig.email,
  githubUrl: siteConfig.githubUrl,
  linkedinUrl: siteConfig.linkedinUrl,
  en: {
    headline: "Websites and software for the work you do.",
    description:
      "Business websites, booking systems, internal dashboards and AI tools. I connect the screens people use with the data and workflows your business needs.",
    profile:
      "I build web interfaces, backend services and database-driven applications, with AI integration where it helps the product.",
  },
  id: {
    headline: "Website dan aplikasi untuk bisnis Anda.",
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
