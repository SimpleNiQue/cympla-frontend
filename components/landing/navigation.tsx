"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Services", href: "#services" },
  { name: "How it works", href: "#how-it-works" },
  { name: "About", href: "#about" },
  { name: "Pricing", href: "#pricing" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed z-50 transition-all duration-500 ${
        isScrolled 
          ? "top-4 left-4 right-4" 
          : "top-0 left-0 right-0"
      }`}
    >
      <nav 
        className={`mx-auto transition-all duration-500 ${
          isScrolled || isMobileMenuOpen
            ? "bg-background/80 backdrop-blur-xl border border-foreground/10 rounded-2xl shadow-lg max-w-[1200px]"
            : "bg-transparent max-w-[1400px]"
        }`}
      >
        <div 
          className={`flex items-center justify-between transition-all duration-500 px-6 lg:px-8 ${
            isScrolled ? "h-14" : "h-20"
          }`}
        >
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <img
              src="/images/cympla-logo.png"
              alt="Cympla"
              className={`transition-all duration-500 ${isScrolled ? "h-8 w-8" : "h-10 w-10"} rounded-full object-cover`}
            />
            <span className={`font-mono tracking-tight transition-all duration-500 ${isScrolled ? "text-xl" : "text-2xl"}`}>Cympla</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-foreground/70 hover:text-foreground transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-cympla-blue transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              size="sm"
              className={`bg-gradient-to-r from-cympla-blue to-cympla-cyan hover:opacity-90 text-white rounded-full transition-all duration-500 ${isScrolled ? "px-4 h-8 text-xs" : "px-6"}`}
            >
              Get a Free Consultation
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 text-foreground"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu - Full Screen Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-background z-50 transition-all duration-500 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Header row inside overlay */}
        <div className="flex items-center justify-between px-6 h-20 border-b border-foreground/10">
          <a href="#" className="flex items-center gap-3" onClick={() => setIsMobileMenuOpen(false)}>
            <img
              src="/images/cympla-logo.png"
              alt="Cympla"
              className="h-9 w-9 rounded-full object-cover"
            />
            <span className="font-mono text-xl tracking-tight">Cympla</span>
          </a>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-center w-10 h-10 border border-foreground/10 rounded-full text-foreground hover:bg-foreground/5 transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col px-8 pt-12 gap-2">
          {navLinks.map((link, i) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-4xl font-display text-foreground hover:text-muted-foreground py-3 border-b border-foreground/5 transition-all duration-500 ${
                isMobileMenuOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: isMobileMenuOpen ? `${i * 75}ms` : "0ms" }}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`absolute bottom-0 left-0 right-0 p-8 transition-all duration-500 ${
            isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: isMobileMenuOpen ? "320ms" : "0ms" }}
        >
          <Button
            className="w-full bg-gradient-to-r from-cympla-blue to-cympla-cyan text-white rounded-full h-14 text-base"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Get a Free Consultation
          </Button>
        </div>
      </div>
    </header>
  );
}
