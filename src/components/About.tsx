"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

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

        // Parallax image
        gsap.to(".about-image-container", {
            y: 40,
            ease: "none",
            scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });

        // Parallax decorative element
        gsap.to(".about-decor", {
            y: -60,
            rotate: 15,
            ease: "none",
            scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    }, []);

    return (
        <section id="about" className="py-20 lg:py-32 bg-white relative overflow-hidden" ref={sectionRef}>
            {/* Top Gradient Fade */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent z-0" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left Column: Text Content */}
                    <div className="relative about-content">
                        <div className="about-decor absolute -top-20 -left-20 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -z-10" />

                        <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-6 lg:mb-8 leading-tight">
                            Fundacja <span className="text-primary">Przygoda i Rozwój</span>
                        </h2>

                        <div className="text-base lg:text-lg text-gray-600 space-y-4 lg:space-y-6 leading-relaxed">
                            <p>
                                Fundacja Przygoda i Rozwój powstała z połączenia wieloletniego doświadczenia w
                                pracy terapeutycznej z miłością do aktywnego życia.
                            </p>
                            <p>
                                Wierzymy, że najlepszą salą warsztatową jest natura, a wiosło w dłoni może stać się narzędziem do nauki
                                panowania nad emocjami.
                            </p>
                            <p>
                                Naszą bazą jest Wolica w gminie Chęciny, ale nasze
                                działania – dzięki mobilnej infrastrukturze i własnej flocie 100 kajaków – docierają
                                wszędzie tam, gdzie młodzież potrzebuje wsparcia.
                            </p>
                        </div>
                    </div>

                    {/* Right Column: Image */}
                    <div className="about-content flex items-center justify-center">
                        <div className="about-image-container w-full aspect-video lg:aspect-square bg-gray-100 rounded-[2rem] lg:rounded-[3rem] border-4 border-white shadow-xl flex items-center justify-center relative overflow-hidden">
                            <Image
                                src="/przystan-kajakowa-bastek.jpeg"
                                alt="Przystań kajakowa Bastek - Baza Fundacji"
                                fill
                                className="object-cover"
                            />
                            {/* Subtle overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-0" />
        </section>
    );
}
