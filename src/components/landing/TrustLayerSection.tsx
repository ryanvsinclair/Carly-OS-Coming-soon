'use client';

import { Building2, Car, MessageSquareText } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SectionNavigation } from './SectionNavigation';

export function TrustLayerSection() {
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

  const trustFeatures = [
    {
      icon: Building2,
      title: 'Real Dealerships',
      description: 'Only verified dealerships with legal business information and accountable staff members.',
      details: ['Business verification', 'Staff accountability', 'Licensed dealers only'],
    },
    {
      icon: Car,
      title: 'VIN-Verified Vehicles',
      description: 'Every vehicle is anchored to a VIN-decoded record with normalized specs and history.',
      details: ['Accurate specifications', 'Vehicle history preserved', 'No fake listings'],
    },
    {
      icon: MessageSquareText,
      title: 'Persistent Conversations',
      description: 'All communication is saved and tied to the vehicle. No more "what did we agree on?"',
      details: ['Full conversation history', 'Transparent negotiations', 'No miscommunication'],
    },
  ];

  return (
    <section id="trust-layer-section" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-600 dark:text-green-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Trust & Transparency
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Built on trust, not hype
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            Carly is designed to eliminate uncertainty at every step of the car-buying process.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {trustFeatures.map((feature, index) => {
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
                  className={`bg-card border border-border rounded-2xl p-8 h-full transition-all ${
                    hoveredCard === index
                      ? 'shadow-2xl -translate-y-1'
                      : 'shadow-sm'
                  }`}
                >
                  <div className="w-14 h-14 bg-green-500/10 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-green-600 dark:text-green-400" />
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed font-light mb-6">
                    {feature.description}
                  </p>

                  <ul className="space-y-2">
                    {feature.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                        <span className="text-muted-foreground font-light">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional trust statement */}
        <div
          className={`mt-16 max-w-4xl mx-auto bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/20 rounded-3xl p-10 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center">
            <h3 className="text-2xl font-semibold mb-4">
              Not a classifieds site. A trust-first marketplace.
            </h3>
            <p className="text-muted-foreground leading-relaxed font-light max-w-2xl mx-auto">
              Carly aligns incentives with successful transactions, not pageviews. 
              No anonymous sellers. No scam-friendly flows. No data scraping. 
              Just real vehicles, real dealers, and real conversations.
            </p>
          </div>
        </div>
        
        <SectionNavigation prevSection="time-saved-section" nextSection="identity-control-section" />
      </div>
    </section>
  );
}
