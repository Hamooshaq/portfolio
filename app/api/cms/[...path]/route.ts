import { cookies } from "next/headers";
import { randomUUID } from "node:crypto";
import sharp from "sharp";
import { z } from "zod";
import { database } from "@/lib/cms/database";
import { CmsError } from "@/lib/cms/model";
import { ProjectRepository } from "@/lib/cms/repository";
import {
  boundedBody,
  checkOrigin,
  cookieName,
  hash,
  login,
  requireAdmin,
  throttle,
} from "@/lib/cms/security";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const uuid = z.string().uuid();
const json = (data: unknown, status = 200) =>
  Response.json(data, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
async function handler(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  try {
    const path = (await params).path;
    const jar = await cookies();
    const token = jar.get(cookieName)?.value;
    const db = database();
    const repo = new ProjectRepository(db);
    if (request.method !== "GET") checkOrigin(request);
    if (path[0] === "login" && request.method === "POST") {
      const body = z
        .object({ password: z.string().min(1).max(256) })
        .parse(JSON.parse((await boundedBody(request, 2000)).toString()));
      const session = await login(db, body.password);
      jar.set(cookieName, session, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 28800,
      });
      return json({ ok: true });
    }
    if (path[0] === "media" && path[1] && request.method === "GET") {
      const id = uuid.parse(path[1]);
      const url = `/api/cms/media/${id}`;
      const publicRef = await db.query(
        `SELECT id FROM portfolio.projects WHERE visibility='published' AND (content->>'image'=$1 OR EXISTS (SELECT 1 FROM jsonb_array_elements(content->'gallery') g WHERE g->>'url'=$1)) LIMIT 1`,
        [url],
      );
      if (!publicRef.rows.length) await requireAdmin(db, token);
      const result = await db.query(
        "SELECT body FROM portfolio.media WHERE id=$1",
        [id],
      );
      if (!result.rows.length) throw new CmsError(404, "Image not found.");
      return new Response(new Uint8Array(result.rows[0].body as Buffer), {
        headers: {
          "Content-Type": "image/webp",
          "Cache-Control": "private, no-store",
          "X-Content-Type-Options": "nosniff",
        },
      });
    }
    await requireAdmin(db, token);
    if (request.method !== "GET") await throttle(db, "admin-writes", 200);
    if (path[0] === "session" && request.method === "GET")
      return json({ ok: true });
    if (path[0] === "logout" && request.method === "POST") {
      await db.query("DELETE FROM portfolio.sessions WHERE token_hash=$1", [
        hash(token!),
      ]);
      jar.delete(cookieName);
      return json({ ok: true });
    }
    if (path[0] === "projects") {
      if (request.method === "GET") return json(await repo.list());
      const body = JSON.parse((await boundedBody(request)).toString());
      if (request.method === "POST" && !path[1])
        return json(await repo.save(body), 201);
      const id = uuid.parse(path[1]);
      const version = z.number().int().positive().parse(body.version);
      if (request.method === "PUT")
        return json(await repo.save(body.content, id, version));
      if (request.method === "DELETE") {
        await repo.remove(id, version);
        return json({ ok: true });
      }
    }
    if (path[0] === "reorder" && request.method === "POST") {
      const ids = z
        .array(uuid)
        .max(200)
        .parse(JSON.parse((await boundedBody(request)).toString()));
      await repo.reorder(ids);
      return json({ ok: true });
    }
    if (path[0] === "media" && request.method === "POST") {
      const alt = z
        .string()
        .trim()
        .min(1)
        .max(300)
        .parse(
          request.headers.get("x-image-alt")
            ? decodeURIComponent(request.headers.get("x-image-alt")!)
            : "",
        );
      if (
        !["image/png", "image/jpeg", "image/webp"].includes(
          request.headers.get("content-type") ?? "",
        )
      )
        throw new CmsError(400, "Use a JPEG, PNG or WebP image.");
      const bytes = await boundedBody(request, 4000000);
      let body: Buffer;
      try {
        const metadata = await sharp(bytes, {
          limitInputPixels: 20000000,
        }).metadata();
        if (
          !metadata.format ||
          !["jpeg", "png", "webp"].includes(metadata.format) ||
          (metadata.pages ?? 1) > 1
        )
          throw new Error("Unsupported image format");
        body = await sharp(bytes, {
          limitInputPixels: 20000000,
          animated: false,
        })
          .rotate()
          .resize({
            width: 1920,
            height: 1920,
            fit: "inside",
            withoutEnlargement: true,
          })
          .webp({ quality: 85 })
          .toBuffer();
      } catch {
        throw new CmsError(400, "This image could not be decoded.");
      }
      if (body.length > 2000000)
        throw new CmsError(413, "Optimized image exceeds 2 MB.");
      const id = randomUUID();
      const result = await db.query(
        `INSERT INTO portfolio.media (id,body,alt) SELECT $1,$2,$3 WHERE (SELECT COALESCE(sum(octet_length(body)),0) FROM portfolio.media)+$4<=50000000 RETURNING id`,
        [id, body, alt, body.length],
      );
      if (!result.rows.length)
        throw new CmsError(409, "The 50 MB portfolio media budget is full.");
      return json({ url: `/api/cms/media/${id}`, alt }, 201);
    }
    throw new CmsError(404, "Endpoint not found.");
  } catch (error) {
    if (error instanceof CmsError)
      return json({ error: error.message }, error.status);
    if (error instanceof z.ZodError)
      return json(
        {
          error: error.issues
            .map((i) => `${i.path.join(".")}: ${i.message}`)
            .join("; "),
        },
        400,
      );
    if ((error as { code?: string }).code === "P0001")
      return json(
        { error: "The portfolio media storage budget is full." },
        409,
      );
    if (error instanceof SyntaxError || error instanceof URIError)
      return json({ error: "Invalid JSON request." }, 400);
    return json(
      {
        error:
          "Portfolio storage is unavailable. Your changes have not been saved.",
      },
      503,
    );
  }
}
export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const DELETE = handler;
