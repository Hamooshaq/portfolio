import {CategoryPage} from '@/components/portfolio/category-page';
import {publishedProjects} from '@/lib/cms/public';
import {pageMetadata} from '@/lib/i18n/server';
export const dynamic='force-dynamic';
export function generateMetadata(){return pageMetadata('/ai',{title:"AI Integration, RAG & Machine Learning — Mohammad",description:"Document assistants, computer vision and forecasting demonstrations."},{title:"Integrasi AI, RAG & Machine Learning — Mohammad",description:"Demo asisten dokumen, computer vision, dan forecasting."});}
export default async function Page(){return <CategoryPage category="ai" projects={await publishedProjects()}/>;}
