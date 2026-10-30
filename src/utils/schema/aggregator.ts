import { execFileSync } from 'node:child_process';
import { getCollection } from 'astro:content';
import siteConfig from '../../data/site-config';
import { groupPostsByTag, tagDescription, tagPath, uniqueTags } from '../tags';
import { ABOUT_DESCRIPTION, ABOUT_TITLE, BLOG_DESCRIPTION, BLOG_PATH, BLOG_TITLE, canonicalUrl } from './constants';
import { buildSchemaGraph, deduplicateByGraphId } from './index';
import type { SchemaEntity, SchemaPageContext } from './types';

const ARTICLE_BODY_MAX_LENGTH = 10000;

const STATIC_PAGES: SchemaPageContext[] = [
    {
        pageType: 'homepage',
        canonicalUrl: canonicalUrl('/'),
        title: siteConfig.title,
        description: siteConfig.description
    },
    {
        pageType: 'about',
        canonicalUrl: canonicalUrl('/about'),
        title: ABOUT_TITLE,
        description: ABOUT_DESCRIPTION
    },
    {
        pageType: 'blogListing',
        canonicalUrl: canonicalUrl('/blog'),
        title: BLOG_TITLE,
        description: BLOG_DESCRIPTION
    }
];

export interface AggregatedSchema {
    entities: SchemaEntity[];
    lastModified: Date;
    count: number;
}

function stripMarkdown(md: string): string {
    return md
        .replace(/^---[\s\S]*?---\n*/m, '')
        .replace(/!\[.*?\]\(.*?\)/g, '')
        .replace(/\[([^\]]*)\]\(.*?\)/g, '$1')
        .replace(/#{1,6}\s+/g, '')
        .replace(/[*_~`>]/g, '')
        .replace(/\n{2,}/g, '\n')
        .trim();
}

function truncateBody(body: string): string {
    const plain = stripMarkdown(body);
    if (plain.length <= ARTICLE_BODY_MAX_LENGTH) return plain;
    return plain.slice(0, ARTICLE_BODY_MAX_LENGTH).replace(/\s+\S*$/, '') + '…';
}

function graphOf(schema: SchemaEntity): SchemaEntity[] {
    return schema['@graph'] as SchemaEntity[];
}

function gitLastModified(paths: string[]): Date {
    let latest = new Date(0);

    for (const path of paths) {
        try {
            const iso = execFileSync('git', ['log', '-1', '--format=%cI', '--', path], {
                cwd: process.cwd(),
                encoding: 'utf8'
            }).trim();
            if (!iso) continue;
            const date = new Date(iso);
            if (date > latest) latest = date;
        } catch {
            // Shallow clones and non-git contexts keep the epoch fallback.
        }
    }

    return latest;
}

export async function aggregateBlogPosts(): Promise<AggregatedSchema> {
    const posts = await getCollection('blog');
    const allEntities: SchemaEntity[] = [];
    let lastModified = new Date(0);

    for (const post of posts) {
        const ctx: SchemaPageContext = {
            pageType: 'blogPost',
            canonicalUrl: canonicalUrl(`${BLOG_PATH}/${post.id}`),
            title: post.data.title,
            description: post.data.description,
            publishDate: post.data.published,
            updatedDate: post.data.updated,
            featureImageUrl: post.data.imageSrc ? canonicalUrl(post.data.imageSrc) : undefined,
            wordCount: (post.body ?? '').split(/\s+/).length,
            tags: uniqueTags(post.data.tags)
        };

        const graph = graphOf(buildSchemaGraph(ctx));
        if (post.body) {
            for (const entity of graph) {
                if (entity['@type'] === 'BlogPosting') entity.articleBody = truncateBody(post.body);
            }
        }

        allEntities.push(...graph);

        const postDate = post.data.updated ?? post.data.published;
        if (postDate > lastModified) lastModified = postDate;
    }

    return {
        entities: deduplicateByGraphId(allEntities),
        lastModified,
        count: posts.length
    };
}

export async function aggregatePages(): Promise<AggregatedSchema> {
    const posts = await getCollection('blog');
    const tagPages: SchemaPageContext[] = groupPostsByTag(posts).map((tag) => ({
        pageType: 'tag',
        canonicalUrl: canonicalUrl(tagPath(tag.slug)),
        title: tag.name,
        description: tagDescription(tag.name),
        tagName: tag.name
    }));
    const pages = [...STATIC_PAGES, ...tagPages];

    let lastModified = gitLastModified(['src/pages/index.astro', 'src/pages/about.astro', 'src/pages/blog/index.astro', 'src/pages/tag/[slug].astro']);
    for (const post of posts) {
        if (!uniqueTags(post.data.tags).length) continue;
        const postDate = post.data.updated ?? post.data.published;
        if (postDate > lastModified) lastModified = postDate;
    }

    return {
        entities: deduplicateByGraphId(pages.flatMap((ctx) => graphOf(buildSchemaGraph(ctx)))),
        lastModified,
        count: pages.length
    };
}
