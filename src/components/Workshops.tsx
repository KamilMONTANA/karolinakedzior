"use client";

import { useState, useRef, useEffect } from "react";
import { workshopsData } from "@/data/workshops";
import { ChevronDown, Users, Clock, Wrench, Lightbulb, UserCheck } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Workshops() {
    const [activeTabId, setActiveTabId] = useState(workshopsData[0].id);
    const [openTopicId, setOpenTopicId] = useState<string | null>(null);
    const sectionRef = useRef(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const activeCategory = workshopsData.find(cat => cat.id === activeTabId) || workshopsData[0];

    const toggleTopic = (id: string) => {
        setOpenTopicId(openTopicId === id ? null : id);
    };

    useEffect(() => {
        const el = sectionRef.current;

        // Header and tabs reveal
        gsap.to(".workshops-reveal", {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            scrollTrigger: {
                trigger: el,
                start: "top 90%",
            }
        });

        // Animate content change
        if (contentRef.current) {
            gsap.fromTo(contentRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
            );
        }
        // Reset open topic when tab changes
        setOpenTopicId(null);
    }, [activeTabId]);

    return (
        <section id="workshops" className="py-24 bg-white relative" ref={sectionRef}>
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16 workshops-reveal opacity-0 translate-y-10">
                    <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-4">
                        Oferta Warsztatowa – <span className="text-[#daa520]">Ścieżki Mocy</span>
                    </h2>
                    <p className="text-gray-800 text-lg max-w-2xl mx-auto font-medium">
                        Wybierz ścieżkę, aby zobaczyć szczegółowe tematy warsztatów.
                    </p>
                </div>

                {/* Tabs Navigation */}
                <div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap lg:justify-center gap-3 lg:gap-4 mb-12"
                    role="tablist"
                    aria-label="Kategorie warsztatów"
                >
                    {workshopsData.map((category) => {
                        const Icon = category.icon;
                        const isActive = activeTabId === category.id;
                        return (
                            <button
                                key={category.id}
                                id={`tab-${category.id}`}
                                onClick={() => setActiveTabId(category.id)}
                                className={`workshops-reveal opacity-0 translate-y-10 flex items-center gap-4 px-5 py-4 lg:px-6 lg:py-4 rounded-2xl transition-all duration-300 border-2 text-base lg:text-lg font-bold text-left focus-visible:ring-4 focus-visible:ring-[#daa520]/30 outline-none
                                    ${isActive
                                        ? "bg-primary text-white border-primary shadow-lg scale-[1.02] lg:scale-105"
                                        : "bg-white text-gray-700 border-gray-100 hover:border-primary/50 hover:bg-primary/5"
                                    }`}
                                role="tab"
                                aria-selected={isActive}
                                aria-controls={`panel-${category.id}`}
                                tabIndex={isActive ? 0 : -1}
                            >
                                <div className={`p-2 rounded-xl transition-colors ${isActive ? "bg-white/20" : "bg-[#daa520]/10"}`}>
                                    <Icon className={`w-5 h-5 lg:w-6 lg:h-6 ${isActive ? "text-white" : "text-[#daa520]"}`} aria-hidden="true" />
                                </div>
                                <span className="flex-1 leading-tight">{category.title}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Active Content */}
                <div
                    ref={contentRef}
                    id={`panel-${activeCategory.id}`}
                    role="tabpanel"
                    aria-labelledby={`tab-${activeCategory.id}`}
                    className="max-w-5xl mx-auto bg-gray-50 rounded-2xl lg:rounded-3xl p-6 lg:p-12 border border-gray-100 shadow-sm min-h-[400px] focus:outline-none"
                    tabIndex={0}
                >
                    <div className="mb-8 lg:mb-10 border-b border-gray-200 pb-6 lg:pb-8 text-center md:text-left">
                        <div className="flex flex-col md:flex-row items-center gap-6 mb-4">
                            <div className="bg-white p-4 rounded-2xl shadow-sm">
                                <activeCategory.icon className="w-10 h-10 lg:w-12 lg:h-12 text-[#daa520]" aria-hidden="true" />
                            </div>
                            <div>
                                <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-1 lg:mb-2">
                                    {activeCategory.title}
                                </h3>
                                <p className="text-lg lg:text-xl text-[#daa520] font-medium">{activeCategory.subtitle}</p>
                            </div>
                        </div>
                        <p className="text-gray-800 text-base lg:text-lg leading-relaxed max-w-3xl font-medium">
                            {activeCategory.description}
                        </p>
                    </div>

                    <div className="space-y-4">
                        {activeCategory.topics.map((topic) => {
                            const isOpen = openTopicId === topic.id;
                            return (
                                <div key={topic.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-md">
                                    <button
                                        onClick={() => toggleTopic(topic.id)}
                                        className="w-full text-left p-5 lg:p-6 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#daa520]/20 group"
                                        aria-expanded={isOpen}
                                    >
                                        <div className="flex-1">
                                            <h4 className="text-base lg:text-lg font-bold text-foreground mb-1 lg:mb-2 group-hover:text-[#daa520] transition-colors">{topic.title}</h4>
                                            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs lg:text-sm text-gray-500">
                                                <span className="flex items-center gap-1.5">
                                                    <UserCheck className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#daa520]" aria-hidden="true" />
                                                    <span className="font-semibold text-gray-700">Dla kogo:</span> {topic.target}
                                                </span>
                                                <span className="flex items-center gap-1.5">
                                                    <Clock className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#daa520]" aria-hidden="true" />
                                                    {topic.duration}
                                                </span>
                                            </div>
                                        </div>
                                        <div className={`p-2 rounded-full bg-gray-50 transition-transform duration-300 ${isOpen ? "rotate-180 bg-[#daa520]/10 text-[#daa520]" : "text-gray-400 group-hover:text-[#daa520]"}`}>
                                            <ChevronDown className="w-5 h-5 lg:w-6 lg:h-6" aria-hidden="true" />
                                        </div>
                                    </button>

                                    <div
                                        className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                                    >
                                        <div className="overflow-hidden">
                                            <div className="p-6 pt-0 border-t border-gray-100 bg-gray-50/30">
                                                <div className="pt-6 grid md:grid-cols-2 gap-8">
                                                    <div className="space-y-6">
                                                        <div>
                                                            <div className="flex items-center gap-2 mb-2 text-[#daa520] font-semibold">
                                                                <Lightbulb className="w-5 h-5" aria-hidden="true" />
                                                                <h4>Co robimy?</h4>
                                                            </div>
                                                            <p className="text-gray-600 leading-relaxed bg-white p-4 rounded-xl border border-gray-100">
                                                                {topic.whatWeDo}
                                                            </p>
                                                        </div>
                                                        {topic.tools && (
                                                            <div>
                                                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1 ml-1">Dedykowane narzędzia</span>
                                                                <p className="text-sm font-medium text-foreground bg-white px-3 py-2 rounded-lg border border-gray-100 inline-block">
                                                                    {topic.tools}
                                                                </p>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-2 text-[#daa520] font-semibold">
                                                            <Wrench className="w-5 h-5" aria-hidden="true" />
                                                            <h4>Metody pracy</h4>
                                                        </div>
                                                        <p className="text-gray-600 leading-relaxed bg-white p-4 rounded-xl border border-gray-100">
                                                            {topic.methods}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
