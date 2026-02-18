import { Link } from "@tanstack/react-router";
import { MoveLeft } from "lucide-react";

interface PageTemplateProps {
    title: string;
    description?: string;
}

export default function PageTemplate({ title, description }: PageTemplateProps) {
    return (
        <main className="min-h-screen pt-10 pb-20">
            <div className="max-w-4xl mx-auto px-4">
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-slate-500 hover:text-myuni-red transition-colors mb-8 group"
                >
                    <MoveLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span>Back to Home</span>
                </Link>

                <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                    <div className="h-3 bg-myuni-red w-full" />

                    <div className="p-8 md:p-12">
                        <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
                            {title}
                        </h1>

                        <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                            <p>
                                {description || "This page is currently under development. We're working hard to bring you the best experience for " + title.toLowerCase() + "."}
                            </p>

                            <div className="py-10 border-y border-slate-50">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <div className="w-12 h-1.5 bg-myuni-red/20 rounded-full" />
                                        <h3 className="font-bold text-slate-800">Coming Soon</h3>
                                        <p className="text-sm">We are integrating our student portal systems to provide a seamless experience.</p>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="w-12 h-1.5 bg-sky-200 rounded-full" />
                                        <h3 className="font-bold text-slate-800">Support</h3>
                                        <p className="text-sm">If you need immediate assistance, please contact our support team.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-6">
                                <button className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-myuni-red transition-all transform hover:-translate-y-1 active:translate-y-0 shadow-lg shadow-slate-200">
                                    Notify Me When Ready
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="h-24 bg-slate-100 rounded-2xl animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
                    ))}
                </div>
            </div>
        </main>
    );
}
