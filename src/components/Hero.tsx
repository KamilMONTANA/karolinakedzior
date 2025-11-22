"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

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

    }, []);

    return (
        <section className="relative w-full min-h-screen flex items-center pt-20 pb-32 overflow-hidden bg-background" ref={heroRef}>
            {/* Background Shape/Gradient */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-secondary/20 to-transparent rounded-bl-[100px] -z-10" />

            <div className="container mx-auto px-6 flex flex-col-reverse lg:flex-row items-center gap-12 relative z-10">
                {/* Text Content */}
                <div className="w-full lg:w-1/2 space-y-8" ref={textRef}>
                    <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                        Wspieram rozwój <span className="text-primary">Twojego dziecka</span>
                    </h1>
                    <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                        Profesjonalne warsztaty i terapia dla dzieci z wyzwaniami rozwojowymi.
                        Tworzę bezpieczną przestrzeń do nauki, zabawy i wzrostu.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a
                            href="#workshops"
                            className="btn-shine bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl hover:bg-opacity-90 transition-all transform hover:-translate-y-1"
                        >
                            Zobacz ofertę
                        </a>
                        <a
                            href="#contact"
                            className="bg-white text-foreground border-2 border-gray-200 px-8 py-4 rounded-full text-lg font-semibold hover:border-primary hover:text-primary transition-all"
                        >
                            Skontaktuj się
                        </a>
                    </div>

                    {/* Trust Indicators */}
                    <div className="pt-8 flex items-center gap-6 text-sm text-gray-500 font-medium">
                        <div className="flex -space-x-2">
                            {/* Placeholders for avatars or just circles */}
                            <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs">KK</div>
                            <div className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-xs">A</div>
                            <div className="w-10 h-10 rounded-full bg-gray-400 border-2 border-white flex items-center justify-center text-xs">+50</div>
                        </div>
                        <p>Zaufało mi już ponad 50 rodzin</p>
                    </div>
                </div>

                {/* Hero Image */}
                <div className="w-full lg:w-1/2 relative" ref={imageRef}>
                    <div className="relative aspect-square lg:aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                        <Image
                            src="/hero.png"
                            alt="Dzieci bawiące się podczas warsztatów"
                            fill
                            className="object-cover"
                            priority
                        />
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    </div>

                    {/* Floating Badge */}
                    <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl badge-float" ref={badgeRef}>
                        <div className="flex items-center gap-3">
                            <div className="bg-secondary/20 p-2 rounded-full text-secondary">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                            </div>
                            <div>
                                <p className="font-bold text-foreground">Certyfikowany</p>
                                <p className="text-xs text-gray-500">Terapeuta</p>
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
