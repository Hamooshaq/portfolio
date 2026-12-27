import { PortfolioHome } from "@/components/portfolio-home";
import { publishedProjects } from "@/lib/cms/public";
export const dynamic = "force-dynamic";
export default async function Home() {
  return <PortfolioHome projects={await publishedProjects()} />;
}

export { homeMetadata as generateMetadata } from "@/lib/i18n/home-metadata";
