'use client';

import { Shield, MessageSquare, CheckCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SectionNavigation } from './SectionNavigation';

export function SolutionSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: Shield,
      title: 'Verified Identity Layer',
      description: 'Verify your identity once. Carly securely stores your information and shares it only when you explicitly grant permission.',
    },
    {
      icon: MessageSquare,
      title: 'Private Messaging',
      description: 'Chat with dealerships without exposing your email or phone. All communication stays within Carly\'s secure platform.',
    },
    {
      icon: CheckCircle,
      title: 'One-Click Permission Sharing',
      description: 'When you\'re ready to buy, grant access to your verified identity with a single click. Revoke anytime.',
    },
  ];

  return (
    <section id="solution-section" ref={sectionRef} className="py-24 px-6 bg-muted/30 noise-texture">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            A privacy-first approach
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            Carly puts you in control of your information with an identity layer built for trust and transparency.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`transition-all duration-700 delay-${(index + 1) * 100} ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <div
                  className={`bg-card border-2 rounded-2xl p-8 h-full transition-all ${
                    hoveredCard === index
                      ? 'border-primary shadow-xl scale-[1.02]'
                      : 'border-border shadow-sm'
                  }`}
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed font-light">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Identity Layer Diagram */}
        <div
          className={`max-w-5xl mx-auto transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="bg-card border border-border rounded-3xl p-12 shadow-lg">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              {/* You */}
              <div className="flex-1 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/70 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div className="font-semibold text-lg">You</div>
                <div className="text-sm text-muted-foreground">Verified Identity</div>
              </div>

              {/* Arrow */}
              <div className="flex items-center gap-2">
                <div className="hidden md:block h-px w-24 bg-gradient-to-r from-border via-primary to-border"></div>
                <div className="md:hidden w-px h-24 bg-gradient-to-b from-border via-primary to-border"></div>
              </div>

              {/* Carly Platform */}
              <div className="flex-1 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-secondary to-secondary/70 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div className="font-semibold text-lg">Carly Platform</div>
                <div className="text-sm text-muted-foreground">Secure Identity Layer</div>
              </div>

              {/* Arrow */}
              <div className="flex items-center gap-2">
                <div className="hidden md:block h-px w-24 bg-gradient-to-r from-border via-primary to-border"></div>
                <div className="md:hidden w-px h-24 bg-gradient-to-b from-border via-primary to-border"></div>
              </div>

              {/* Dealerships */}
              <div className="flex-1 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div className="font-semibold text-lg">Dealerships</div>
                <div className="text-sm text-muted-foreground">Controlled Access</div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-border text-center">
              <p className="text-sm text-muted-foreground font-light max-w-2xl mx-auto">
                Your contact information and documents are never automatically shared. 
                Dealerships only receive what you explicitly grant access to.
              </p>
            </div>
          </div>
        </div>
        
        <SectionNavigation prevSection="problem-section" nextSection="how-it-works-section" />
      </div>
    </section>
  );
}
