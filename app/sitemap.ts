import type {MetadataRoute} from 'next';
import {publishedProjects} from '@/lib/cms/public';
import {primaryOrigin,localePath} from '@/lib/i18n/shared';
export const dynamic='force-dynamic';
export default async function sitemap():Promise<MetadataRoute.Sitemap>{const paths=['/work','/','/full-stack','/business','/ai','/services','/resume',...(await publishedProjects()).map(p=>`/work/${p.slug}`)];return paths.flatMap(path=>(['en','id'] as const).map(locale=>({url:primaryOrigin+localePath(path,locale),alternates:{languages:{en:primaryOrigin+path,id:primaryOrigin+localePath(path,'id')}}})));}
