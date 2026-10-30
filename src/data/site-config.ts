type SiteConfig = {
    title: string;
    author: string;
    description: string;
    url: string;
    image: string;
    socials: { text: string; url: string; icon: string }[];
    navItems: { text: string; url: string }[];
};

const siteConfig: SiteConfig = {
    title: 'BojanLukic.dev',
    author: 'Bojan Lukić',
    description: 'Bojan Lukić is a software developer with a passion for building web applications.',
    url: 'https://bojanlukic.dev',
    image: '/images/logo.png',
    socials: [
        {
            text: 'LinkedIn',
            url: 'https://www.linkedin.com/in/bojanlukic/',
            icon: 'linkedin'
        },
        { text: 'GitHub', url: 'https://github.com/Lukicdev', icon: 'github' },
        { text: 'X / Twitter', url: 'https://x.com/BojanLukicDev', icon: 'x' },
        { text: 'Email', url: 'mailto:bojanitlukic@gmail.com', icon: 'email' }
    ],
    navItems: [
        { text: 'Home', url: '/' },
        { text: 'About', url: '/about' },
        // { text: 'Projects', url: '/projects' },
        { text: 'Blog', url: '/blog' }
    ]
};

export default siteConfig;
