"use client";

import { useEffect, useState, useRef } from "react";
import { Shield, Lock, FileText, Users } from "lucide-react";

const securityFeatures = [
  {
    icon: Shield,
    title: "Secure coding practices",
    description:
      "Every project is built following OWASP guidelines — protection against injection, XSS, CSRF, and other common vulnerabilities baked in from day one.",
  },
  {
    icon: Lock,
    title: "Data privacy by default",
    description:
      "We handle your data and your users' data with care. Sensitive information is encrypted, never logged unnecessarily, and never shared with third parties.",
  },
  {
    icon: FileText,
    title: "NDA & confidentiality",
    description:
      "Every engagement begins with a mutual NDA. Your business logic, source code, and client data stay yours — always.",
  },
  {
    icon: Users,
    title: "Responsible access control",
    description:
      "We follow least-privilege principles during development. Access to production systems is limited, audited, and revoked promptly at project close.",
  },
];

const practices = ["OWASP Top 10", "Mutual NDA", "Encrypted delivery", "GDPR-aware builds"];

export function SecuritySection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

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
    <section id="security" ref={sectionRef} className="relative py-24 lg:py-32 bg-foreground/[0.02] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              Security
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
              Your project,
              <br />
              protected.
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              We take security seriously at every stage — from the first line of code
              to handover. No vague claims, just responsible practices built into how we work.
            </p>

            {/* Practices */}
            <div className="flex flex-wrap gap-3">
              {practices.map((practice, index) => (
                <span
                  key={practice}
                  className={`px-4 py-2 border border-foreground/10 text-sm font-mono transition-all duration-500 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: `${index * 50 + 200}ms` }}
                >
                  {practice}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Features */}
          <div className="grid gap-6">
            {securityFeatures.map((feature, index) => (
              <div
                key={feature.title}
                className={`p-6 border border-foreground/10 hover:border-foreground/20 transition-all duration-500 group ${
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-10 h-10 flex items-center justify-center border border-foreground/10 group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1 group-hover:translate-x-1 transition-transform duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
