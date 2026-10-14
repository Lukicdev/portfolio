import { SITE_URL } from './constants';

const site = SITE_URL.replace(/\/+$/, '');

export const ids = {
    person: `${site}/about#/schema.org/Person`,
    website: `${site}/#/schema.org/WebSite`,
    navigation: `${site}/#site-navigation`,
    country: (code: string) => `${site}/#/schema.org/Country/${code.toLowerCase()}`,
    webPage: (url: string) => url,
    breadcrumb: (url: string) => `${url}#breadcrumb`,
    article: (url: string) => `${url}#article`,
    primaryImage: (url: string) => `${url}#primaryimage`
};
