import type { APIRoute } from 'astro';
import { SITE_URL } from '../utils/schema/constants';
import { aggregateBlogPosts, aggregatePages } from '../utils/schema/aggregator';

export const GET: APIRoute = async ({ url }) => {
    const baseUrl = import.meta.env.DEV ? `${url.protocol}//${url.host}` : SITE_URL;
    const [posts, pages] = await Promise.all([aggregateBlogPosts(), aggregatePages()]);

    const entries = [
        { loc: `${baseUrl}/schema/post.json`, lastmod: posts.lastModified, count: posts.count },
        { loc: `${baseUrl}/schema/page.json`, lastmod: pages.lastModified, count: pages.count }
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
    .map(
        (entry) => `  <url contentType="structuredData/schema.org">
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod.toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>`
    )
    .join('\n')}
</urlset>`;

    return new Response(xml, {
        headers: {
            'Content-Type': 'application/xml',
            'Cache-Control': 'max-age=300'
        }
    });
};
