"use client";

import { useState, useEffect, useRef } from "react";
// Re-triggering module resolution
import { motion, AnimatePresence } from "framer-motion";
import {
    Accessibility,
    X,
    Type,
    Contrast,
    MousePointer2,
    Underline,
    Eye,
    RotateCcw,
    Zap,
    Plus,
    Minus
} from "lucide-react";

export default function AccessibilityPanel() {
    const [isOpen, setIsOpen] = useState(false);
    const [fontSize, setFontSize] = useState(100);
    const [isHighContrast, setIsHighContrast] = useState(false);
    const [isGrayscale, setIsGrayscale] = useState(false);
    const [isDyslexic, setIsDyslexic] = useState(false);
    const [isUnderlined, setIsUnderlined] = useState(false);
    const [isLargeCursor, setIsLargeCursor] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    // Accessibility: Focus management and keyboard navigation
    const panelRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const previousFocusRef = useRef<HTMLElement | null>(null);

    // Load settings from localStorage
    useEffect(() => {
        const savedSettings = localStorage.getItem("accessibility-settings");
        if (savedSettings) {
            try {
                const settings = JSON.parse(savedSettings);
                setFontSize(settings.fontSize || 100);
                setIsHighContrast(settings.isHighContrast || false);
                setIsGrayscale(settings.isGrayscale || false);
                setIsDyslexic(settings.isDyslexic || false);
                setIsUnderlined(settings.isUnderlined || false);
                setIsLargeCursor(settings.isLargeCursor || false);
            } catch (e) {
                console.error("Failed to parse accessibility settings", e);
            }
        }
        setIsLoaded(true);
    }, []);

    // Handle Panel Open/Close accessibility
    useEffect(() => {
        if (isOpen) {
            // Save currently focused element
            previousFocusRef.current = document.activeElement as HTMLElement;

            // Trap Focus Logic
            const handleKeyDown = (e: KeyboardEvent) => {
                if (e.key === "Escape") {
                    setIsOpen(false);
                }

                if (e.key === "Tab" && panelRef.current) {
                    const focusableElements = panelRef.current.querySelectorAll(
                        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                    );
                    const firstElement = focusableElements[0] as HTMLElement;
                    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

                    if (e.shiftKey) {
                        if (document.activeElement === firstElement) {
                            e.preventDefault();
                            lastElement.focus();
                        }
                    } else {
                        if (document.activeElement === lastElement) {
                            e.preventDefault();
                            firstElement.focus();
                        }
                    }
                }
            };

            document.addEventListener("keydown", handleKeyDown);

            // Focus internal panel after animation
            setTimeout(() => {
                panelRef.current?.focus();
            }, 100);

            // Prevent body scroll
            document.body.style.overflow = "hidden";

            return () => {
                document.removeEventListener("keydown", handleKeyDown);
                document.body.style.overflow = "";
            };
        } else {
            // Restore focus to trigger or previous element
            if (previousFocusRef.current) {
                setTimeout(() => {
                    previousFocusRef.current?.focus();
                }, 100);
            }
        }
    }, [isOpen]);

    // Apply settings to document
    useEffect(() => {
        if (!isLoaded) return;

        const html = document.documentElement;
        const contentWrapper = document.getElementById("content-wrapper");

        html.style.setProperty("--accessibility-font-size", `${fontSize}%`);

        if (contentWrapper) {
            if (isHighContrast) contentWrapper.classList.add("high-contrast");
            else contentWrapper.classList.remove("high-contrast");

            if (isGrayscale) contentWrapper.classList.add("grayscale-mode");
            else contentWrapper.classList.remove("grayscale-mode");

            if (isDyslexic) contentWrapper.classList.add("dyslexic-font");
            else contentWrapper.classList.remove("dyslexic-font");

            if (isUnderlined) contentWrapper.classList.add("underline-links");
            else contentWrapper.classList.remove("underline-links");

            if (isLargeCursor) contentWrapper.classList.add("large-cursor");
            else contentWrapper.classList.remove("large-cursor");
        }

        // Save settings
        localStorage.setItem("accessibility-settings", JSON.stringify({
            fontSize,
            isHighContrast,
            isGrayscale,
            isDyslexic,
            isUnderlined,
            isLargeCursor
        }));
    }, [fontSize, isHighContrast, isGrayscale, isDyslexic, isUnderlined, isLargeCursor, isLoaded]);

    const resetSettings = () => {
        setFontSize(100);
        setIsHighContrast(false);
        setIsGrayscale(false);
        setIsDyslexic(false);
        setIsUnderlined(false);
        setIsLargeCursor(false);
    };

    return (
        <>
            {/* Floating Toggle Button */}
            <button
                ref={triggerRef}
                onClick={() => setIsOpen(true)}
                className="fixed left-6 bottom-24 z-[100] w-14 h-14 bg-primary text-white rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 focus-visible:ring-4 focus-visible:ring-primary/30 outline-none group"
                aria-label="Otwórz panel dostępności"
                aria-expanded={isOpen}
                aria-haspopup="dialog"
            >
                <Accessibility className="w-8 h-8" />
                <span className="absolute left-full ml-4 px-3 py-1.5 bg-foreground text-white text-xs font-bold rounded-lg opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap hidden lg:block">
                    Ustawienia dostępności
                </span>
            </button>

            {/* Side Panel Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-[110]"
                        />
                        <motion.div
                            ref={panelRef}
                            tabIndex={-1}
                            role="dialog"
                            aria-label="Panel ustawień dostępności"
                            aria-modal="true"
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed top-0 left-0 h-full w-full max-w-sm bg-white shadow-2xl z-[120] overflow-y-auto outline-none"
                        >
                            <div className="p-8">
                                <div className="flex items-center justify-between mb-10">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white">
                                            <Accessibility className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-black text-foreground">Dostępność</h2>
                                            <p className="text-sm text-gray-500 font-medium">Spersonalizuj swój widok</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className="p-3 hover:bg-gray-100 rounded-xl transition-colors text-gray-400 hover:text-foreground"
                                        aria-label="Zamknij panel"
                                    >
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>

                                <div className="space-y-6">
                                    {/* Font Size Control */}
                                    <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                        <div className="flex items-center gap-3 mb-4 text-foreground font-bold italic">
                                            <Type className="w-5 h-5 text-primary" />
                                            <h3>Rozmiar tekstu</h3>
                                        </div>
                                        <div className="flex items-center justify-between bg-white p-2 rounded-xl border border-gray-200">
                                            <button
                                                onClick={() => setFontSize(prev => Math.max(80, prev - 10))}
                                                className="p-3 hover:bg-gray-50 rounded-lg text-primary transition-colors disabled:opacity-30"
                                                disabled={fontSize <= 80}
                                                aria-label="Zmniejsz tekst"
                                            >
                                                <Minus className="w-5 h-5" />
                                            </button>
                                            <span className="text-lg font-black text-foreground min-w-[4rem] text-center">{fontSize}%</span>
                                            <button
                                                onClick={() => setFontSize(prev => Math.min(150, prev + 10))}
                                                className="p-3 hover:bg-gray-50 rounded-lg text-primary transition-colors disabled:opacity-30"
                                                disabled={fontSize >= 150}
                                                aria-label="Zwiększ tekst"
                                            >
                                                <Plus className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Toggles */}
                                    <div className="grid gap-3">
                                        <AccessibilityToggle
                                            label="Wysoki kontrast"
                                            description="Ułatwia czytanie tekstu"
                                            icon={Contrast}
                                            isActive={isHighContrast}
                                            onToggle={() => setIsHighContrast(!isHighContrast)}
                                        />
                                        <AccessibilityToggle
                                            label="Odcienie szarości"
                                            description="Usuwa nasycenie kolorów"
                                            icon={Zap}
                                            isActive={isGrayscale}
                                            onToggle={() => setIsGrayscale(!isGrayscale)}
                                        />
                                        <AccessibilityToggle
                                            label="Czcionka dla dyslektyków"
                                            description="Zwiększa czytelność znaków"
                                            icon={Type}
                                            isActive={isDyslexic}
                                            onToggle={() => setIsDyslexic(!isDyslexic)}
                                        />
                                        <AccessibilityToggle
                                            label="Podkreśl linki"
                                            description="Dodaje linię pod odnośnikami"
                                            icon={Underline}
                                            isActive={isUnderlined}
                                            onToggle={() => setIsUnderlined(!isUnderlined)}
                                        />
                                        <AccessibilityToggle
                                            label="Duży kursor"
                                            description="Powiększa wskaźnik myszy"
                                            icon={MousePointer2}
                                            isActive={isLargeCursor}
                                            onToggle={() => setIsLargeCursor(!isLargeCursor)}
                                        />
                                    </div>

                                    {/* Reset Button */}
                                    <button
                                        onClick={resetSettings}
                                        className="w-full flex items-center justify-center gap-3 py-4 bg-foreground text-white rounded-2xl font-bold hover:bg-foreground/90 transition-all shadow-xl shadow-foreground/10 group mt-4"
                                    >
                                        <RotateCcw className="w-5 h-5 group-hover:rotate-[-45deg] transition-transform" />
                                        Resetuj ustawienia
                                    </button>
                                </div>

                                <div className="mt-12 text-center">
                                    <p className="text-xs text-gray-400 font-medium leading-relaxed">
                                        Ustawienia są zapisywane automatycznie dla Twojej przeglądarki.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}

