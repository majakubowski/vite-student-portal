import { Link } from "@tanstack/react-router";
import { FAQ_ARTICLES } from "@/data/faq-data";

export default function TrendingFAQs() {
    // Get top 6 articles (they already have ids 1-6 with images)
    const trendingItems = FAQ_ARTICLES.slice(0, 6);

    return (
        <div className="bg-slate-50 p-4 md:p-6 rounded-lg border border-slate-100">
            <h2 className="text-lg md:text-xl font-bold mb-4 md:mb-6 text-slate-800">Trending FAQs</h2>
            <div className="space-y-4 md:space-y-6">
                {trendingItems.map((item) => (
                    <Link
                        key={item.id}
                        to="/faqs/$faqId"
                        params={{ faqId: item.id }}
                        className="flex gap-3 md:gap-4 group"
                    >
                        <div className="relative w-14 h-14 md:w-16 md:h-16 flex-shrink-0">
                            <img
                                src={item.image || "/images/students.jpg"}
                                alt={item.title}
                                className="rounded object-cover w-full h-full"
                            />
                        </div>
                        <div className="flex flex-col justify-center">
                            <h3 className="text-sm font-semibold text-slate-700 group-hover:text-myuni-red leading-snug">
                                {item.title}
                            </h3>
                            <p className="text-xs text-slate-400 mt-1">{item.views}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
