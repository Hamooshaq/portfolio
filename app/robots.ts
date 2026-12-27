import type {MetadataRoute} from 'next';
import { primaryOrigin } from '@/lib/i18n/shared';
import { isPreviewDeployment } from '@/lib/cms/deployment';
export default function robots():MetadataRoute.Robots{return {rules:isPreviewDeployment()?{userAgent:'*',disallow:'/'}:{userAgent:'*',allow:'/',disallow:['/dashboard','/api/cms','/id/dashboard','/id/api']},sitemap:primaryOrigin+'/sitemap.xml'};}
