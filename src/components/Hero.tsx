"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Heart } from "lucide-react";

export default function Hero() {
    const heroRef = useRef(null);
    const textRef = useRef(null);
    const imageRef = useRef(null);
    const badgeRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline();

        tl.fromTo(
            imageRef.current,
            { opacity: 0, scale: 1.1 },
            { opacity: 1, scale: 1, duration: 1.5, ease: "power2.out" }
        )
            .fromTo(
                textRef.current,
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
                "-=1"
            );

        // Parallax Effects
        gsap.to(imageRef.current, {
            y: 100,
            ease: "none",
            scrollTrigger: {
                trigger: heroRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

        gsap.to(".parallax-bg", {
            y: -150,
            ease: "none",
            scrollTrigger: {
                trigger: heroRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

        gsap.to(badgeRef.current, {
            y: -50,
            rotate: -5,
            ease: "none",
            scrollTrigger: {
                trigger: heroRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

    }, []);

    return (
        <section className="relative w-full min-h-screen flex items-center pt-20 pb-32 overflow-hidden bg-background" ref={heroRef}>
            {/* Background Shape/Gradient */}
            <div className="parallax-bg absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-secondary/20 to-transparent rounded-bl-[100px] -z-10" />

            <div className="container mx-auto px-6 flex flex-col-reverse lg:flex-row items-center gap-12 relative z-10">
                {/* Text Content */}
                <div className="w-full lg:w-1/2 space-y-6 lg:space-y-8" ref={textRef}>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight text-balance">
                        <span className="text-primary">Przygoda</span>, która zmienia życie.
                        <br />
                        <span className="text-primary">Rozwój</span>, który daje moc.
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-lg">
                        Łączymy psychologię, Trening Zastępowania Agresji i pasję do
                        kajakarstwa, by wspierać młodych ludzi w budowaniu ich wewnętrznej siły.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                        <a
                            href="#workshops"
                            className="btn-shine bg-primary text-white px-8 py-4 rounded-full text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl hover:bg-opacity-90 transition-all transform hover:-translate-y-1"
                        >
                            Poznaj naszą Akademię Mocy
                        </a>
                    </div>
                </div>

                {/* Hero Image */}
                <div className="w-full lg:w-1/2 relative" ref={imageRef}>
                    <div className="relative aspect-square lg:aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                        <Image
                            src="/hero-image.jpeg"
                            alt="Młodzież podczas spływu kajakowego"
                            fill
                            className="object-cover"
                            priority
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    </div>

                    {/* Floating Badge */}
                    <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl badge-float" ref={badgeRef}>
                        <div className="flex items-center gap-3">
                            <div className="bg-secondary/20 p-2 rounded-full text-secondary">
                                <Heart className="w-6 h-6" fill="currentColor" />
                            </div>
                            <div>
                                <p className="font-bold text-foreground">Zaufana Fundacja</p>
                                <p className="text-xs text-gray-500">Wspieramy Rozwój</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Gradient Fade to White */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-0" />
        </section>
    );
}
