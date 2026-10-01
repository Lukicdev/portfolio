type SiteConfig = {
    title: string;
    description: string;
    url: string;
    image: string;
    socials: { text: string; url: string; icon: string }[];
    navItems: { text: string; url: string }[];
};

const siteConfig: SiteConfig = {
    title: 'Bojan Lukic - Software Developer',
    description: 'Bojan Lukic is a software developer with a passion for building web applications.',
    url: 'https://blukic.com',
    image: '/images/logo.png',
    socials: [
        {
            text: 'LinkedIn',
            url: 'https://www.linkedin.com/in/bojanlukic/',
            icon: 'linkedin'
        },
        { text: 'GitHub', url: 'https://github.com/bojanlukic', icon: 'github' },
        { text: 'Email', url: 'mailto:bojanlukic@gmail.com', icon: 'email' }
    ],
    navItems: [
        { text: 'Home', url: '/' },
        { text: 'About', url: '/about' },
        { text: 'Projects', url: '/projects' },
        { text: 'Contact', url: '/contact' },
        { text: 'Blog', url: '/blog' }
    ]
};

export default siteConfig;
