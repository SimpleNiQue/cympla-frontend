"use client";

import { useEffect, useRef, useState } from "react";

const features = [
  {
    number: "01",
    title: "Custom Web Development",
    description: "Stunning, high-performance websites tailored to your brand. From corporate sites to e-commerce platforms, we build digital experiences that convert.",
    visual: "web",
  },
  {
    number: "02",
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications that your users will love. iOS, Android, or both - we deliver seamless mobile experiences.",
    visual: "mobile",
  },
  {
    number: "03",
    title: "CRM & Business Systems",
    description: "Custom CRM solutions and business management systems that streamline your operations and boost productivity.",
    visual: "crm",
  },
  {
    number: "04",
    title: "Digital Marketing & SEO",
    description: "Comprehensive SEO, social media management, and digital marketing strategies that drive traffic and grow your online presence.",
    visual: "seo",
  },
];

function DeployVisual() {
  return (
    <svg viewBox="0 0 200 160" className="w-full h-full">
      <defs>
        <linearGradient id="webGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a8cff" />
          <stop offset="100%" stopColor="#00d4ff" />
        </linearGradient>
      </defs>
      
      {/* Browser window */}
      <rect x="25" y="20" width="150" height="110" rx="6" fill="none" stroke="url(#webGradient)" strokeWidth="2" />
      
      {/* Browser header */}
      <rect x="25" y="20" width="150" height="20" rx="6" fill="url(#webGradient)" opacity="0.2" />
      <circle cx="40" cy="30" r="4" fill="#1a8cff" opacity="0.6" />
      <circle cx="55" cy="30" r="4" fill="#00d4ff" opacity="0.6" />
      <circle cx="70" cy="30" r="4" fill="#1a8cff" opacity="0.4" />
      
      {/* URL bar */}
      <rect x="85" y="26" width="80" height="8" rx="2" fill="url(#webGradient)" opacity="0.3" />
      
      {/* Website content - Header */}
      <rect x="35" y="50" width="60" height="8" rx="2" fill="url(#webGradient)" opacity="0.8">
        <animate attributeName="width" values="40;60;40" dur="2s" repeatCount="indefinite" />
      </rect>
      
      {/* Navigation */}
      <rect x="110" y="50" width="55" height="6" rx="1" fill="url(#webGradient)" opacity="0.4" />
      
      {/* Hero section */}
      <rect x="35" y="68" width="130" height="25" rx="3" fill="url(#webGradient)" opacity="0.15">
        <animate attributeName="opacity" values="0.15;0.25;0.15" dur="3s" repeatCount="indefinite" />
      </rect>
      
      {/* Content blocks */}
      <rect x="35" y="100" width="38" height="22" rx="2" fill="url(#webGradient)" opacity="0.3" />
      <rect x="80" y="100" width="38" height="22" rx="2" fill="url(#webGradient)" opacity="0.3" />
      <rect x="125" y="100" width="38" height="22" rx="2" fill="url(#webGradient)" opacity="0.3" />
      
      {/* Cursor */}
      <g>
        <path d="M 140 85 L 140 100 L 147 95 L 152 102" stroke="url(#webGradient)" strokeWidth="2" fill="none">
          <animateMotion dur="3s" repeatCount="indefinite" path="M 0 0 L -20 10 L 10 -5 L 0 0" />
        </path>
      </g>
    </svg>
  );
}

