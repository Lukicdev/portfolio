import rss from '@astrojs/rss';
import { getCollection, render } from 'astro:content';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import sanitizeHtml from 'sanitize-html';
import siteConfig from '../data/site-config';
import { uniqueTags } from '../utils/tags';

export async function GET(context) {
    const posts = (await getCollection('blog')).sort((a, b) => b.data.published.valueOf() - a.data.published.valueOf());
    const container = await AstroContainer.create();

    const items = await Promise.all(
        posts.map(async (post) => {
            const { Content } = await render(post);
            const html = await container.renderToString(Content);
            const sanitized = sanitizeHtml(html, {
                allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img'])
            });

            const tags = uniqueTags(post.data.tags);

            return {
                title: post.data.title,
                description: post.data.description,
                pubDate: post.data.published,
                link: `/blog/${post.id}`,
                content: sanitized,
                ...(tags.length ? { categories: tags } : {})
            };
        })
    );

    return rss({
        title: siteConfig.title,
        description: siteConfig.description,
        site: context.site,
        xmlns: {
            atom: 'http://www.w3.org/2005/Atom'
        },
        items,
        customData: [
            `<language>en-us</language>`,
            `<atom:link href="${new URL('/rss.xml', context.site)}" rel="self" type="application/rss+xml" />`,
            `<managingEditor>${siteConfig.author}</managingEditor>`,
            `<webMaster>${siteConfig.author}</webMaster>`
        ].join('')
    });
}
