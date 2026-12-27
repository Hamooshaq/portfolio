import {ResumePage} from '@/components/portfolio/resume-page';
import {publishedProjects, approvedResumeUrls} from '@/lib/cms/public';
import {pageMetadata} from '@/lib/i18n/server';
export function generateMetadata(){return pageMetadata('/resume',{title:'Resume — Mohammad, Full-Stack Developer',description:'Software projects, technical capabilities, business experience and education.'},{title:'CV — Mohammad, Full-Stack Developer',description:'Proyek perangkat lunak, kemampuan teknis, pengalaman bisnis, dan pendidikan Mohammad.'});}
export default async function Page(){return <ResumePage projects={await publishedProjects()} cvUrls={await approvedResumeUrls()}/>;}
