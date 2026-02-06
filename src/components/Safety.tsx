"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Users, LifeBuoy } from "lucide-react";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function Safety() {
    const sectionRef = useRef<HTMLElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            // Main Content Reveal
            gsap.from(".safety-reveal", {
                opacity: 0,
                y: 30,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                }
            });

            // Gentle Float for Icons
            gsap.to(".float-icon", {
                y: "-8px",
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            // LEFT SIDE ANIMATION (Heart)
            const leftPaths = sectionRef.current?.querySelectorAll<SVGPathElement>(".draw-path-left");
            leftPaths?.forEach((path) => {
                const length = path.getTotalLength();
                gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

                gsap.to(path, {
                    strokeDashoffset: 0,
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 90%",
                        end: "center center",
                        scrub: 0.5
                    }
                });
            });

            // RIGHT SIDE ANIMATION (Kayak)
            const rightPaths = sectionRef.current?.querySelectorAll<SVGPathElement>(".draw-path-right");
            rightPaths?.forEach((path) => {
                const length = path.getTotalLength();
                gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

                gsap.to(path, {
                    strokeDashoffset: 0,
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 85%",
                        end: "center center",
                        scrub: 0.5
                    }
                });
            });

            // Parallax for decorations
            gsap.to(".safety-decor-left", {
                y: -100,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });

            gsap.to(".safety-decor-right", {
                y: 100,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="safety"
            ref={sectionRef}
            className="py-20 lg:py-32 bg-[#FFFBF5] relative overflow-hidden"
        >
            {/* 
               LEFT SIDE DECORATION: Simple Red Heart
            */}
            <div className="safety-decor-left absolute left-4 lg:left-12 top-0 h-full w-[150px] lg:w-[250px] pointer-events-none opacity-20 lg:opacity-50 flex flex-col justify-center py-32">
                <svg viewBox="0 0 100 100" className="w-20 h-20 lg:w-40 lg:h-40 stroke-red-500 fill-none stroke-[3] self-center -rotate-12" aria-hidden="true">
                    <path
                        className="draw-path-left"
                        d="M50,80 C50,80 20,55 20,35 C20,20 40,15 50,30 C60,15 80,20 80,35 C80,55 50,80 50,80 Z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>

            {/* 
               RIGHT SIDE DECORATION: Combined Kayak & Paddle (Blue)
            */}
            <div className="safety-decor-right absolute right-4 lg:right-12 top-0 h-full w-[150px] lg:w-[250px] pointer-events-none opacity-20 lg:opacity-50 flex flex-col justify-center">
                <svg viewBox="0 0 150 400" className="w-24 h-48 lg:w-48 lg:h-[500px] stroke-blue-500 fill-none stroke-[3] self-center rotate-3" aria-hidden="true">
                    {/* Kayak Hull */}
                    <path
                        className="draw-path-right"
                        d="M75,50 C95,120 100,200 100,250 C100,320 85,360 75,380 C65,360 50,320 50,250 C50,200 55,120 75,50 Z"
                        strokeLinecap="round"
                    />
                    {/* Cockpit Rim */}
                    <path
                        className="draw-path-right"
                        d="M75,210 C85,210 90,225 90,245 C90,265 85,280 75,280 C65,280 60,265 60,245 C60,225 65,210 75,210 Z"
                        strokeLinecap="round"
                    />
                    {/* Diagonal Paddle */}
                    <g>
                        {/* Shaft */}
                        <path className="draw-path-right" d="M30,160 L120,320" strokeLinecap="round" />
                        {/* Top Blade */}
                        <path className="draw-path-right" d="M30,160 C20,150 15,130 35,115 C45,110 50,130 45,145" strokeLinecap="round" />
                        {/* Bottom Blade */}
                        <path className="draw-path-right" d="M120,320 C130,330 135,350 115,365 C105,370 100,350 105,335" strokeLinecap="round" />
                    </g>
                </svg>
            </div>

            <div className="container mx-auto px-6 relative z-10" ref={containerRef}>

                {/* Header */}
                <div className="max-w-2xl mx-auto text-center mb-16 safety-reveal">
                    <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-6 tracking-tight">
                        Twoja <span className="text-primary italic">Przystań</span> Spokoju
                    </h2>
                    <p className="text-gray-700 text-base lg:text-lg leading-relaxed max-w-xl mx-auto font-medium">
                        Łączymy ekspercką wiedzę z profesjonalnym sprzętem, by tworzyć środowisko,
                        w którym możesz czuć się w pełni bezpiecznie.
                    </p>
                </div>

                {/* 2-Card Layout */}
                <div className="grid sm:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">

                    {/* Card 1: Profesjonalna Kadra */}
                    <div className="safety-reveal group relative h-full">
                        <div className="absolute inset-0 bg-primary/5 rounded-[2rem] translate-x-1 translate-y-1 -z-10 transition-transform group-hover:translate-x-2 group-hover:translate-y-2" />
                        <div className="bg-white p-8 lg:p-12 rounded-[2rem] lg:rounded-[2.5rem] border border-gray-100 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] h-full transition-all duration-500 hover:-translate-y-1 flex flex-col items-center sm:items-start text-center sm:text-left">
                            <div className="w-14 h-14 lg:w-16 lg:h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 float-icon">
                                <Users className="w-7 h-7 lg:w-8 lg:h-8 text-primary" />
                            </div>
                            <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">Profesjonalna Kadra</h3>
                            <p className="text-gray-700 text-sm lg:text-base leading-relaxed font-medium">
                                Nasi instruktorzy to dyplomowani psycholodzy, pedagodzy oraz certyfikowani ratownicy wodni ŚWOPR.
                            </p>
                        </div>
                    </div>

                    {/* Card 2: Nowoczesny Sprzęt */}
                    <div className="safety-reveal group relative h-full">
                        <div className="absolute inset-0 bg-[#0891b2]/5 rounded-[2rem] -translate-x-1 translate-y-1 -z-10 transition-transform group-hover:-translate-x-2 group-hover:translate-y-2" />
                        <div className="bg-white p-8 lg:p-12 rounded-[2rem] lg:rounded-[2.5rem] border border-gray-100 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] h-full transition-all duration-500 hover:-translate-y-1 flex flex-col items-center sm:items-start text-center sm:text-left">
                            <div className="w-14 h-14 lg:w-16 lg:h-16 bg-[#0891b2]/10 rounded-xl flex items-center justify-center mb-6 float-icon" style={{ animationDelay: "1.5s" }}>
                                <LifeBuoy className="w-7 h-7 lg:w-8 lg:h-8 text-[#0891b2]" />
                            </div>
                            <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">Nowoczesny Sprzęt</h3>
                            <p className="text-gray-700 text-sm lg:text-base leading-relaxed font-medium">
                                Dysponujemy profesjonalnym zapleczem ratowniczym, który zapewnia bezpieczeństwo uczestnikom w każdych warunkach.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
