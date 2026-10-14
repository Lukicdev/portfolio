import siteConfig from '../../data/site-config';

export const SITE_URL = siteConfig.url.replace(/\/$/, '');

export const BLOG_PATH = '/blog';
export const ABOUT_PATH = '/about';
export const BLOG_ID = `${SITE_URL}${BLOG_PATH}#blog`;

export const ABOUT_TITLE = 'About';
export const ABOUT_DESCRIPTION = "I'm a software engineer based in Serbia, Novi Sad where I spend most of my time building software for the web.";

export const BLOG_TITLE = 'Blog';
export const BLOG_DESCRIPTION =
    'Notes and reading reflections on topics I find interesting — mostly technology, programming, gaming, finances, and some personal stuff.';

/**
 * Absolute production URL for a site path. The homepage keeps its slash;
 * every other path is canonical without one.
 */
export function canonicalUrl(pathname: string): string {
    if (/^https?:\/\//.test(pathname)) return pathname;

    const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
    if (path === '/') return `${SITE_URL}/`;
    return `${SITE_URL}${path.replace(/\/$/, '')}`;
}
