import type { CollectionEntry } from 'astro:content';

export interface TagGroup {
    name: string;
    slug: string;
    posts: CollectionEntry<'blog'>[];
}

const DESCRIPTION_MAX = 160;

export function slugifyTag(text: string): string {
    return text
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w-]+/g, '')
        .replace(/--+/g, '-')
        .replace(/^-+/, '')
        .replace(/-+$/, '');
}

export function tagPath(slug: string): string {
    return `/tag/${slug}`;
}

/** Keep first spelling, drop blanks and tags that cannot form a URL. */
export function uniqueTags(tags: string[] | undefined): string[] {
    if (!tags) return [];

    const seen = new Set<string>();
    const result: string[] = [];

    for (const tag of tags) {
        const name = tag.trim();
        const slug = slugifyTag(name);
        if (!slug || seen.has(slug)) continue;
        seen.add(slug);
        result.push(name);
    }

    return result;
}

export function tagDescription(name: string): string {
    const full = `Articles by Bojan Lukić tagged ${name} — technology, programming, gaming, finances, and personal notes.`;
    if (full.length <= DESCRIPTION_MAX) return full;

    const short = `Articles by Bojan Lukić tagged ${name}.`;
    if (short.length <= DESCRIPTION_MAX) return short;

    return `${short.slice(0, DESCRIPTION_MAX - 1).trimEnd()}.`;
}

export function groupPostsByTag(posts: CollectionEntry<'blog'>[]): TagGroup[] {
    const map = new Map<string, TagGroup>();
    const sorted = [...posts].sort((a, b) => b.data.published.valueOf() - a.data.published.valueOf());

    for (const post of sorted) {
        for (const tag of uniqueTags(post.data.tags)) {
            const slug = slugifyTag(tag);
            const existing = map.get(slug);
            if (existing) {
                existing.posts.push(post);
            } else {
                map.set(slug, { name: tag, slug, posts: [post] });
            }
        }
    }

    return [...map.values()].sort((a, b) => a.name.localeCompare(b.name, 'en'));
}
