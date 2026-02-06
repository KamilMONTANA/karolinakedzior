"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const partners = [
    {
        name: "Przystań Kajakowa Bastek",
        image: "/logo bastek.png",
        url: "https://nidy.pl"
    }
];

export default function Partners() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            gsap.from(".partner-item", {
                opacity: 0,
                y: 20,
                duration: 0.8,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="partners"
            ref={sectionRef}
            className="py-16 bg-[#FFFBF5]/50 border-t border-gray-100 mt-12"
        >
            <div className="container mx-auto px-6">
                <div className="text-center mb-12 partner-item">
                    <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 uppercase tracking-widest">
                        Nasi Partnerzy
                    </h2>
                </div>

                <div className="flex justify-center items-center opacity-80 hover:opacity-100 transition-opacity duration-500 hover:grayscale-0">
                    {partners.map((partner, index) => (
                        <a
                            key={index}
                            href={partner.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="partner-item flex flex-col items-center gap-6 group cursor-pointer"
                        >
                            <div className="relative w-48 h-32 md:w-64 md:h-40 transition-all duration-300 transform group-hover:-translate-y-1 flex items-center justify-center">
                                <div className="relative w-full h-full p-2">
                                    <Image
                                        src={partner.image}
                                        alt={partner.name}
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                            <span className="text-lg font-semibold text-gray-500 group-hover:text-primary transition-colors">
                                {partner.name}
                            </span>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
