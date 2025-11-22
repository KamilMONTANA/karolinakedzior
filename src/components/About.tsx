"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const el = sectionRef.current;

        gsap.fromTo(
            ".about-content",
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: el,
                    start: "top 80%",
                },
            }
        );
    }, []);

    return (
        <section id="about" className="py-24 bg-white relative overflow-hidden" ref={sectionRef}>
            {/* Top Gradient Fade */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent z-0" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Left Column: Bio */}
                    <div className="relative about-content order-2 md:order-1">
                        <div className="absolute -top-20 -left-20 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -z-10" />

                        <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-8 leading-tight">
                            Jestem <span className="text-primary">Karolina Kędzior</span>,<br />
                            pedagog z pasją.
                        </h2>

                        <div className="prose prose-lg text-gray-600 mb-8">
                            <p>
                                Wierzę, że każde dziecko ma w sobie potencjał, który czeka na odkrycie.
                                Jako pedagog specjalny i terapeuta, tworzę przestrzeń, w której dzieci
                                czują się bezpieczne, zrozumiane i gotowe do pokonywania własnych barier.
                            </p>
                            <p>
                                Specjalizuję się w pracy z dziećmi z zespołami genetycznymi,
                                spektrum autyzmu oraz niepełnosprawnościami sprzężonymi.
                                Moim celem nie jest tylko "terapia", ale budowanie relacji,
                                która jest kluczem do każdego postępu.
                            </p>
                        </div>

                        <div className="flex gap-8">
                            <div className="flex flex-col">
                                <span className="text-3xl font-bold text-secondary">10+</span>
                                <span className="text-sm text-gray-500">Lat doświadczenia</span>
                            </div>
                            <div className="w-px h-12 bg-gray-200"></div>
                            <div className="flex flex-col">
                                <span className="text-3xl font-bold text-primary">50+</span>
                                <span className="text-sm text-gray-500">Wspartych rodzin</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Visual Features */}
                    <div className="space-y-6 about-content order-1 md:order-2">
                        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex items-start gap-4 transform hover:-translate-y-1 transition-all duration-300">
                            <div className="bg-primary/10 p-3 rounded-xl text-primary shrink-0">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-foreground mb-1">Doświadczenie</h4>
                                <p className="text-gray-500 text-sm">Praktyka w czołowych placówkach terapeutycznych i edukacyjnych.</p>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex items-start gap-4 transform hover:-translate-y-1 transition-all duration-300">
                            <div className="bg-secondary/10 p-3 rounded-xl text-secondary shrink-0">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-foreground mb-1">Ciągły rozwój</h4>
                                <p className="text-gray-500 text-sm">Regularne szkolenia i kursy, by pomagać jeszcze skuteczniej.</p>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex items-start gap-4 transform hover:-translate-y-1 transition-all duration-300">
                            <div className="bg-highlight/10 p-3 rounded-xl text-highlight shrink-0">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-foreground mb-1">Empatia</h4>
                                <p className="text-gray-500 text-sm">Indywidualne podejście pełne zrozumienia dla potrzeb dziecka.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-0" />
        </section>
    );
}
