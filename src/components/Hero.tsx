import { Search } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Calculate effect values based on scroll with safer boundaries
    const scale = 1.1 + scrollY * 0.0003;
    const translateY = scrollY * 0.15; // More subtle parallax
    const blur = Math.min(10, scrollY * 0.05);
    const opacity = Math.max(0, 1 - scrollY / 800);

    return (
        <section className="relative w-full h-[500px] overflow-hidden bg-slate-900">
            {/* Background Image Layer synchronized with scroll */}
            <div
                className="absolute inset-0 bg-cover bg-center will-change-transform"
                style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.2)), url('/images/hero.jpg')`,
                    transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                    filter: `blur(${blur}px)`,
                    opacity: opacity
                }}
            ></div>

            <div
                className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-center gap-6 transition-transform duration-75"
                style={{ transform: `translateY(-${scrollY * 0.15}px)` }}
            >
                <div className="text-white">
                    <h1 className="text-4xl font-bold tracking-tight">MyUni</h1>
                    <p className="text-5xl font-extrabold mt-2">Student Admissions Portal</p>
                </div>

                <div className="relative max-w-2xl w-full">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-4 border border-transparent rounded bg-white shadow-lg focus:outline-none focus:ring-2 focus:ring-myuni-red text-slate-900 placeholder-slate-500"
                        placeholder="Search FAQs"
                    />
                </div>
            </div>
        </section>
    );
}
