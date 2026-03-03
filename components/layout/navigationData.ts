export interface NavigationSubItem {
    title: string;
    description?: string;
    href?: string;
}

export interface NavigationSection {
    title: string;
    items: NavigationSubItem[];
}

export interface NavigationItem {
    label: string;
    key: string;
    megaMenu?: boolean;
    sections?: NavigationSection[];
}

export const navigation: NavigationItem[] = [
    {
        label: "What we do",
        key: "services",
        megaMenu: true,
        sections: [
            {
                title: "Strategy & Transformation",
                items: [
                    {
                        title: "AI Consulting and Transformation",
                        description:
                            "Harness the power of artificial intelligence to transform business operations",
                    },
                    {
                        title: "Enterprise System Modernization",
                        description:
                            "Transform legacy systems into modern, scalable architectures",
                    },
                    {
                        title: "Digital Customer Experience",
                        description:
                            "Design exceptional user experiences that delight customers",
                    },
                ],
            },
            {
                title: "Capabilities",
                items: [
                    { title: "Application Development", href: "/services/application-development" },
                    { title: "Software Development", href: "/services/software-development" },
                    { title: "UI/UX Design", href: "/services/ui-ux-design" },
                    { title: "SaaS Development", href: "/services/saas-development" },
                    { title: "MVP Development", href: "/services/mvp-development" },
                    { title: "Software Testing", href: "/services/software-testing" },
                ],
            },
            {
                title: "Engineering",
                items: [
                    { title: "Web Development" },
                    { title: "Mobile App Development" },
                    { title: "Progressive Web App (PWA) Development" },
                    { title: "Microservices Development" },
                    { title: "API Development" },
                    { title: "Software Product Development" },
                    { title: "E-commerce Website Development" },
                ],
            },
            {
                title: "Marketing",
                items: [
                    { title: "SEO Services" },
                    { title: "Digital Marketing" },
                ],
            },
        ],
    },
    { label: "Engineering", key: "engineering" },
    { label: "Industries", key: "industries" },
    { label: "Resources", key: "resources" },
    { label: "About", key: "about" },
];