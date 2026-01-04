import { NAV_ITEMS, QUICK_LINKS, NOTICE_DATA, CALENDAR_DATA } from '@/lib/constants';

export default function Home() {
    return (
        <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-white">
            {/* Header */}
            <header className="border-b sticky top-0 bg-white/80 backdrop-blur-md z-50">
                <div className="container mx-auto px-4 h-16 flex justify-between items-center">
                    <div className="text-xl font-bold text-slate-900 tracking-tight">공주고등학교</div>
                    <nav className="hidden md:block">
                        <ul className="flex gap-8">
                            {NAV_ITEMS.map((item) => (
                                <li key={item.title} className="group cursor-pointer">
                                    <div className="text-base font-medium text-slate-700 group-hover:text-blue-900 transition-colors">
                                        {item.title}
                                    </div>
                                    <div className="text-xs text-slate-400 text-center uppercase tracking-wider group-hover:text-blue-600 transition-colors">
                                        {item.subtitle}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </header>

            <main className="flex-1">
                {/* Hero */}
                <section className="bg-slate-900 text-white py-32 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/50 to-slate-900/50"></div>
                    <div className="container mx-auto px-4 relative z-10">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
                            자율형 공립고 2.0,<br className="md:hidden" /> 공주고등학교
                        </h1>
                        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                            미래를 선도하는 창의융합형 인재 육성, 전통과 혁신이 공존하는 배움의 전당
                        </p>
                    </div>
                </section>

                {/* Quick Links */}
                <section className="bg-slate-50 py-16">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                            {QUICK_LINKS.map((link) => (
                                <div
                                    key={link.title}
                                    className="bg-white p-8 rounded-xl shadow-sm border border-slate-100/50 text-center hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer group"
                                >
                                    <div className="mb-4 text-slate-900 text-sm font-bold bg-slate-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                                        [ICON]
                                    </div>
                                    <div className="font-semibold text-slate-700 group-hover:text-blue-900">{link.title}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Widgets: Notices & Calendar */}
                <section className="py-20">
                    <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16">
                        {/* Notices */}
                        <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
                            <h2 className="text-2xl font-bold mb-8 flex items-center justify-between">
                                <span className="relative">
                                    공지사항
                                    <span className="absolute -bottom-2 left-0 w-full h-1 bg-blue-600/30 rounded-full"></span>
                                </span>
                                <span className="text-sm font-medium text-slate-400 hover:text-blue-600 cursor-pointer transition-colors">더보기 +</span>
                            </h2>
                            <ul className="space-y-4">
                                {NOTICE_DATA.map((notice) => (
                                    <li key={notice.id} className="group cursor-pointer">
                                        <div className="flex justify-between items-center py-3 border-b border-slate-50 group-hover:bg-slate-50/50 transition-colors px-2 rounded-lg">
                                            <div className="flex-1 min-w-0 mr-4">
                                                <span className="inline-block px-2 py-0.5 text-xs font-medium bg-slate-100 text-slate-600 rounded mr-2 mb-1">
                                                    {notice.category}
                                                </span>
                                                <div className="truncate text-slate-700 group-hover:text-blue-800 transition-colors">
                                                    {notice.title}
                                                </div>
                                            </div>
                                            <span className="text-sm text-slate-400 whitespace-nowrap">{notice.date}</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Calendar */}
                        <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
                            <h2 className="text-2xl font-bold mb-8 flex items-center justify-between">
                                <span className="relative">
                                    학사일정
                                    <span className="absolute -bottom-2 left-0 w-full h-1 bg-emerald-600/30 rounded-full"></span>
                                </span>
                                <span className="text-sm font-medium text-slate-400 hover:text-emerald-600 cursor-pointer transition-colors">더보기 +</span>
                            </h2>
                            <div className="space-y-4">
                                {CALENDAR_DATA.map((event) => (
                                    <div key={event.id} className="flex items-center p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer border-l-4 border-slate-900">
                                        <div className="mr-6 text-center min-w-[4rem]">
                                            <div className="text-xs text-slate-500 uppercase tracking-wider font-bold">
                                                {event.date.split('-')[1]}월
                                            </div>
                                            <div className="text-xl font-bold text-slate-900">
                                                {event.date.split('-')[2]}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-800 mb-1">{event.title}</div>
                                            <div className="text-xs text-slate-500 uppercase tracking-wide px-2 py-0.5 bg-white rounded inline-block border border-slate-200">
                                                {event.type}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="bg-slate-900 text-slate-400 py-12">
                <div className="container mx-auto px-4 text-center">
                    <p className="text-sm">© 2024 Gongju High School. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
