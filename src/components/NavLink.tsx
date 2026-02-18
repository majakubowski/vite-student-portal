import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

type NavLinkVariant =
    | "desktop"
    | "desktop-sub"
    | "mobile"
    | "mobile-sub"
    | "mobile-quick"
    | "button";

interface NavLinkProps {
    to: string;
    children: ReactNode;
    isActive?: boolean;
    variant: NavLinkVariant;
    className?: string;
}

export default function NavLink({
    to,
    children,
    isActive = false,
    variant,
    className = ""
}: NavLinkProps) {
    const baseStyles = "transition-colors";

    const variantStyles = {
        desktop: `text-sm font-medium py-5 border-b-2 ${isActive
            ? "border-myuni-red text-slate-900"
            : "border-transparent text-slate-600 hover:text-myuni-red"
            }`,
        "desktop-sub": `block px-4 py-2 text-sm ${isActive
            ? "bg-slate-50 text-myuni-red font-semibold border-l-4 border-myuni-red"
            : "text-slate-600 hover:bg-slate-50 hover:text-myuni-red"
            }`,
        mobile: `block py-3 text-base font-medium ${isActive ? "text-myuni-red" : "text-slate-600 hover:text-myuni-red"
            }`,
        "mobile-sub": `block py-2 text-sm ${isActive
            ? "text-myuni-red font-semibold"
            : "text-slate-500 hover:text-myuni-red"
            }`,
        "mobile-quick": `text-sm font-medium px-2 py-1 ${isActive ? "text-myuni-red" : "text-slate-600 hover:text-myuni-red"
            }`,
        button: "text-sm font-medium text-slate-600 border border-slate-200 px-3 py-1 rounded-md hover:border-myuni-red hover:text-myuni-red",
    };

    const finalClassName = `${baseStyles} ${variantStyles[variant]} ${className}`.trim();

    return (
        <Link to={to} className={finalClassName}>
            {children}
        </Link>
    );
}
