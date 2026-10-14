import siteConfig from '../../data/site-config';
import { ABOUT_PATH, SITE_URL } from './constants';
import { ids } from './ids';
import type { SchemaEntity } from './types';

const aboutUrl = `${SITE_URL}${ABOUT_PATH}`;

export function getPerson(): SchemaEntity {
    return {
        '@type': 'Person',
        '@id': ids.person,
        name: siteConfig.author,
        givenName: 'Bojan',
        familyName: 'Lukić',
        jobTitle: 'Software Developer',
        description: siteConfig.description,
        nationality: { '@id': ids.country('RS') },
        homeLocation: {
            '@type': 'Place',
            name: 'Novi Sad',
            address: {
                '@type': 'PostalAddress',
                addressLocality: 'Novi Sad',
                addressCountry: { '@id': ids.country('RS') }
            }
        },
        url: aboutUrl,
        email: 'mailto:bojanitlukic@gmail.com',
        knowsAbout: ['PHP, Laravel, WordPress, Astro, Typescript, React, Python, FastAPI'],
        sameAs: [aboutUrl, ...siteConfig.socials.map((social) => social.url).filter((url) => url.startsWith('http'))]
    };
}

export function getCountry(): SchemaEntity {
    return {
        '@type': 'Country',
        '@id': ids.country('RS'),
        name: 'Serbia'
    };
}