function AccessibilityToggle({
    label,
    description,
    icon: Icon,
    isActive,
    onToggle
}: {
    label: string;
    description: string;
    icon: any;
    isActive: boolean;
    onToggle: () => void;
}) {
    return (
        <button
            onClick={onToggle}
            className={`group w-full p-4 rounded-2xl border transition-all duration-300 flex items-start gap-4 text-left
        ${isActive
                    ? "bg-primary/5 border-primary shadow-sm"
                    : "bg-white border-gray-100 hover:border-primary/30 hover:bg-primary/5"
                }`}
            aria-pressed={isActive}
        >
            <div className={`mt-0.5 p-2 rounded-xl transition-colors
        ${isActive ? "bg-primary text-white" : "bg-gray-50 text-gray-400 group-hover:text-primary"}
      `}>
                <Icon className="w-5 h-5" />
            </div>
            <div className="flex-1">
                <div className="flex items-center justify-between mb-0.5">
                    <span className="font-bold text-foreground transition-colors group-hover:text-primary">{label}</span>
                    <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-black uppercase tracking-tighter ${isActive ? "text-primary" : "text-gray-300"}`}>
                            {isActive ? "WŁ" : "WYŁ"}
                        </span>
                        <div className={`w-8 h-4 rounded-full relative transition-colors duration-300 ${isActive ? "bg-primary" : "bg-gray-200"}`}>
                            <div className={`absolute top-1 w-2 h-2 rounded-full bg-white transition-all duration-300 ${isActive ? "left-5" : "left-1"}`} />
                        </div>
                    </div>
                </div>
                <p className="text-xs text-gray-500 font-medium">{description}</p>
            </div>
        </button>
    );
}
