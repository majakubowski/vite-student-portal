import { useState, useRef, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Search, FileText, ArrowRight } from "lucide-react";
import { FAQ_ARTICLES, type FAQArticle } from "../data/faq-data";

export default function FaqInlineSearch() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<FAQArticle[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (query.trim().length > 1) {
            const filtered = FAQ_ARTICLES.filter(article =>
                article.title.toLowerCase().includes(query.toLowerCase()) ||
                article.snippet.toLowerCase().includes(query.toLowerCase())
            ).slice(0, 5); // Limit to 5 results
            setResults(filtered);
            setIsOpen(true);
        } else {
            setResults([]);
            setIsOpen(false);
        }
    }, [query]);

    // Close results when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div ref={containerRef} className="relative w-full">
            <div className="bg-[#F8F9FA] p-6 rounded-t border-x border-t border-[#E5E5E5]">
                <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Search className="w-4 h-4 text-myuni-red" />
                    What can we help you with?
                </h3>
                <div className="relative">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search for answers (e.g. payment, deadlines, visa)..."
                        className="w-full px-4 py-3 border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-myuni-red/20 focus:border-myuni-red bg-white"
                        onFocus={() => query.length > 1 && setIsOpen(true)}
                    />
                </div>
            </div>

            {/* Results Dropdown */}
            {isOpen && results.length > 0 && (
                <div className="absolute z-10 w-full bg-white border-x border-b border-[#E5E5E5] shadow-xl rounded-b -mt-1 overflow-hidden">
                    <div className="p-2 border-b border-slate-50 bg-slate-50/50">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2">
                            Suggested FAQ Articles
                        </span>
                    </div>
                    <div className="max-h-[300px] overflow-y-auto">
                        {results.map((article) => (
                            <Link
                                key={article.id}
                                to="/faqs/$faqId"
                                params={{ faqId: String(article.id) }}
                                className="flex items-start gap-3 p-4 hover:bg-slate-50 transition-colors group border-b border-slate-50 last:border-0"
                            >
                                <div className="mt-0.5">
                                    <FileText className="w-4 h-4 text-slate-400 group-hover:text-myuni-red transition-colors" />
                                </div>
                                <div className="flex-grow">
                                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-myuni-red transition-colors">
                                        {article.title}
                                    </h4>
                                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                                        {article.snippet}
                                    </p>
                                </div>
                                <ArrowRight className="w-4 h-4 text-slate-300 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all self-center" />
                            </Link>
                        ))}
                    </div>
                    <div className="p-3 bg-slate-50 border-t border-slate-100 flex justify-center">
                        <Link
                            to="/faqs"
                            className="text-xs font-bold text-myuni-red hover:underline flex items-center gap-1"
                        >
                            View all help topics
                        </Link>
                    </div>
                </div>
            )}

            {isOpen && results.length === 0 && (
                <div className="absolute z-10 w-full bg-white border-x border-b border-[#E5E5E5] shadow-xl rounded-b -mt-1 p-8 text-center">
                    <p className="text-sm text-slate-500 italic">No articles found matching "{query}"</p>
                    <Link to="/faqs" className="inline-block mt-4 text-xs font-bold text-myuni-red hover:underline">
                        Visit Help Center
                    </Link>
                </div>
            )}
        </div>
    );
}
