"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { gsap } from "gsap";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      gsap.to(".mobile-menu", { x: 0, duration: 0.5, ease: "power3.out" });
    } else {
      gsap.to(".mobile-menu", { x: "100%", duration: 0.5, ease: "power3.in" });
    }
  }, [isOpen]);

  const navLinks = [
    { name: "O nas", href: "#about" },
    { name: "Programy", href: "#programs" },
    { name: "Warsztaty", href: "#workshops" },
    { name: "Bezpieczeństwo", href: "#safety" },
    { name: "Aktualności", href: "#news" },
    { name: "Kontakt", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
        }`}
    >
      <div
        className="container mx-auto px-6 flex justify-between items-center transition-all duration-500 relative"
      >
        <Link href="/" className="flex items-center z-10">
          <Image
            src="/logo.svg"
            alt="Logo Fundacji Przygoda i Rozwój - Karolina Kędzior"
            width={300}
            height={120}
            className={`w-auto object-contain transition-all duration-500 ${scrolled ? "h-12 lg:h-16" : "h-16 lg:h-20"}`}
            priority
          />
        </Link>

        {/* Desktop Menu - Centered (Only on large screens to avoid overlap) */}
        <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 space-x-6 xl:space-x-8 items-center whitespace-nowrap">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-foreground hover:text-primary transition-colors font-semibold text-xs xl:text-sm tracking-wide"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Button - Right */}
        <div className="hidden lg:block z-10">
          <a
            href="#contact"
            className="btn-shine bg-primary text-white px-5 xl:px-6 py-2 xl:py-2.5 rounded-full hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-bold text-xs xl:text-sm whitespace-nowrap"
          >
            Zapisz się
          </a>
        </div>

        {/* Mobile Toggle & Tablet "Zapisz się" */}
        <div className="flex items-center gap-4 lg:hidden">
          <a
            href="#contact"
            className="hidden sm:flex btn-shine bg-primary text-white px-5 py-2 rounded-full hover:bg-opacity-90 transition-all shadow-lg font-bold text-xs"
          >
            Zapisz się
          </a>
          <button
            className="text-foreground focus:outline-none p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-7 h-7 sm:w-8 sm:h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`mobile-menu fixed top-0 right-0 h-dvh w-full sm:w-80 bg-[#FFFBF5] shadow-2xl transform transition-transform duration-500 ease-in-out lg:hidden flex flex-col justify-center items-center space-y-6 z-[60] ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-6 right-6 p-2 text-foreground"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-xl sm:text-2xl text-foreground font-semibold font-heading hover:text-primary transition-colors"
            onClick={() => setIsOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <a
          href="#contact"
          className="bg-primary text-white px-10 py-3.5 rounded-full text-lg shadow-lg btn-shine font-bold"
          onClick={() => setIsOpen(false)}
        >
          Zapisz się
        </a>
      </div>
    </nav>
  );
}
