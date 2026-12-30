import type {MetadataRoute} from 'next';
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',allow:'/',disallow:['/product-previews/']},sitemap:'https://gamadynamics.com.au/sitemap.xml'};}
