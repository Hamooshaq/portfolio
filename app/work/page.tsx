import { publishedProjects } from "@/lib/cms/public";
import { pageMetadata } from "@/lib/i18n/server";
import { WorkPage } from "@/components/portfolio/work-page";
export const dynamic = "force-dynamic";
export function generateMetadata() {
  return pageMetadata(
    "/work",
    {
      title: "Projects — Mohammad",
      description:
        "Explore web applications, business websites and AI projects by Mohammad.",
    },
    {
      title: "Proyek — Mohammad",
      description:
        "Jelajahi aplikasi web, website bisnis, dan proyek AI karya Mohammad.",
    },
  );
}
export default async function Page() {
  return <WorkPage projects={await publishedProjects()} />;
}
