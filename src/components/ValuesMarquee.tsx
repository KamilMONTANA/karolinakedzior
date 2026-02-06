export default function ValuesMarquee() {
    const values = [
        "PSYCHOLOGIA",
        "SPORT",
        "NATURA",
        "ROZWÓJ",
        "WSPARCIE",
        "PRZYGODA",
        "TZA",
        "EMOCJE",
        "WSPÓŁPRACA",
    ];

    return (
        <div className="w-full bg-primary text-white py-3 overflow-hidden relative z-20 border-y border-white/10 shadow-lg rotate-1 -my-4 origin-left scale-105">
            <div className="flex gap-8 whitespace-nowrap animate-scroll">
                {[...values, ...values, ...values, ...values].map((value, index) => (
                    <div key={index} className="flex items-center gap-8">
                        <span className="text-lg md:text-xl font-bold tracking-widest opacity-90">
                            {value}
                        </span>
                        <span className="w-2 h-2 bg-secondary rounded-full" />
                    </div>
                ))}
            </div>
        </div>
    );
}
