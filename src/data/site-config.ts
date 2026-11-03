export type SocialIconName = 'linkedin' | 'github' | 'twitter';

type SiteConfig = {
    title: string;
    author: string;
    description: string;
    url: string;
    image: string;
    email: string;
    socials: { text: string; url: string; icon: SocialIconName }[];
    navItems: { text: string; url: string }[];
};

const siteConfig: SiteConfig = {
    title: 'BojanLukic.dev',
    author: 'Bojan Lukić',
    description: 'Bojan Lukić is a software/product engineer with a passion for building web applications.',
    url: 'https://bojanlukic.dev',
    email: 'bojanitlukic@gmail.com',
    image: '/images/logo.png',
    socials: [
        {
            text: 'LinkedIn',
            url: 'https://www.linkedin.com/in/bojanlukic/',
            icon: 'linkedin'
        },
        { text: 'GitHub', url: 'https://github.com/Lukicdev', icon: 'github' },
        { text: 'X / Twitter', url: 'https://x.com/BojanLukicDev', icon: 'twitter' }
    ],
    navItems: [
        { text: 'Home', url: '/' },
        { text: 'About', url: '/about' },
        // { text: 'Projects', url: '/projects' },
        { text: 'Blog', url: '/blog' }
    ]
};

export default siteConfig;
