"use client";

const testimonials = [
    {
        name: "Anna Kowalska",
        role: "Mama 5-letniego Jasia",
        text: "Pani Karolina to cudowna osoba! Jaś uwielbia zajęcia i zrobił ogromne postępy w komunikacji. Polecam z całego serca.",
        avatar: "A",
        stars: 5
    },
    {
        name: "Piotr Nowak",
        role: "Tata Zosi",
        text: "Profesjonalizm i empatia na najwyższym poziomie. Córka w końcu otworzyła się na rówieśników dzięki treningom TUS.",
        avatar: "P",
        stars: 5
    },
    {
        name: "Magdalena Wiśniewska",
        role: "Mama Antka",
        text: "Indywidualne podejście, które widać na każdym kroku. Antek czuje się tu bezpiecznie i chętnie wraca na każde zajęcia.",
        avatar: "M",
        stars: 5
    },
    {
        name: "Katarzyna Zielińska",
        role: "Mama Mai",
        text: "Warsztaty sensoryczne to strzał w dziesiątkę! Maja jest zachwycona, a we widzimy, jak bardzo się rozwija.",
        avatar: "K",
        stars: 5
    },
    {
        name: "Tomasz Wójcik",
        role: "Tata Kuby",
        text: "Dziękujemy za wsparcie i cenne wskazówki. Dzięki Pani Karolinie lepiej rozumiemy potrzeby naszego syna.",
        avatar: "T",
        stars: 5
    }
];

const StarIcon = () => (
    <svg className="w-4 h-4 text-secondary fill-current" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

export default function Testimonials() {
    return (
        <section className="py-24 bg-background overflow-hidden relative">
            <div className="container mx-auto px-6 mb-16 relative z-10 text-center">
                <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                    Głos <span className="text-primary italic">Rodziców</span>
                </h2>
                <p className="text-gray-700 text-base lg:text-lg leading-relaxed max-w-xl mx-auto font-medium">
                    Zaufanie to fundament naszej pracy. Zobacz, jak oceniani są nasi specjaliści.
                </p>
            </div>

            <div className="relative">
                {/* Gradient overlays for smooth fade effect on edges */}
                <div className="absolute top-0 left-0 w-24 md:w-48 h-full bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
                <div className="absolute top-0 right-0 w-24 md:w-48 h-full bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

                {/* Container with w-max to fit content exactly */}
                <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">

                    {/* First Set of Cards */}
                    <div className="flex gap-8 px-4">
                        {testimonials.map((item, index) => (
                            <div
                                key={`t1-${index}`}
                                className="w-[400px] flex-shrink-0 bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 relative group"
                            >
                                <div className="absolute top-4 right-6 text-6xl text-primary/5 font-serif leading-none select-none">"</div>

                                <div className="flex gap-1 mb-4">
                                    {[...Array(item.stars)].map((_, i) => (
                                        <StarIcon key={i} />
                                    ))}
                                </div>

                                <p className="text-gray-600 leading-relaxed mb-6 relative z-10">
                                    {item.text}
                                </p>

                                <div className="flex items-center gap-4 pt-4 border-t border-gray-50">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                                        {item.avatar}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-foreground text-sm">{item.name}</h4>
                                        <p className="text-xs text-gray-400">{item.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Second Set of Cards (Duplicate) */}
                    <div className="flex gap-8 px-4">
                        {testimonials.map((item, index) => (
                            <div
                                key={`t2-${index}`}
                                className="w-[400px] flex-shrink-0 bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 relative group"
                            >
                                <div className="absolute top-4 right-6 text-6xl text-primary/5 font-serif leading-none select-none">"</div>

                                <div className="flex gap-1 mb-4">
                                    {[...Array(item.stars)].map((_, i) => (
                                        <StarIcon key={i} />
                                    ))}
                                </div>

                                <p className="text-gray-600 leading-relaxed mb-6 relative z-10">
                                    {item.text}
                                </p>

                                <div className="flex items-center gap-4 pt-4 border-t border-gray-50">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                                        {item.avatar}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-foreground text-sm">{item.name}</h4>
                                        <p className="text-xs text-gray-400">{item.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
