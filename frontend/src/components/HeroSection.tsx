"use client";

export default function HeroSection() {
    const scrollToBooking = () => {
        const el = document.getElementById("booking-section");
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center text-center px-4"
            style={{ backgroundImage: "url('/resort-hero.jpg')", backgroundSize: "cover", backgroundPosition: "center"}}
        >
            <div className="absolute inset-0 bg-black/60" />
            <div className="relative z-10 max-w-3xl space-y-6">
                <h1 className="text-4xl md:text-7xl font-semibold tracking-tight">
                    Wayanad Resort
                </h1>
                <p className="text-lg md:text-xl text-slate-200">
                    Escape the ordinary and discover your perfect getaway surrounded by nature.
                </p>
                <button onClick={scrollToBooking} className="mt-4 px-6 py-3 rounded-lg  bg-emerald-500/60 hover:bg-emerald-600 transition font-medium">
                    Book Now
                </button>
            </div>
        </section>
    );
}
