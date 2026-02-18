export default function InfoSection() {
    return (
        <section className="w-full">
            {/* Banner */}
            <div className="bg-slate-50 border-y border-slate-100 py-6 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-bold text-slate-700">Digital education experience</h2>
                </div>
            </div>

            {/* Content Section */}
            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="flex flex-col lg:flex-row gap-16 items-start">
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold text-slate-800 mb-6">Your personal application portal</h3>
                        <div className="space-y-4 text-slate-600 leading-relaxed max-w-2xl">
                            <p>
                                We're so glad that you are going to apply to MyUni. MyUni is a top-ranking university globally, and is right in the centre of London so it will enrich you culturally as well as academically.
                            </p>
                            <p>
                                This application portal gives you everything you need to successfully apply in one place. We look forward to reading your application.
                            </p>
                        </div>
                    </div>
                    <div className="flex-1 w-full max-w-xl">
                        <img
                            src="/images/students.jpg"
                            alt="Students collaborating"
                            className="rounded-lg shadow-xl w-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
