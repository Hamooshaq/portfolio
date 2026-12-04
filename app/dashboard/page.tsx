import { cookies } from "next/headers";
import { database } from "@/lib/cms/database";
import { requireAdmin, cookieName } from "@/lib/cms/security";
import { Dashboard } from "@/components/portfolio/dashboard";
import "./dashboard.css";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Portfolio management",
  robots: { index: false, follow: false },
};
export default async function Page() {
  let authenticated = false;
  try {
    await requireAdmin(database(), (await cookies()).get(cookieName)?.value);
    authenticated = true;
  } catch {}
  return <Dashboard authenticated={authenticated} />;
}
