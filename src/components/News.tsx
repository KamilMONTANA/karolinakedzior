"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar, ArrowRight } from "lucide-react";
import Image from "next/image";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const newsItems = [
    {
        id: 1,
        date: "05 Lut 2024",
        title: "Nowa flota 100 kajaków już w bazie!",
        excerpt: "Nasza baza w Wolicy wzbogaciła się o profesjonalny, nowoczesny sprzęt. Dzięki niemu 'Profilaktyka w Kajaku' będzie jeszcze bezpieczniejsza i dostępna dla większej grupy uczestników.",
        category: "Z życia Fundacji",
        image: "/nowe-kajaki.jpeg"
    },
    {
        id: 2,
        date: "28 Sty 2024",
        title: "Szkolimy się dla Was: Warszawa i Wrocław",
        excerpt: "Nieustannie podnosimy kompetencje. Nasza kadra wróciła z intensywnych warsztatów terapeutycznych, przywożąc nowe metody pracy do Akademii Mocy.",
        category: "Rozwój Kadry",
        image: "/wroclaw.jpeg"
    },
    {
        id: 3,
        date: "15 Sty 2024",
        title: "Startuje Akademia Mocy – ruszają zapisy",
        excerpt: "Zapraszamy do naszego autorskiego programu łączącego TZA z nauką samodzielności. Pomagamy zamieniać złość w siłę i budować zdrowe relacje.",
        category: "Programy",
        image: "/hero.png" // Fallback to hero.png as a placeholder for the 3rd card to match the visual style
    }
];

export default function News() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        gsap.set(".news-card", {
            opacity: 0,
            y: 40
        });

        const ctx = gsap.context(() => {
            gsap.to(".news-card", {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 85%",
                    markers: false
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="news"
            ref={sectionRef}
            className="py-20 lg:py-32 bg-white"
        >
            <div className="container mx-auto px-6">

                <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 lg:mb-16 gap-6 news-card opacity-0 translate-y-10">
                    <div className="max-w-xl text-center md:text-left">
                        <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                            Z życia <span className="text-primary italic">Fundacji</span>
                        </h2>
                        <p className="text-gray-600 text-base lg:text-lg">
                            Śledź nasze postępy, nowe inwestycje i rozwój kadry.
                        </p>
                    </div>
                    <a href="#" className="hidden md:flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                        Zobacz wszystkie wpisy <ArrowRight className="w-5 h-5" />
                    </a>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                    {newsItems.map((item) => (
                        <article
                            key={item.id}
                            className="news-card group flex flex-col bg-white rounded-2xl lg:rounded-3xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl hover:border-blue-100 transition-all duration-300 opacity-0 translate-y-10"
                        >
                            {/* Image Container */}
                            <div className="h-48 lg:h-56 relative overflow-hidden group-hover:opacity-90 transition-opacity">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] lg:text-xs font-bold uppercase tracking-wide text-gray-800 rounded-full shadow-sm">
                                    {item.category}
                                </span>
                            </div>

                            <div className="p-6 lg:p-8 flex-1 flex flex-col">
                                <div className="flex items-center gap-2 text-gray-400 text-xs lg:text-sm font-medium mb-3">
                                    <Calendar className="w-4 h-4" />
                                    {item.date}
                                </div>
                                <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 text-sm lg:text-base leading-relaxed mb-6 line-clamp-3 font-medium">
                                    {item.excerpt}
                                </p>

                                <div className="mt-auto">
                                    <span className="inline-flex items-center text-sm font-bold text-gray-900 group-hover:text-primary transition-colors">
                                        Czytaj więcej
                                    </span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden news-card opacity-0 translate-y-10">
                    <a href="#" className="inline-flex items-center gap-2 text-primary font-semibold">
                        Zobacz wszystkie wpisy <ArrowRight className="w-5 h-5" />
                    </a>
                </div>
            </div>
        </section>
    );
}
