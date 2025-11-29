export default function ServicesSection() {
    const services = [
        {
            title: "Accommodation",
            desc: "Cozy rooms and luxury suites with scenic views.",
            icon: "🏡",
            gradient: "from-amber-500 to-orange-600"
        },
        {
            title: "Adventure Activities",
            desc: "Trekking, kayaking, zip-lining and more outdoor fun.",
            icon: "⛰️",
            gradient: "from-emerald-500 to-teal-600"
        },
        {
            title: "Wellness & Spa",
            desc: "Relaxing spa treatments and yoga sessions.",
            icon: "🧘",
            gradient: "from-purple-500 to-pink-600"
        }
    ];

    return (
        <section className="py-20 bg-slate-950 px-4" id="services">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-linear-to-r from-white to-slate-300 bg-clip-text text-transparent">
                        Our Services
                    </h2>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                        Experience the perfect blend of comfort, adventure, and relaxation
                    </p>
                </div>
                <div className="grid gap-8 md:grid-cols-3">
                    {services.map((s, i) => (
                        <div key={s.title}  style={{ animationDelay: `${i * 100}ms` }}
                            className="group relative rounded-2xl border border-slate-700/50 bg-linear-to-br from-slate-800/50 to-slate-900/50 p-8 hover:border-slate-600 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-slate-900/50"
                        >
                            <div className={`absolute inset-0 rounded-2xl bg-linear-to-br ${s.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                            <div className={`relative mb-6 w-16 h-16 rounded-xl bg-linear-to-br ${s.gradient} flex items-center justify-center text-3xl transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                                {s.icon}
                            </div>
                            <h3 className="relative text-2xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-linear-to-r group-hover:bg-clip-text group-hover:from-white group-hover:to-slate-300 transition-all duration-300">
                                {s.title}
                            </h3>
                            <p className="relative text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
                                {s.desc}
                            </p>
                            <div className={`absolute bottom-0 left-0 h-1 bg-linear-to-r ${s.gradient} w-0 group-hover:w-full transition-all duration-500 rounded-b-2xl`}></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}