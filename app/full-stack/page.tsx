import {CategoryPage} from '@/components/portfolio/category-page';
import {publishedProjects} from '@/lib/cms/public';
import {pageMetadata} from '@/lib/i18n/server';
export const dynamic='force-dynamic';
export function generateMetadata(){return pageMetadata('/full-stack',{title:"Full-Stack Developer & Next.js Projects — Mohammad",description:"Websites, APIs and database-backed software projects."},{title:"Pengembangan Web & Full-Stack — Mohammad",description:"Proyek website, API, dan aplikasi berbasis database."});}
export default async function Page(){return <CategoryPage category="full-stack" projects={await publishedProjects()}/>;}