function AIVisual() {
  return (
    <svg viewBox="0 0 200 160" className="w-full h-full">
      <defs>
        <linearGradient id="mobileGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a8cff" />
          <stop offset="100%" stopColor="#00d4ff" />
        </linearGradient>
      </defs>
      
      {/* Phone frame */}
      <rect x="65" y="10" width="70" height="140" rx="10" fill="none" stroke="url(#mobileGradient)" strokeWidth="2" />
      
      {/* Screen */}
      <rect x="70" y="25" width="60" height="110" rx="4" fill="url(#mobileGradient)" opacity="0.1" />
      
      {/* Notch */}
      <rect x="90" y="15" width="20" height="6" rx="3" fill="url(#mobileGradient)" opacity="0.5" />
      
      {/* App header */}
      <rect x="75" y="32" width="50" height="8" rx="2" fill="url(#mobileGradient)" opacity="0.6">
        <animate attributeName="opacity" values="0.6;0.9;0.6" dur="2s" repeatCount="indefinite" />
      </rect>
      
      {/* App content cards */}
      <rect x="75" y="48" width="50" height="25" rx="4" fill="url(#mobileGradient)" opacity="0.3">
        <animate attributeName="y" values="48;46;48" dur="3s" repeatCount="indefinite" />
      </rect>
      <rect x="75" y="78" width="50" height="25" rx="4" fill="url(#mobileGradient)" opacity="0.25">
        <animate attributeName="y" values="78;76;78" dur="3s" begin="0.2s" repeatCount="indefinite" />
      </rect>
      
      {/* Bottom navigation */}
      <circle cx="85" cy="118" r="5" fill="url(#mobileGradient)" opacity="0.5" />
      <circle cx="100" cy="118" r="5" fill="url(#mobileGradient)" opacity="0.8" />
      <circle cx="115" cy="118" r="5" fill="url(#mobileGradient)" opacity="0.5" />
      
      {/* Home indicator */}
      <rect x="90" y="140" width="20" height="4" rx="2" fill="url(#mobileGradient)" opacity="0.4" />
      
      {/* Touch ripple */}
      <circle cx="100" cy="65" r="8" fill="none" stroke="url(#mobileGradient)" strokeWidth="1" opacity="0">
        <animate attributeName="r" values="5;25" dur="1.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;0" dur="1.5s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

function CollabVisual() {
  return (
    <svg viewBox="0 0 200 160" className="w-full h-full">
      <defs>
        <linearGradient id="crmGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a8cff" />
          <stop offset="100%" stopColor="#00d4ff" />
        </linearGradient>
      </defs>
      
      {/* Central dashboard */}
      <rect x="55" y="30" width="90" height="70" rx="4" fill="none" stroke="url(#crmGradient)" strokeWidth="2" />
      
      {/* Dashboard header */}
      <rect x="55" y="30" width="90" height="15" rx="4" fill="url(#crmGradient)" opacity="0.2" />
      <text x="65" y="41" fontSize="8" fill="#1a8cff" fontFamily="monospace">CRM</text>
      
      {/* Stats cards */}
      <rect x="60" y="50" width="35" height="20" rx="2" fill="url(#crmGradient)" opacity="0.25">
        <animate attributeName="opacity" values="0.25;0.4;0.25" dur="2s" repeatCount="indefinite" />
      </rect>
      <rect x="100" y="50" width="40" height="20" rx="2" fill="url(#crmGradient)" opacity="0.25">
        <animate attributeName="opacity" values="0.25;0.4;0.25" dur="2s" begin="0.3s" repeatCount="indefinite" />
      </rect>
      
      {/* Chart line */}
      <path d="M 60 90 L 75 82 L 90 86 L 105 75 L 120 78 L 135 70" stroke="url(#crmGradient)" strokeWidth="2" fill="none">
        <animate attributeName="stroke-dasharray" values="0,100;100,0" dur="2s" repeatCount="indefinite" />
      </path>
      
      {/* User nodes */}
      <circle cx="35" cy="80" r="12" fill="none" stroke="url(#crmGradient)" strokeWidth="2" />
      <circle cx="35" cy="75" r="5" fill="url(#crmGradient)" opacity="0.5" />
      <path d="M 28 88 Q 35 82 42 88" stroke="url(#crmGradient)" strokeWidth="2" fill="none" />
      
      <circle cx="165" cy="80" r="12" fill="none" stroke="url(#crmGradient)" strokeWidth="2" />
      <circle cx="165" cy="75" r="5" fill="url(#crmGradient)" opacity="0.5" />
      <path d="M 158 88 Q 165 82 172 88" stroke="url(#crmGradient)" strokeWidth="2" fill="none" />
      
      {/* Connection lines */}
      <line x1="47" y1="80" x2="55" y2="65" stroke="url(#crmGradient)" strokeWidth="1" strokeDasharray="3 2">
        <animate attributeName="stroke-dashoffset" values="0;-10" dur="1s" repeatCount="indefinite" />
      </line>
      <line x1="145" y1="65" x2="153" y2="80" stroke="url(#crmGradient)" strokeWidth="1" strokeDasharray="3 2">
        <animate attributeName="stroke-dashoffset" values="0;-10" dur="1s" repeatCount="indefinite" />
      </line>
      
      {/* Pipeline stages */}
      <g transform="translate(55, 110)">
        <rect x="0" y="0" width="20" height="25" rx="2" fill="url(#crmGradient)" opacity="0.4" />
        <rect x="25" y="5" width="20" height="20" rx="2" fill="url(#crmGradient)" opacity="0.5" />
        <rect x="50" y="10" width="20" height="15" rx="2" fill="url(#crmGradient)" opacity="0.6" />
        <rect x="75" y="15" width="15" height="10" rx="2" fill="url(#crmGradient)" opacity="0.8" />
      </g>
    </svg>
  );
}

function SecurityVisual() {
  return (
    <svg viewBox="0 0 200 160" className="w-full h-full">
      <defs>
        <linearGradient id="seoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a8cff" />
          <stop offset="100%" stopColor="#00d4ff" />
        </linearGradient>
      </defs>
      
      {/* Search bar */}
      <rect x="30" y="25" width="140" height="30" rx="15" fill="none" stroke="url(#seoGradient)" strokeWidth="2" />
      <circle cx="55" cy="40" r="8" fill="none" stroke="url(#seoGradient)" strokeWidth="2" />
      <line x1="61" y1="46" x2="68" y2="53" stroke="url(#seoGradient)" strokeWidth="2" />
      <rect x="75" y="36" width="80" height="8" rx="4" fill="url(#seoGradient)" opacity="0.3" />
      
      {/* Rising chart */}
      <g transform="translate(30, 70)">
        <path d="M 0 60 L 30 50 L 60 55 L 90 35 L 120 25 L 140 10" stroke="url(#seoGradient)" strokeWidth="3" fill="none" strokeLinecap="round">
          <animate attributeName="stroke-dasharray" values="0,200;200,0" dur="2s" repeatCount="indefinite" />
        </path>
        
        {/* Data points */}
        <circle cx="0" cy="60" r="4" fill="#1a8cff" opacity="0.8">
          <animate attributeName="r" values="4;6;4" dur="2s" begin="0s" repeatCount="indefinite" />
        </circle>
        <circle cx="30" cy="50" r="4" fill="#1a8cff" opacity="0.8">
          <animate attributeName="r" values="4;6;4" dur="2s" begin="0.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="60" cy="55" r="4" fill="#00b8e6" opacity="0.8">
          <animate attributeName="r" values="4;6;4" dur="2s" begin="0.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="90" cy="35" r="4" fill="#00d4ff" opacity="0.8">
          <animate attributeName="r" values="4;6;4" dur="2s" begin="0.6s" repeatCount="indefinite" />
        </circle>
        <circle cx="120" cy="25" r="4" fill="#00d4ff" opacity="0.8">
          <animate attributeName="r" values="4;6;4" dur="2s" begin="0.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="140" cy="10" r="5" fill="url(#seoGradient)">
          <animate attributeName="r" values="5;8;5" dur="1.5s" repeatCount="indefinite" />
        </circle>
      </g>
      
      {/* Social icons */}
      <g transform="translate(35, 145)">
        <rect x="0" y="0" width="25" height="12" rx="2" fill="url(#seoGradient)" opacity="0.4" />
        <rect x="32" y="0" width="25" height="12" rx="2" fill="url(#seoGradient)" opacity="0.5" />
        <rect x="64" y="0" width="25" height="12" rx="2" fill="url(#seoGradient)" opacity="0.6" />
        <rect x="96" y="0" width="25" height="12" rx="2" fill="url(#seoGradient)" opacity="0.7" />
      </g>
      
      {/* Upward arrow indicator */}
      <g transform="translate(160, 85)">
        <path d="M 0 20 L 10 0 L 20 20" stroke="url(#seoGradient)" strokeWidth="2" fill="none">
          <animate attributeName="transform" values="translate(0,0);translate(0,-5);translate(0,0)" dur="1s" repeatCount="indefinite" />
        </path>
        <text y="35" x="2" fontSize="10" fill="#00d4ff" fontFamily="monospace">+150%</text>
      </g>
    </svg>
  );
}

function AnimatedVisual({ type }: { type: string }) {
  switch (type) {
    case "web":
      return <DeployVisual />;
    case "mobile":
      return <AIVisual />;
    case "crm":
      return <CollabVisual />;
    case "seo":
      return <SecurityVisual />;
    default:
      return <DeployVisual />;
  }
}

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`group relative transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 py-12 lg:py-20 border-b border-foreground/10">
        {/* Number */}
        <div className="shrink-0">
          <span className="font-mono text-sm text-muted-foreground">{feature.number}</span>
        </div>
        
        {/* Content */}
        <div className="flex-1 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-3xl lg:text-4xl font-display mb-4 group-hover:translate-x-2 transition-transform duration-500">
              {feature.title}
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {feature.description}
            </p>
          </div>
          
          {/* Visual */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-48 h-40 text-foreground">
              <AnimatedVisual type={feature.visual} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeaturesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 lg:mb-24">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            Our Services
          </span>
          <h2
            className={`text-4xl lg:text-6xl font-display tracking-tight transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            End-to-end digital
            <br />
            <span className="text-muted-foreground">solutions.</span>
          </h2>
        </div>

        {/* Features List */}
        <div>
          {features.map((feature, index) => (
            <FeatureCard key={feature.number} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
