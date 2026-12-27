export type Image = {
    src: string;
    alt?: string;
    caption?: string;
};

export type Link = {
    text: string;
    href: string;
};

export type Hero = {
    title?: string;
    text?: string;
    image?: Image;
    actions?: Link[];
};

export type SiteConfig = {
    website: string;
    logo?: Image;
    title: string;
    subtitle?: string;
    description: string;
    image?: Image;
    headerNavLinks?: Link[];
    footerNavLinks?: Link[];
    socialLinks?: Link[];
    hero?: Hero;
    postsPerPage?: number;
    projectsPerPage?: number;
};

const siteConfig: SiteConfig = {
    website: 'https://Jhoannsulca.github.io',
    title: 'Jhoann Amilcar Sulca Quispe',
    subtitle: 'Desarrollador y QA',
    description: 'Portfolio de Jhoann Sulca, desarrollador y QA. Aplicaciones web y móviles con Java, Next.js, Angular y Flutter.',
    image: {
        src: '/compartir.jpg',
        alt: 'Jhoann Sulca, desarrollador y QA'
    },
    // Cuando publiques tu primer artículo en src/content/blog, agrega { text: 'Blog', href: '/blog' }
    headerNavLinks: [
        {
            text: 'Inicio',
            href: '/'
        },
        {
            text: 'Proyectos',
            href: '/projects'
        },
        {
            text: 'Acerca de',
            href: '/about'
        },
        {
            text: 'Contacto',
            href: '/contact'
        }
    ],
    socialLinks: [
        {
            text: 'GitHub',
            href: 'https://github.com/Jhoannsulca'
        },
        {
            text: 'LinkedIn',
            href: 'https://www.linkedin.com/in/jhoannsulca/'
        },
        {
            text: 'Facebook',
            href: 'https://www.facebook.com/Wadafa.shit/'
        }
    ],
    hero: {
        title: 'Desarrollo y pruebo aplicaciones web y móviles',
        text: 'Soy **Jhoann Sulca**, desarrollador y QA con 2 años de experiencia. Trabajo con Java, Next.js, Angular y Flutter.',
        image: {
            src: '/heroJhoann.jpg',
            alt: 'Jhoann Sulca frente a un edificio de vidrio'
        },
        actions: [
            {
                text: 'Ver proyectos',
                href: '/projects'
            },
            {
                text: 'Contacto',
                href: '/contact'
            }
        ]
    },
    postsPerPage: 8,
    projectsPerPage: 8
};

export default siteConfig;
