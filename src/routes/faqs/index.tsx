import { useState } from "react";
import { Link, createFileRoute } from '@tanstack/react-router';
import {
    MoveLeft,
    Search,
    BookOpen,
    Clock,
    User,
    HelpCircle,
    MessageCircle,
    FileText,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQ_ARTICLES } from "@/data/faq-data";

export const Route = createFileRoute('/faqs/')({
    component: FAQPage,
})

const getCategoryIcon = (category: string) => {
    switch (category) {
        case "Admissions":
            return <User className="w-4 h-4" />;
        case "Applications":
            return <FileText className="w-4 h-4" />;
        case "Student Life":
            return <BookOpen className="w-4 h-4" />;
        case "Finance & Fees":
            return <Clock className="w-4 h-4" />;
        case "Support Services":
            return <HelpCircle className="w-4 h-4" />;
        default:
            return <HelpCircle className="w-4 h-4" />;
    }
};

export function FAQPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");

    const categoriesWithCounts = Array.from(
        new Set(FAQ_ARTICLES.map((a) => a.category))
    ).map((cat) => ({
        name: cat,
        count: FAQ_ARTICLES.filter((a) => a.category === cat).length,
    }));

    const filteredFaqs = FAQ_ARTICLES.filter((faq) => {
        const matchesSearch =
            faq.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.snippet.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory =
            activeCategory === "All" || faq.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <main className="min-h-screen bg-slate-50/50 pt-10 pb-20">
            <div className="max-w-7xl mx-auto px-4">
                <Breadcrumbs
                    items={[
                        { label: "Home", to: "/" },
                        { label: "FAQs" },
                    ]}
                    className="mb-8"
                />
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div className="space-y-4">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 text-slate-500 hover:text-myuni-red transition-colors group"
                        >
                            <MoveLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            <span>Back to Home</span>
                        </Link>
                        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                            Help Center & <span className="text-myuni-red">FAQs</span>
                        </h1>
                        <p className="text-lg text-slate-600 max-w-2xl">
                            Search our knowledge base for answers to common questions about
                            admissions, student life, and the application process.
                        </p>
                    </div>

                    <div className="relative w-full md:w-[400px]">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-slate-400" />
                        </div>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search topics, questions..."
                            className="block w-full pl-12 pr-4 py-4 border border-slate-200 rounded-2xl bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-myuni-red/20 focus:border-myuni-red transition-all"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <aside className="lg:col-span-3 space-y-6">
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                            <h3 className="font-bold text-slate-900 mb-4 px-2">Categories</h3>
                            <nav className="space-y-1">
                                <button
                                    onClick={() => setActiveCategory("All")}
                                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${activeCategory === "All"
                                        ? "bg-slate-900 text-white font-semibold"
                                        : "text-slate-600 hover:bg-slate-50"
                                        }`}
                                >
                                    <span>All Articles</span>
                                    <span
                                        className={`text-xs px-2 py-1 rounded-lg ${activeCategory === "All" ? "bg-white/20" : "bg-slate-100"
                                            }`}
                                    >
                                        {FAQ_ARTICLES.length}
                                    </span>
                                </button>
                                {categoriesWithCounts.map((cat) => (
                                    <button
                                        key={cat.name}
                                        onClick={() => setActiveCategory(cat.name)}
                                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${activeCategory === cat.name
                                            ? "bg-slate-900 text-white font-semibold"
                                            : "text-slate-600 hover:bg-slate-50"
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <span
                                                className={
                                                    activeCategory === cat.name
                                                        ? "text-white"
                                                        : "text-slate-400"
                                                }
                                            >
                                                {getCategoryIcon(cat.name)}
                                            </span>
                                            <span>{cat.name}</span>
                                        </div>
                                        <span
                                            className={`text-xs px-2 py-1 rounded-lg ${activeCategory === cat.name
                                                ? "bg-white/20"
                                                : "bg-slate-100"
                                                }`}
                                        >
                                            {cat.count}
                                        </span>
                                    </button>
                                ))}
                            </nav>
                        </div>

                        <div className="bg-myuni-red rounded-2xl p-6 text-white shadow-lg shadow-myuni-red/20 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                                <MessageCircle className="w-16 h-16" />
                            </div>
                            <h3 className="font-bold text-lg mb-2 relative z-10">
                                Can't find an answer?
                            </h3>
                            <p className="text-sm text-red-50 mb-6 relative z-10">
                                Our support team is available 24/7 to help you with your journey.
                            </p>
                            <Link
                                to="/my-enquiries"
                                className="inline-block bg-white text-myuni-red px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-100 transition-colors relative z-10"
                            >
                                Contact Support
                            </Link>
                        </div>
                    </aside>

                    <div className="lg:col-span-9 space-y-6">
                        {filteredFaqs.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {filteredFaqs.map((faq) => (
                                    <Link
                                        key={faq.id}
                                        to="/faqs/$faqId"
                                        params={{ faqId: faq.id.toString() }}
                                        className="bg-white border border-slate-100 p-6 rounded-2xl hover:shadow-md transition-all group flex flex-col h-full"
                                    >
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 px-2 py-1 rounded">
                                                {faq.category}
                                            </span>
                                            <div className="flex items-center gap-1 text-[10px] text-slate-400">
                                                <Clock className="w-3 h-3" />
                                                {faq.date}
                                            </div>
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-myuni-red transition-colors mb-3 leading-tight">
                                            {faq.title}
                                        </h3>
                                        <p className="text-slate-600 text-sm mb-6 flex-grow line-clamp-3">
                                            {faq.snippet}
                                        </p>
                                        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center">
                                                    <User className="w-3 h-3 text-slate-500" />
                                                </div>
                                                <span className="text-xs font-medium text-slate-500">
                                                    {faq.author}
                                                </span>
                                            </div>
                                            <span className="text-xs text-slate-400">{faq.views}</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white rounded-2xl p-20 text-center border border-dashed border-slate-200">
                                <div className="mx-auto w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                                    <Search className="w-8 h-8 text-slate-300" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">
                                    No results found
                                </h3>
                                <p className="text-slate-500">
                                    We couldn't find any articles matching your search criteria.
                                </p>
                                <button
                                    onClick={() => {
                                        setSearchQuery("");
                                        setActiveCategory("All");
                                    }}
                                    className="mt-6 text-myuni-red font-bold hover:underline"
                                >
                                    Clear all filters
                                </button>
                            </div>
                        )}

                        <div className="bg-white rounded-2xl p-8 border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-myuni-red/5 rounded-2xl flex items-center justify-center">
                                    <HelpCircle className="w-6 h-6 text-myuni-red" />
                                </div>
                                {` `}
                                <div>
                                    <h4 className="font-bold text-slate-900">Still have questions?</h4>
                                    <p className="text-sm text-slate-500">
                                        Request a callback or start a live chat.
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <button className="px-6 py-2.5 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                                    Request Callback
                                </button>
                                <button className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors">
                                    Live Chat
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
