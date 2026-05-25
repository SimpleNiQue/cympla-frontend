"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { AnimatedSphere } from "./animated-sphere";

const words = ["innovate", "grow", "succeed", "thrive"];

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const wordIndexRef = useRef(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const current = wordIndexRef.current;
      const next = (current + 1) % words.length;
      wordIndexRef.current = next;
      setPrevIndex(current);
      setWordIndex(next);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Animated sphere background */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] lg:w-[800px] lg:h-[800px] opacity-40 pointer-events-none">
        <AnimatedSphere />
      </div>
      
      {/* Subtle grid lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        {[...Array(8)].map((_, i) => (
          <div
            key={`h-${i}`}
            className="absolute h-px bg-foreground/10"
            style={{
              top: `${12.5 * (i + 1)}%`,
              left: 0,
              right: 0,
            }}
          />
        ))}
        {[...Array(12)].map((_, i) => (
          <div
            key={`v-${i}`}
            className="absolute w-px bg-foreground/10"
            style={{
              left: `${8.33 * (i + 1)}%`,
              top: 0,
              bottom: 0,
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-32 lg:py-40">
        {/* Eyebrow */}
        <div 
          className={`mb-8 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground">
            <span className="w-8 h-px bg-foreground/30" />
            Digital Solutions & Consultancy
          </span>
        </div>
        
        {/* Main headline */}
        <div className="mb-12">
          <h1 
            className={`text-[clamp(3rem,12vw,10rem)] font-display leading-[0.9] tracking-tight transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="block">Digital solutions</span>
            <span className="block">
              to help you{" "}
              <span className="relative inline-block">
                {/* overflow-hidden clips char-in/out translateY without shifting layout */}
                <span className="relative inline-block overflow-hidden align-bottom">
                  {/* Invisible longest-word placeholder locks container width */}
                  <span aria-hidden="true" className="invisible pointer-events-none select-none">
                    {words.reduce((a, b) => (a.length >= b.length ? a : b))}
                  </span>
                  {/* Current word — entering */}
                  <span key={`in-${wordIndex}`} className="absolute inset-0 inline-flex">
                    {words[wordIndex].split("").map((char, i) => (
                      <span
                        key={i}
                        className="inline-block animate-char-in"
                        style={{ animationDelay: `${i * 50}ms` }}
                      >
                        {char}
                      </span>
                    ))}
                  </span>
                  {/* Previous word — exiting */}
                  {prevIndex !== null && (
                    <span key={`out-${prevIndex}`} className="absolute inset-0 inline-flex" aria-hidden="true">
                      {words[prevIndex].split("").map((char, i) => (
                        <span
                          key={i}
                          className="inline-block animate-char-out"
                          style={{ animationDelay: `${i * 25}ms` }}
                        >
                          {char}
                        </span>
                      ))}
                    </span>
                  )}
                </span>
                <span className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-cympla-blue/20 to-cympla-cyan/20" />
              </span>
            </span>
          </h1>
        </div>
        
        {/* Description */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-end">
          <p 
            className={`text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-xl transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            From custom websites and mobile apps to CRM systems and digital marketing. 
            We help organizations of all sizes transform and scale.
          </p>
          
          {/* CTAs */}
          <div 
            className={`flex flex-col sm:flex-row items-start gap-4 transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-cympla-blue to-cympla-cyan hover:opacity-90 text-white px-8 h-14 text-base rounded-full group"
            >
              Get a Free Consultation
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="h-14 px-8 text-base rounded-full border-cympla-blue/30 hover:bg-cympla-blue/5 hover:border-cympla-blue/50"
            >
              View Our Work
            </Button>
          </div>
        </div>
        
      </div>
      
      {/* Stats marquee - full width outside container */}
      <div 
        className={`absolute bottom-24 left-0 right-0 transition-all duration-700 delay-500 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex gap-16 marquee whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-16">
              {[
                { value: "150+", label: "projects delivered", company: "WORLDWIDE" },
                { value: "98%", label: "client satisfaction", company: "VERIFIED" },
                { value: "12+", label: "years experience", company: "INDUSTRY" },
                { value: "50+", label: "active clients", company: "TRUSTED" },
              ].map((stat) => (
                <div key={`${stat.company}-${i}`} className="flex items-baseline gap-4">
                  <span className="text-4xl lg:text-5xl font-display">{stat.value}</span>
                  <span className="text-sm text-muted-foreground">
                    {stat.label}
                    <span className="block font-mono text-xs mt-1">{stat.company}</span>
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      
      {/* Scroll indicator */}
      
    </section>
  );
}
