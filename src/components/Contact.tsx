"use client";

import { Phone, Mail, MapPin, Facebook, Linkedin, ArrowRight, Heart, Navigation } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function Contact() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            // Header animation
            gsap.to(".contact-header", {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 90%"
                }
            });

            // Grid cards reveal
            gsap.to(".contact-card", {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: ".contact-grid",
                    start: "top 90%",
                }
            });

            // Footer reveal
            gsap.to(".contact-footer", {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: ".contact-footer",
                    start: "top 95%"
                }
            });

            // Parallax for background shapes
            gsap.to(".contact-bg-shape-1", {
                y: -100,
                x: 50,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });

            gsap.to(".contact-bg-shape-2", {
                y: 100,
                scale: 1.2,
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
        <section id="contact" ref={sectionRef} className="py-32 bg-[#FFFBF5] relative overflow-hidden">
            {/* Artistic Background Elements */}
            <div className="contact-bg-shape-1 absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/4 pointer-events-none" />
            <div className="contact-bg-shape-2 absolute -bottom-24 -left-24 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-12 lg:mb-16 contact-header opacity-0 translate-y-10">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
                        Bądźmy w kontakcie
                    </span>
                    <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-6 tracking-tight">
                        5. Kontakt i <span className="text-primary italic">nasza Baza</span>
                    </h2>
                    <p className="text-base lg:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Wspieramy rozwój dzieci i młodzieży – zadzwoń do nas, napisz wiadomość lub odwiedź naszą bazę nad Nidą.
                    </p>
                </div>

                <div className="contact-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto items-stretch">

                    {/* Phone Card */}
                    <a
                        href="tel:+48500600700"
                        className="contact-card opacity-0 translate-y-10 group relative bg-white p-6 lg:p-8 rounded-[2rem] lg:rounded-[2.5rem] shadow-2xl shadow-primary/5 border border-gray-100/50 hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center overflow-hidden focus-visible:ring-4 focus-visible:ring-primary/20 outline-none"
                        aria-label="Zadzwoń do nas pod numer +48 500 600 700"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" aria-hidden="true" />

                        <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 lg:mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-inner group-hover:shadow-primary/20">
                            <Phone className="w-7 h-7 lg:w-8 lg:h-8" aria-hidden="true" />
                        </div>
                        <h3 className="text-[12px] font-bold text-primary uppercase tracking-[0.3em] mb-4">Zadzwoń do nas</h3>
                        <p className="text-xl lg:text-2xl font-extrabold text-foreground tracking-tight mb-2">+48 500 600 700</p>
                        <p className="text-gray-500 text-[12px] mt-auto">Pomożemy dobrać idealne zajęcia</p>
                    </a>

                    {/* Email Card */}
                    <a
                        href="mailto:kontakt@karolinakedzior.pl"
                        className="contact-card opacity-0 translate-y-10 group relative bg-white p-6 lg:p-8 rounded-[2rem] lg:rounded-[2.5rem] shadow-2xl shadow-primary/5 border border-gray-100/50 hover:border-secondary/30 transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center overflow-hidden focus-visible:ring-4 focus-visible:ring-secondary/20 outline-none"
                        aria-label="Wyślij do nas wiadomość e-mail na adres kontakt@karolinakedzior.pl"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" aria-hidden="true" />

                        <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-6 lg:mb-8 group-hover:bg-secondary group-hover:text-white transition-all duration-500 shadow-inner group-hover:shadow-secondary/20">
                            <Mail className="w-7 h-7 lg:w-8 lg:h-8" aria-hidden="true" />
                        </div>
                        <h3 className="text-[12px] font-bold text-secondary uppercase tracking-[0.3em] mb-4">Napisz e-mail</h3>
                        <p className="text-lg lg:text-xl font-extrabold text-foreground tracking-tight mb-2 break-all">kontakt@karolinakedzior.pl</p>
                        <p className="text-gray-500 text-[12px] mt-auto">Odpowiemy tak szybko, jak to możliwe</p>
                    </a>

                    {/* Address Card (Main Link Component) */}
                    <div
                        className="contact-card opacity-0 translate-y-10 group relative bg-foreground p-6 lg:p-8 rounded-[2rem] lg:rounded-[2.5rem] shadow-2xl overflow-hidden hover:-translate-y-2 transition-all duration-500 flex flex-col h-full sm:col-span-2 lg:col-span-1"
                    >
                        {/* Background Image with Overlay */}
                        <div className="absolute inset-0 z-0">
                            <img
                                src="/przystan-kajakowa-bastek.jpeg"
                                alt=""
                                className="w-full h-full object-cover opacity-20 filter grayscale group-hover:scale-110 group-hover:grayscale-0 transition-all duration-1000"
                                aria-hidden="true"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/90 to-transparent" />
                        </div>

                        <div className="relative z-10 flex flex-col h-full">
                            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-white/10 flex items-center justify-center text-primary mb-6 border border-white/10 group-hover:border-primary/50 transition-colors">
                                <MapPin className="w-5 h-5 lg:w-6 lg:h-6" aria-hidden="true" />
                            </div>
                            <h3 className="text-[12px] font-bold text-primary uppercase tracking-[0.3em] mb-3">Lokalizacja bazy</h3>
                            <p className="text-lg lg:text-xl font-bold text-white mb-6 leading-snug">
                                ul. Laskowa, Wolica<br />gm. Chęciny, Świętokrzyskie
                            </p>

                            <a
                                href="https://maps.app.goo.gl/T8EA9mHsotsFXkn47"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-auto inline-flex items-center gap-3 bg-white text-foreground px-5 py-3 lg:px-6 lg:py-3 rounded-xl font-bold text-[12px] hover:bg-primary hover:text-white transition-all shadow-xl focus-visible:ring-4 focus-visible:ring-white/30"
                                aria-label="Otwórz lokalizację bazy w Mapach Google (otwiera się w nowej karcie)"
                            >
                                <Navigation className="w-4 h-4" aria-hidden="true" />
                                Nawiguj w Mapach
                                <ArrowRight className="w-4 h-4 ml-auto" aria-hidden="true" />
                            </a>
                        </div>
                    </div>

                </div>

                <div className="mt-24 contact-footer opacity-0 translate-y-10">
                    <div className="max-w-5xl mx-auto bg-white/40 backdrop-blur-md rounded-[2.5rem] p-8 md:p-12 border border-white/50 flex flex-col md:flex-row items-center justify-between gap-10">
                        <div className="flex items-start gap-6 max-w-xl">
                            <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                                <Heart className="w-8 h-8 fill-white/20" aria-hidden="true" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-foreground mb-2">Zapraszamy do naszej przystani</h4>
                                <p className="text-gray-600 text-[14px] leading-relaxed italic font-medium">
                                    "Tu znajduje się nasze pole namiotowe i baza z pełnym zapleczem sanitarnym. To idealne miejsce na rozpoczęcie przygody z kajakami i terapią poprzez naturę."
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col items-center md:items-end gap-4 shrink-0">
                            <p className="text-[12px] text-gray-500 uppercase tracking-[0.2em] font-black">Social Media</p>
                            <div className="flex gap-4">
                                <a href="#" className="w-14 h-14 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary hover:shadow-xl hover:-translate-y-1 transition-all focus-visible:ring-4 focus-visible:ring-primary/20 outline-none" aria-label="Odwiedź nasz profil na Facebooku">
                                    <Facebook className="w-6 h-6" aria-hidden="true" />
                                </a>
                                <a href="#" className="w-14 h-14 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary hover:shadow-xl hover:-translate-y-1 transition-all focus-visible:ring-4 focus-visible:ring-primary/20 outline-none" aria-label="Odwiedź nasz profil na LinkedIn">
                                    <Linkedin className="w-6 h-6" aria-hidden="true" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
