import siteConfig from '../../data/site-config';
import { slugifyTag, tagPath } from '../tags';
import { ABOUT_PATH, BLOG_DESCRIPTION, BLOG_ID, BLOG_PATH, canonicalUrl, SITE_URL } from './constants';
import { ids } from './ids';
import { getCountry, getPerson } from './person-data';
import type { SchemaEntity, SchemaPageContext, SchemaPageType } from './types';

export type { SchemaPageContext, SchemaPageType } from './types';

const IN_LANGUAGE = 'en-US';

interface BreadcrumbItem {
    name: string;
    url: string;
    id?: string;
}

function ref(id: string): SchemaEntity {
    return { '@id': id };
}

function iso(date: Date | undefined): string | undefined {
    return date?.toISOString();
}

function readAction(url: string): SchemaEntity {
    return {
        '@type': 'ReadAction',
        target: [url]
    };
}

function buildWebSite(): SchemaEntity {
    return {
        '@type': 'WebSite',
        '@id': ids.website,
        url: `${SITE_URL}/`,
        name: siteConfig.title,
        description: siteConfig.description,
        publisher: ref(ids.person),
        copyrightHolder: ref(ids.person),
        inLanguage: IN_LANGUAGE,
        hasPart: [ref(ids.navigation), ref(BLOG_ID)]
    };
}

function buildBlog(): SchemaEntity {
    return {
        '@type': 'Blog',
        '@id': BLOG_ID,
        name: 'Blog',
        description: BLOG_DESCRIPTION,
        url: `${SITE_URL}${BLOG_PATH}`,
        isPartOf: ref(ids.website),
        publisher: ref(ids.person),
        inLanguage: IN_LANGUAGE,
        publishingPrinciples: `${SITE_URL}${ABOUT_PATH}`
    };
}

function buildNavigation(): SchemaEntity {
    return {
        '@type': 'SiteNavigationElement',
        '@id': ids.navigation,
        name: 'Main navigation',
        isPartOf: ref(ids.website),
        hasPart: siteConfig.navItems.map((item) => ({
            '@type': 'SiteNavigationElement',
            name: item.text,
            url: item.url === '/' ? `${SITE_URL}/` : `${SITE_URL}${item.url}`
        }))
    };
}

function buildBreadcrumbItems(ctx: SchemaPageContext): BreadcrumbItem[] {
    const home: BreadcrumbItem = { name: 'Home', url: `${SITE_URL}/` };
    const blog: BreadcrumbItem = { name: 'Blog', url: `${SITE_URL}${BLOG_PATH}`, id: BLOG_ID };

    switch (ctx.pageType) {
        case 'homepage':
            return [home];
        case 'blogListing':
            return [home, { name: 'Blog', url: ctx.canonicalUrl, id: BLOG_ID }];
        case 'tag': {
            const name = ctx.tagName ?? ctx.tags?.[0] ?? 'Tag';
            return [home, blog, { name, url: ctx.canonicalUrl }];
        }
        case 'blogPost': {
            const items: BreadcrumbItem[] = [home, blog];
            const primaryTag = ctx.tags?.[0];
            if (primaryTag) {
                items.push({
                    name: primaryTag,
                    url: canonicalUrl(tagPath(slugifyTag(primaryTag)))
                });
            }
            items.push({ name: ctx.title, url: ctx.canonicalUrl });
            return items;
        }
        case 'about':
        case 'page':
        default:
            return [home, { name: ctx.title, url: ctx.canonicalUrl }];
    }
}

function buildBreadcrumbList(ctx: SchemaPageContext): SchemaEntity {
    const items = buildBreadcrumbItems(ctx);
    const lastIndex = items.length - 1;

    return {
        '@type': 'BreadcrumbList',
        '@id': ids.breadcrumb(ctx.canonicalUrl),
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.id ? ref(item.id) : index === lastIndex ? ref(ids.webPage(item.url)) : item.url
        }))
    };
}

function webPageType(pageType: SchemaPageType): 'ProfilePage' | 'CollectionPage' | 'WebPage' {
    switch (pageType) {
        case 'about':
            return 'ProfilePage';
        case 'homepage':
        case 'blogListing':
        case 'tag':
            return 'CollectionPage';
        case 'blogPost':
        case 'page':
        default:
            return 'WebPage';
    }
}

