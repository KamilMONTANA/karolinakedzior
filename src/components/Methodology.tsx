"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Methodology() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const el = sectionRef.current;

        // Animate Steps
        gsap.fromTo(
            ".methodology-step",
            { opacity: 0, x: -50 },
            {
                opacity: 1,
                x: 0,
                duration: 0.8,
                stagger: 0.3,
                scrollTrigger: {
                    trigger: el,
                    start: "top 70%",
                },
            }
        );

        // Animate Card
        gsap.fromTo(
            ".why-us-card",
            { opacity: 0, x: 50, rotate: 5 },
            {
                opacity: 1,
                x: 0,
                rotate: 1,
                duration: 1,
                ease: "back.out(1.7)",
                scrollTrigger: {
                    trigger: el,
                    start: "top 70%",
                },
            }
        );
    }, []);

    return (
        <section id="methodology" className="py-24 bg-surface-glass relative overflow-hidden" ref={sectionRef}>
            {/* Top Gradient Fade */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent z-0" />

            <div className="absolute inset-0 bg-primary/5 -z-10" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="w-full lg:w-1/2">
                        <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8 leading-tight">
                            Indywidualne podejście <br className="hidden lg:block" /> to klucz do sukcesu
                        </h2>
                        <div className="space-y-8">
                            <div className="flex gap-6 methodology-step">
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white border-2 border-primary flex items-center justify-center font-bold text-primary text-xl shadow-md">1</div>
                                <div>
                                    <h3 className="text-xl font-bold text-foreground mb-2">Diagnoza Potrzeb</h3>
                                    <p className="text-gray-600">Każde dziecko jest inne. Zaczynam od szczegółowego poznania potrzeb, możliwości i trudności Twojego dziecka, aby dobrać najlepsze metody pracy.</p>
                                </div>
                            </div>

                            <div className="flex gap-6 methodology-step">
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white border-2 border-secondary flex items-center justify-center font-bold text-secondary text-xl shadow-md">2</div>
                                <div>
                                    <h3 className="text-xl font-bold text-foreground mb-2">Nauka przez Zabawę</h3>
                                    <p className="text-gray-600">Wykorzystuję naturalną ciekawość dziecka. Moje zajęcia są pełne radości, co sprawia, że terapia staje się przyjemnością, a nie obowiązkiem.</p>
                                </div>
                            </div>

                            <div className="flex gap-6 methodology-step">
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white border-2 border-highlight flex items-center justify-center font-bold text-highlight text-xl shadow-md">3</div>
                                <div>
                                    <h3 className="text-xl font-bold text-foreground mb-2">Partnerstwo z Rodzicami</h3>
                                    <p className="text-gray-600">Jesteście ekspertami od swoich dzieci. Regularnie konsultuję postępy i daję wskazówki do pracy w domu, aby efekty były trwałe.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="w-full lg:w-1/2 relative">
                        <div className="why-us-card relative bg-white p-8 rounded-3xl shadow-xl border border-gray-100 rotate-1 hover:rotate-0 transition-all duration-500">
                            <div className="absolute -top-4 -right-4 bg-accent text-white px-4 py-2 rounded-lg shadow-lg font-bold transform rotate-12">Warto wiedzieć</div>
                            <h3 className="text-2xl font-bold text-foreground mb-4">Co mnie wyróżnia?</h3>
                            <ul className="space-y-4 text-gray-600">
                                <li className="flex items-center gap-3">
                                    <span className="text-green-500">✓</span> Małe, kameralne grupy
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="text-green-500">✓</span> Dostępność dla wózków
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="text-green-500">✓</span> Nowoczesne pomoce dydaktyczne
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="text-green-500">✓</span> Certyfikowany terapeuta
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="text-green-500">✓</span> Przyjazna atmosfera bez stresu
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-0" />
        </section>
    );
}
