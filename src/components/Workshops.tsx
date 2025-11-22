"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Workshop {
    id?: number;
    title: string;
    description: string;
    icon: string;
    color: string;
}

const defaultWorkshops: Workshop[] = [
    {
        title: "Trening Umiejętności Społecznych (TUS)",
        description: "Zajęcia grupowe pomagające dzieciom w nawiązywaniu relacji, rozumieniu emocji i radzeniu sobie w sytuacjach społecznych.",
        icon: "🤝",
        color: "bg-primary",
    },
    {
        title: "Terapia Ręki",
        description: "Ćwiczenia usprawniające małą motorykę, precyzję ruchów i koordynację wzrokowo-ruchową, niezbędne w nauce pisania.",
        icon: "✍️",
        color: "bg-secondary",
    },
    {
        title: "Warsztaty Sensoryczne",
        description: "Zabawy stymulujące zmysły, wspierające integrację sensoryczną i rozwój poznawczy w bezpiecznym środowisku.",
        icon: "🌈",
        color: "bg-accent",
    },
    {
        title: "Zajęcia Kreatywne",
        description: "Rozwijanie wyobraźni i ekspresji twórczej poprzez sztukę, muzykę i ruch. Odkrywanie talentów dziecka.",
        icon: "🎨",
        color: "bg-highlight",
    },
];

export default function Workshops({ data }: { data?: Workshop[] }) {
    const sectionRef = useRef(null);
    const workshopsList = data && data.length > 0 ? data : defaultWorkshops;

    useEffect(() => {
        const el = sectionRef.current;

        // Entrance animation
        gsap.fromTo(
            ".workshop-card",
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.15,
                scrollTrigger: {
                    trigger: el,
                    start: "top 75%",
                },
            }
        );
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -5; // Max rotation deg
        const rotateY = ((x - centerX) / centerX) * 5;

        gsap.to(card, {
            rotationX: rotateX,
            rotationY: rotateY,
            transformPerspective: 1000,
            scale: 1.02,
            duration: 0.4,
            ease: "power2.out"
        });
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        gsap.to(card, {
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            duration: 0.7,
            ease: "elastic.out(1, 0.5)"
        });
    };

    return (
        <section id="workshops" className="py-24 bg-background relative overflow-hidden" ref={sectionRef}>
            {/* Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10 animate-pulse duration-[5000ms]" />

            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                        Przestrzeń do rozwoju <br className="hidden md:block" /> i odkrywania talentów
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Każde zajęcia to nowa przygoda. Pracujemy w małych grupach,
                        zapewniając komfort, bezpieczeństwo i indywidualne podejście do każdego dziecka.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 perspective-1000">
                    {workshopsList.map((workshop, index) => (
                        <div
                            key={index}
                            className="workshop-card group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100"
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                        >
                            <div className={`${workshop.color} w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                {workshop.icon}
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-3">{workshop.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed mb-6">
                                {workshop.description}
                            </p>
                            <a href="#contact" className="text-primary font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                                Zapisz się <span className="text-xl">→</span>
                            </a>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white/40 to-transparent z-0" />
        </section>
    );
}