function buildWebPage(ctx: SchemaPageContext): SchemaEntity {
    const page: SchemaEntity = {
        '@type': webPageType(ctx.pageType),
        '@id': ids.webPage(ctx.canonicalUrl),
        url: ctx.canonicalUrl,
        name: ctx.title,
        isPartOf: ref(ids.website),
        breadcrumb: ref(ids.breadcrumb(ctx.canonicalUrl)),
        inLanguage: IN_LANGUAGE,
        potentialAction: [readAction(ctx.canonicalUrl)],
        copyrightHolder: ref(ids.person)
    };

    const published = iso(ctx.publishDate);
    const modified = iso(ctx.updatedDate);
    if (published) page.datePublished = published;
    if (modified) page.dateModified = modified;
    if (ctx.publishDate) page.copyrightYear = ctx.publishDate.getUTCFullYear();
    if (ctx.pageType === 'blogPost' && ctx.featureImageUrl) {
        page.primaryImageOfPage = ref(ids.primaryImage(ctx.canonicalUrl));
    }
    if (ctx.pageType === 'about' || ctx.pageType === 'homepage') {
        page.about = ref(ids.person);
    }

    return page;
}

function buildArticle(ctx: SchemaPageContext): SchemaEntity {
    if (!ctx.publishDate) {
        throw new Error('buildArticle: blogPost context requires publishDate');
    }

    const article: SchemaEntity = {
        '@type': 'BlogPosting',
        '@id': ids.article(ctx.canonicalUrl),
        isPartOf: [ref(ids.webPage(ctx.canonicalUrl)), ref(BLOG_ID)],
        author: { name: siteConfig.author, '@id': ids.person },
        headline: ctx.title,
        description: ctx.description,
        mainEntityOfPage: ref(ids.webPage(ctx.canonicalUrl)),
        publisher: ref(ids.person),
        inLanguage: IN_LANGUAGE,
        datePublished: ctx.publishDate.toISOString(),
        copyrightHolder: ref(ids.person),
        copyrightYear: ctx.publishDate.getUTCFullYear()
    };

    const modified = iso(ctx.updatedDate);
    if (modified) article.dateModified = modified;
    if (ctx.featureImageUrl) article.image = ref(ids.primaryImage(ctx.canonicalUrl));
    if (ctx.wordCount !== undefined) article.wordCount = ctx.wordCount;
    if (ctx.tags?.length) {
        article.keywords = ctx.tags.join(', ');
        article.articleSection = ctx.tags[0];
    }

    return article;
}

function buildPrimaryImage(ctx: SchemaPageContext): SchemaEntity {
    if (!ctx.featureImageUrl) {
        throw new Error('buildPrimaryImage: featureImageUrl is required');
    }

    return {
        '@type': 'ImageObject',
        '@id': ids.primaryImage(ctx.canonicalUrl),
        url: ctx.featureImageUrl,
        contentUrl: ctx.featureImageUrl,
        inLanguage: IN_LANGUAGE
    };
}

function deduplicateByGraphId(entities: SchemaEntity[]): SchemaEntity[] {
    const seen = new Set<string>();
    const result: SchemaEntity[] = [];

    for (const entity of entities) {
        const id = entity['@id'];
        if (typeof id === 'string') {
            if (seen.has(id)) continue;
            seen.add(id);
        }
        result.push(entity);
    }

    return result;
}

function collectReferences(value: unknown, refs: Set<string>) {
    if (value === null || typeof value !== 'object') return;

    if (Array.isArray(value)) {
        for (const item of value) collectReferences(item, refs);
        return;
    }

    const obj = value as SchemaEntity;
    if (typeof obj['@id'] === 'string' && obj['@type'] === undefined) {
        refs.add(obj['@id']);
        return;
    }

    for (const nested of Object.values(obj)) collectReferences(nested, refs);
}

function warnOnDanglingReferences(graph: SchemaEntity[]) {
    const entityIds = new Set(graph.flatMap((entity) => (typeof entity['@id'] === 'string' ? [entity['@id']] : [])));

    for (const entity of graph) {
        const refs = new Set<string>();
        for (const [key, value] of Object.entries(entity)) {
            if (key === '@id') continue;
            collectReferences(value, refs);
        }

        for (const id of refs) {
            if (!entityIds.has(id)) {
                console.warn(`[schema] Dangling reference in ${String(entity['@type'])}: { "@id": "${id}" } does not match any entity in the graph.`);
            }
        }
    }
}

/**
 * schema.org `@graph` for one page: the site, the person, navigation,
 * the blog, and the page itself. Shared nodes keep stable `@id`s so the
 * aggregated endpoints can deduplicate them.
 */
export function buildSchemaGraph(ctx: SchemaPageContext): SchemaEntity {
    const pieces: SchemaEntity[] = [buildWebSite(), getPerson(), buildBreadcrumbList(ctx), buildNavigation(), buildBlog(), getCountry(), buildWebPage(ctx)];

    if (ctx.pageType === 'blogPost') {
        pieces.push(buildArticle(ctx));
        if (ctx.featureImageUrl) pieces.push(buildPrimaryImage(ctx));
    }

    const graph = deduplicateByGraphId(pieces);
    warnOnDanglingReferences(graph);

    return {
        '@context': 'https://schema.org',
        '@graph': graph
    };
}

export { deduplicateByGraphId };
