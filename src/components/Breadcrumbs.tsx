import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export type BreadcrumbItem = {
    label: string;
    to?: string;
};

interface BreadcrumbsProps {
    items: BreadcrumbItem[];
    className?: string;
}

export function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
    return (
        <nav className={`flex items-center gap-2 text-sm ${className}`}>
            {items.map((item, index) => {
                const isLast = index === items.length - 1;

                return (
                    <div key={index} className="flex items-center gap-2">
                        {item.to && !isLast ? (
                            <Link
                                to={item.to}
                                className="text-slate-500 hover:text-myuni-red transition-colors underline hover:no-underline"
                            >
                                {item.label}
                            </Link>
                        ) : (
                            <span className={`${isLast ? "text-slate-900 font-bold" : "text-slate-500"}`}>
                                {item.label}
                            </span>
                        )}
                        {!isLast && (
                            <ChevronRight className="w-4 h-4 text-slate-300" />
                        )}
                    </div>
                );
            })}
        </nav>
    );
}
