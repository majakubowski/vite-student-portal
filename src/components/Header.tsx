import { useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import Logo from "./Logo";
import NavLink from "./NavLink";
import { NAV_ITEMS } from "./nav-data";
import { useAuth } from "../context/AuthContext";

export default function Header() {
    const location = useLocation();
    const pathname = location.pathname;
    const menuRef = useRef<HTMLInputElement>(null);
    const [isScrolled, setIsScrolled] = useState(false);
    const { isLoggedIn, login, logout } = useAuth();

    useEffect(() => {
        if (menuRef.current) {
            menuRef.current.checked = false;
        }
    }, [pathname]);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 400);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const filteredNavItems = NAV_ITEMS.filter(item => !item.isProtected || isLoggedIn);
    const mobileFilteredNavItems = filteredNavItems.filter((item) => item.name !== "Home");

    return (
        <>
            {/* Placeholder to prevent layout jump when header becomes fixed */}
            {isScrolled && <div className="h-16 w-full" />}

            <header
                className={`w-full z-[100] transition-all duration-300 ${isScrolled
                    ? "fixed top-0 left-0 bg-white/95 backdrop-blur-md shadow-lg animate-slide-down"
                    : "relative bg-white"
                    }`}
            >
                {/* Hidden Checkbox for Mobile Toggle */}
                <input type="checkbox" id="menu-toggle" ref={menuRef} className="peer hidden" />

                {/* Main Navigation */}
                <nav className="border-b border-myuni-border relative z-50">
                    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                        <div className="flex items-center">
                            <Logo />
                        </div>

                        {/* Mobile Quick Links */}
                        <div className="flex md:hidden items-center gap-4 ml-auto mr-2">
                            <NavLink to="/" variant="mobile-quick" isActive={pathname === "/"}>
                                Home
                            </NavLink>
                            {isLoggedIn ? (
                                <button
                                    onClick={logout}
                                    className="text-sm font-medium text-slate-600 border border-slate-200 px-3 py-1 rounded-md hover:border-myuni-red hover:text-myuni-red transition-colors"
                                >
                                    Sign out
                                </button>
                            ) : (
                                <button
                                    onClick={login}
                                    className="text-sm font-medium text-slate-600 border border-slate-200 px-3 py-1 rounded-md hover:border-myuni-red hover:text-myuni-red transition-colors"
                                >
                                    Sign in
                                </button>
                            )}
                        </div>

                        {/* Hamburger Icon (Mobile) */}
                        <label htmlFor="menu-toggle" className="p-2 md:hidden cursor-pointer hover:bg-slate-50 rounded select-none">
                            <Menu className="w-6 h-6 text-slate-600 peer-checked:hidden block" />
                            <X className="w-6 h-6 text-slate-600 peer-checked:block hidden border-2 border-transparent" />
                        </label>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-8 h-full">
                            {filteredNavItems.map((item) => {
                                const isActive = pathname === item.href;
                                const hasSubItems = item.subItems && item.subItems.length > 0;

                                if (hasSubItems) {
                                    const isParentActive = isActive || item.subItems?.some((s) => pathname === s.href);
                                    return (
                                        <div key={item.name} className="relative group flex items-center h-16">
                                            <button
                                                className={`flex items-center gap-1 text-sm font-medium py-5 border-b-2 transition-colors inline-flex ${isParentActive
                                                    ? "border-myuni-red text-slate-900"
                                                    : "border-transparent text-slate-600 group-hover:text-myuni-red"
                                                    }`}
                                            >
                                                {item.name} <ChevronDown className="w-3 h-3" />
                                            </button>
                                            <div className="absolute top-16 left-0 min-w-[180px] bg-white border border-slate-100 shadow-xl rounded-b-md py-2 z-50 hidden group-hover:block">
                                                {item.subItems?.map((sub) => {
                                                    const isSubActive = pathname === sub.href;
                                                    return (
                                                        <NavLink
                                                            key={sub.name}
                                                            to={sub.href}
                                                            variant="desktop-sub"
                                                            isActive={isSubActive}
                                                        >
                                                            {sub.name}
                                                        </NavLink>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    );
                                }

                                return (
                                    <NavLink
                                        key={item.name}
                                        to={item.href}
                                        variant="desktop"
                                        isActive={isActive}
                                    >
                                        {item.name}
                                    </NavLink>
                                );
                            })}
                            {isLoggedIn ? (
                                <button
                                    onClick={logout}
                                    className="text-sm font-medium text-slate-600 border border-slate-200 px-3 py-1 rounded-md hover:border-myuni-red hover:text-myuni-red transition-colors"
                                >
                                    Sign out
                                </button>
                            ) : (
                                <button
                                    onClick={login}
                                    className="text-sm font-medium text-slate-600 border border-slate-200 px-3 py-1 rounded-md hover:border-myuni-red hover:text-myuni-red transition-colors"
                                >
                                    Sign in
                                </button>
                            )}
                        </div>
                    </div>
                </nav>

                {/* Mobile Navigation (Menu) */}
                <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-myuni-border shadow-xl z-40 flex-col overflow-hidden transition-all duration-300 max-h-0 peer-checked:max-h-[500px] peer-checked:py-4 flex">
                    {mobileFilteredNavItems.map((item) => {
                        const isActive = pathname === item.href;
                        const hasSubItems = item.subItems && item.subItems.length > 0;

                        return (
                            <div key={item.name} className="px-4">
                                <NavLink to={item.href} variant="mobile" isActive={isActive}>
                                    {item.name}
                                </NavLink>
                                {hasSubItems && (
                                    <div className="pl-4 border-l-2 border-slate-100 ml-2 mb-2">
                                        {item.subItems?.map((sub) => {
                                            const isSubActive = pathname === sub.href;
                                            return (
                                                <NavLink
                                                    key={sub.name}
                                                    to={sub.href}
                                                    variant="mobile-sub"
                                                    isActive={isSubActive}
                                                >
                                                    {sub.name}
                                                </NavLink>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </header>
        </>
    );
}
