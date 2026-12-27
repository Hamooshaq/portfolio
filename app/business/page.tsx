import {CategoryPage} from '@/components/portfolio/category-page';
import {publishedProjects} from '@/lib/cms/public';
import {pageMetadata} from '@/lib/i18n/server';
export const dynamic='force-dynamic';
export function generateMetadata(){return pageMetadata('/business',{title:"Business Applications & Dashboards — Mohammad",description:"Booking, content management, agency operations and business reporting."},{title:"Aplikasi Bisnis & Dashboard — Mohammad",description:"Sistem booking, pengelolaan konten, operasional agensi, dan laporan bisnis."});}
export default async function Page(){return <CategoryPage category="business" projects={await publishedProjects()}/>;}
