export interface NavItem {
    name: string;
    href: string;
    subItems?: NavItem[];
    isProtected?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
    { name: "Home", href: "/" },
    {
        name: "My applications",
        href: "/my-applications",
        isProtected: true,
        subItems: [
            { name: "Programmes", href: "/my-applications/programmes" },
            { name: "Scholarships", href: "/my-applications/scholarships" },
        ],
    },
    { name: "FAQs", href: "/faqs" },
    { name: "My tasks", href: "/my-tasks", isProtected: true },
    { name: "My enquiries", href: "/my-enquiries", isProtected: true },
    { name: "My appointments", href: "/my-appointments", isProtected: true },
];
