import type { APIRoute } from 'astro';
import { aggregateBlogPosts } from '../../utils/schema/aggregator';

export const GET: APIRoute = async () => {
    const { entities } = await aggregateBlogPosts();

    return new Response(JSON.stringify({ '@context': 'https://schema.org', '@graph': entities }, null, 2), {
        headers: {
            'Content-Type': 'application/ld+json',
            'Cache-Control': 'max-age=300'
        }
    });
};
