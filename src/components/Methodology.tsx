"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { programsData } from "@/data/workshops";
import { ArrowRight, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Methodology() {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header animation
            gsap.from(headerRef.current, {
                opacity: 0,
                y: 30,
                duration: 1,
                scrollTrigger: {
                    trigger: headerRef.current,
                    start: "top 85%",
                }
            });

            // Card animations
            gsap.from(".program-card-wrapper", {
                opacity: 0,
                y: 60,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".program-grid",
                    start: "top 80%",
                }
            });

            // Feature icons subtle float
            gsap.to(".floating-icon", {
                y: -10,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="programs"
            className="py-20 lg:py-32 bg-[#FAF9F6] relative overflow-hidden"
            ref={sectionRef}
        >
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: `radial-gradient(#0F766E 1px, transparent 1px)`, backgroundSize: '40px 40px' }}
            />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16 lg:mb-20" ref={headerRef}>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary text-sm font-bold mb-6 tracking-wide uppercase">
                        <Sparkles className="w-4 h-4" />
                        Obszary wsparcia
                    </div>
                    <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-6">
                        Nasze <span className="text-primary relative italic">
                            Programy
                            <svg className="absolute -bottom-2 left-0 w-full h-2 text-primary/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="4" />
                            </svg>
                        </span>
                    </h2>
                    <p className="text-gray-800 text-base lg:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
                        Tworzymy bezpieczną przystań, w której teoria spotyka się z praktyką,
                        a wyzwania zamieniają się w fundamenty pewności siebie.
                    </p>
                </div>

                <div className="program-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                    {programsData.map((program, index) => {
                        const Icon = program.icon;
                        const iconColorClass = program.color.replace('bg-', 'text-');

                        return (
                            <div key={index} className="program-card-wrapper h-full">
                                <div className="group relative h-full bg-white p-8 lg:p-10 rounded-[2rem] lg:rounded-[2.5rem] border border-gray-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.12)] transition-all duration-500 overflow-hidden flex flex-col items-center text-center">

                                    {/* Accent background logic */}
                                    <div className={`absolute -right-8 -top-8 w-32 h-32 ${program.color} opacity-[0.03] rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700`} />

                                    {/* Icon Box */}
                                    <div className="relative mb-6 lg:mb-8 bg-gray-50 p-6 rounded-3xl group-hover:bg-white transition-colors duration-500 overflow-visible">
                                        <div className={`w-14 h-14 lg:w-16 lg:h-16 ${program.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-6 transition-all duration-500 relative z-10`}>
                                            <Icon className="w-7 h-7 lg:w-8 lg:h-8 text-white" />
                                        </div>
                                        {/* Decorative Aura Effect */}
                                        <div className={`absolute inset-0 border-2 ${iconColorClass} rounded-[2rem] animate-pulse-slow opacity-20`} />
                                        <div className={`absolute inset-0 border-2 ${iconColorClass} rounded-[2rem] animate-aura`} />
                                        <div className={`absolute -inset-2 bg-gradient-to-br from-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl -z-10`} />
                                    </div>

                                    <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-4 leading-tight group-hover:text-primary transition-colors">
                                        {program.title}
                                    </h3>

                                    <p className="text-gray-800 text-sm lg:text-base leading-relaxed flex-grow font-medium">
                                        {program.description}
                                    </p>

                                    {/* Subtle vertical indicator */}
                                    <div className={`w-12 h-1 ${program.color} rounded-full mt-6 lg:mt-8 opacity-40 group-hover:w-20 group-hover:opacity-100 transition-all duration-500`} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Floating Decorative Shapes */}
            <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/10 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-accent/10 rounded-full blur-[100px] animate-pulse" />
        </section>
    );
}
