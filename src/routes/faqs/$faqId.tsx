import { Link, createFileRoute } from '@tanstack/react-router'
import {
    MoveLeft,
    Clock,
    User,
    ThumbsUp,
    ThumbsDown,
    Share2,
    Printer,
    MessageCircle,
    Info
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQ_ARTICLES } from "@/data/faq-data";

export const Route = createFileRoute('/faqs/$faqId')({
    component: FAQArticlePage,
})

export function FAQArticlePage() {
    const { faqId } = Route.useParams();

    // Find article or use a default one for dummy purposes
    const article = FAQ_ARTICLES.find(f => f.id === Number(faqId)) || FAQ_ARTICLES[0];

    return (
        <main className="min-h-screen bg-white pt-10 pb-20">
            <div className="max-w-4xl mx-auto px-4">
                {/* Breadcrumbs */}
                <Breadcrumbs
                    items={[
                        { label: "Home", to: "/" },
                        { label: "FAQs", to: "/faqs" },
                        { label: article.title }
                    ]}
                    className="mb-8"
                />

                <Link
                    to="/faqs"
                    className="inline-flex items-center gap-2 text-slate-500 hover:text-myuni-red transition-colors mb-12 group"
                >
                    <MoveLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span>Back to FAQ List</span>
                </Link>

                <article>
                    <header className="mb-10">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-xs font-bold uppercase tracking-widest bg-myuni-red/10 text-myuni-red px-3 py-1 rounded-full">
                                {article.category}
                            </span>
                            <div className="flex items-center gap-1 text-sm text-slate-400">
                                <Clock className="w-4 h-4" />
                                Updated {article.date}
                            </div>
                        </div>

                        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 tracking-tight leading-tight">
                            {article.title}
                        </h1>

                        <div className="flex flex-wrap items-center justify-between gap-6 py-8 border-y border-slate-100">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center">
                                    <User className="w-6 h-6 text-slate-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900">{article.author}</p>
                                    <p className="text-xs text-slate-500">Expert Contributor</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <button className="p-2.5 text-slate-400 hover:text-myuni-red hover:bg-red-50 rounded-xl transition-all" title="Share">
                                    <Share2 className="w-5 h-5" />
                                </button>
                                <button className="p-2.5 text-slate-400 hover:text-myuni-red hover:bg-red-50 rounded-xl transition-all" title="Print">
                                    <Printer className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </header>

                    {/* Article Content */}
                    <div
                        className="prose prose-slate prose-lg max-w-none 
                        prose-headings:text-slate-900 prose-headings:font-black 
                        prose-p:text-slate-600 prose-p:leading-relaxed
                        prose-li:text-slate-600
                        prose-strong:text-slate-900 prose-strong:font-bold
                        prose-h3:mt-10 prose-h3:mb-4
                        "
                        dangerouslySetInnerHTML={{ __html: article.content || "" }}
                    />

                    {/* Feedback Section */}
                    <div className="mt-16 pt-10 border-t border-slate-100 italic text-slate-400 text-sm">
                        Total views: {article.views}
                    </div>
                </article>

                <section className="mt-12 bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-100">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Was this article helpful?</h3>
                            <p className="text-slate-500">Your feedback helps us improve our support content.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="flex items-center gap-2 bg-white border border-slate-200 px-6 py-3 rounded-2xl font-bold hover:border-myuni-red hover:text-myuni-red transition-all shadow-sm">
                                <ThumbsUp className="w-5 h-5" />
                                Yes
                            </button>
                            <button className="flex items-center gap-2 bg-white border border-slate-200 px-6 py-3 rounded-2xl font-bold hover:border-slate-400 transition-all shadow-sm">
                                <ThumbsDown className="w-5 h-5" />
                                No
                            </button>
                        </div>
                    </div>
                </section>

                <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-slate-900 text-white rounded-3xl p-8 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
                            <MessageCircle className="w-16 h-16" />
                        </div>
                        <h4 className="text-xl font-bold mb-2">Need more help?</h4>
                        <p className="text-slate-400 mb-6 text-sm">Talk to one of our admissions specialists today.</p>
                        <button className="bg-myuni-red text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-red-700 transition-colors">
                            Start Live Chat
                        </button>
                    </div>
                    <div className="bg-slate-50 rounded-3xl p-8 flex items-center justify-center text-center border border-slate-100">
                        <div>
                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                                <Info className="w-6 h-6 text-slate-400" />
                            </div>
                            <h4 className="font-bold text-slate-900 mb-1">Related Articles</h4>
                            <Link to="/faqs" className="text-myuni-red font-bold text-sm hover:underline">
                                Browse all FAQs
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
