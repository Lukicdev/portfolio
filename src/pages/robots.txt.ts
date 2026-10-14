import type { APIRoute } from 'astro';
import { SITE_URL } from '../utils/schema/constants';

export const GET: APIRoute = ({ url }) => {
    const siteUrl = import.meta.env.DEV ? `${url.protocol}//${url.host}` : SITE_URL;

    return new Response(
        `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap-index.xml
Schemamap: ${siteUrl}/schemamap.xml
`,
        { headers: { 'Content-Type': 'text/plain' } }
    );
};
