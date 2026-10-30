import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import siteConfig from '../data/site-config';
import { ABOUT_DESCRIPTION, ABOUT_TITLE, BLOG_DESCRIPTION, BLOG_PATH, BLOG_TITLE, SITE_URL } from '../utils/schema/constants';
import { groupPostsByTag, tagDescription, tagPath } from '../utils/tags';

interface LlmsLink {
    title: string;
    url: string;
    description?: string;
}

function escapeLinkTitle(title: string): string {
    return title.replace(/\[/g, '\\[').replace(/\]/g, '\\]');
}

function oneLine(value: string): string {
    return value.replace(/\s+/g, ' ').trim();
}

function pageUrl(origin: string, pathname: string): string {
    if (pathname === '/') return `${origin}/`;
    return `${origin}${pathname.replace(/\/$/, '')}`;
}

function renderSection(name: string, links: LlmsLink[]): string | undefined {
    if (links.length === 0) return undefined;

    const items = links.map((link) => {
        const label = escapeLinkTitle(oneLine(link.title) || link.url);
        const line = `- [${label}](${link.url})`;
        const description = link.description ? oneLine(link.description) : '';
        return description ? `${line}: ${description}` : line;
    });

    return [`## ${name}`, items.join('\n')].join('\n\n');
}

export const GET: APIRoute = async ({ url }: { url: { protocol: string; host: string } }) => {
    const origin = import.meta.env.DEV ? `${url.protocol}//${url.host}` : SITE_URL;
    const posts = (await getCollection('blog')).sort((a, b) => b.data.published.valueOf() - a.data.published.valueOf());

    const pages: LlmsLink[] = [
        { title: 'Home', url: pageUrl(origin, '/'), description: siteConfig.description },
        { title: ABOUT_TITLE, url: pageUrl(origin, '/about'), description: ABOUT_DESCRIPTION },
        { title: BLOG_TITLE, url: pageUrl(origin, BLOG_PATH), description: BLOG_DESCRIPTION }
    ];

    const postLinks: LlmsLink[] = posts.map((post) => ({
        title: post.data.title,
        url: pageUrl(origin, `${BLOG_PATH}/${post.id}`),
        description: post.data.description
    }));

    const tagLinks: LlmsLink[] = groupPostsByTag(posts).map((tag) => ({
        title: tag.name,
        url: pageUrl(origin, tagPath(tag.slug)),
        description: tagDescription(tag.name)
    }));

    const optional: LlmsLink[] = [
        { title: 'RSS', url: pageUrl(origin, '/rss.xml') },
        { title: 'Sitemap', url: pageUrl(origin, '/sitemap-index.xml') },
        { title: 'Schema map', url: pageUrl(origin, '/schemamap.xml') },
        { title: 'Blog post schema', url: pageUrl(origin, '/schema/post.json') },
        { title: 'Page schema', url: pageUrl(origin, '/schema/page.json') }
    ];

    const body = [
        `# ${siteConfig.title}`,
        `> ${oneLine(siteConfig.description)}`,
        renderSection('Pages', pages),
        renderSection('Posts', postLinks),
        renderSection('Tags', tagLinks),
        renderSection('Optional', optional)
    ]
        .filter(Boolean)
        .join('\n\n');

    return new Response(`${body}\n`, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8'
        }
    });
};
