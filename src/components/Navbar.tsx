"use client";

import Link from "next/link";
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
    { name: "O mnie", href: "#about" },
    { name: "Warsztaty", href: "#workshops" },
    { name: "Metodyka", href: "#methodology" },
    { name: "Kontakt", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? "py-4" : "py-6"
        }`}
    >
      <div
        className={`mx-auto px-6 flex justify-between items-center transition-all duration-500 relative z-[70] ${scrolled
          ? "bg-white/80 glass shadow-lg rounded-full max-w-5xl py-3 px-8 border border-white/40"
          : "container bg-transparent border border-transparent"
          }`}
      >
        <Link href="/" className="text-2xl font-bold text-primary tracking-tight font-heading">
          Karolina Kędzior
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-foreground hover:text-primary transition-colors font-medium text-sm tracking-wide"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#contact"
            className="btn-shine bg-primary text-white px-6 py-2.5 rounded-full hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-medium text-sm"
          >
            Zapisz się
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button
            className="text-foreground focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-8 h-8"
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
        className="mobile-menu fixed top-0 right-0 h-dvh w-full md:w-3/4 bg-[#FFFBF5] shadow-2xl transform translate-x-full md:hidden flex flex-col justify-center items-center space-y-8 z-[60]"
      >
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="text-2xl text-foreground font-semibold font-heading"
            onClick={() => setIsOpen(false)}
          >
            {link.name}
          </Link>
        ))}
        <Link
          href="#contact"
          className="bg-primary text-white px-8 py-3 rounded-full text-xl shadow-lg btn-shine"
          onClick={() => setIsOpen(false)}
        >
          Zapisz się
        </Link>
      </div>
    </nav>
  );
}
