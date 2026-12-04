import {
  createHash,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import type { Database } from "./database";
import { CmsError } from "./model";
export const cookieName = "portfolio_admin";
export const hash = (s: string) => createHash("sha256").update(s).digest("hex");
export function verifyPassword(password: string, encoded: string) {
  const [salt, key] = encoded.split(":");
  if (!/^[a-f0-9]{32}$/.test(salt ?? "") || !/^[a-f0-9]{128}$/.test(key ?? ""))
    return false;
  return timingSafeEqual(
    scryptSync(password, salt, 64),
    Buffer.from(key, "hex"),
  );
}
export function checkOrigin(request: Request) {
  const configured = process.env.PORTFOLIO_ORIGIN;
  if (!configured || request.headers.get("origin") !== configured)
    throw new CmsError(403, "Request origin not permitted.");
}
export async function throttle(db: Database, key: string, limit: number) {
  const result = await db.query(
    `INSERT INTO portfolio.rate_limits (key,count,expires_at) VALUES ($1,1,now()+interval '15 minutes') ON CONFLICT (key) DO UPDATE SET count=CASE WHEN portfolio.rate_limits.expires_at<now() THEN 1 ELSE portfolio.rate_limits.count+1 END, expires_at=CASE WHEN portfolio.rate_limits.expires_at<now() THEN now()+interval '15 minutes' ELSE portfolio.rate_limits.expires_at END RETURNING count`,
    [key],
  );
  if (Number(result.rows[0].count) > limit)
    throw new CmsError(429, "Too many attempts. Please wait 15 minutes.");
}
export async function requireAdmin(db: Database, token?: string) {
  if (!token || !/^[a-f0-9]{64}$/.test(token))
    throw new CmsError(401, "Please sign in.");
  const r = await db.query(
    "SELECT token_hash FROM portfolio.sessions WHERE token_hash=$1 AND expires_at>now() AND credential_version=$2",
    [hash(token), hash(process.env.PORTFOLIO_ADMIN_HASH ?? "")],
  );
  if (!r.rows.length)
    throw new CmsError(401, "Your session has expired. Please sign in.");
}
export async function login(db: Database, password: string) {
  await throttle(db, "admin-login", 10);
  const configured = process.env.PORTFOLIO_ADMIN_HASH;
  if (!configured) throw new CmsError(503, "Admin login is not configured.");
  if (!verifyPassword(password, configured))
    throw new CmsError(401, "Invalid credentials.");
  await db.query("DELETE FROM portfolio.sessions WHERE expires_at<now()");
  const token = randomBytes(32).toString("hex");
  await db.query(
    "INSERT INTO portfolio.sessions VALUES ($1,now()+interval '8 hours',$2)",
    [hash(token), hash(configured)],
  );
  return token;
}
export async function boundedBody(request: Request, max = 100000) {
  const reader = request.body?.getReader();
  if (!reader) throw new CmsError(400, "Missing request body.");
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > max) throw new CmsError(413, "Request is too large.");
      chunks.push(value);
    }
  } finally {
    await reader.cancel();
  }
  return Buffer.concat(chunks);
}
