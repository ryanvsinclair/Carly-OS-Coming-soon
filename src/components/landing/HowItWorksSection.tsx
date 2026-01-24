'use client';

import { Search, MessageCircle, ShieldCheck, Share2, ShoppingCart } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SectionNavigation } from './SectionNavigation';

export function HowItWorksSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);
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

  const steps = [
    {
      icon: Search,
      title: 'Discover',
      description: 'Browse verified vehicles from real dealerships. All VIN-decoded with accurate specs.',
    },
    {
      icon: MessageCircle,
      title: 'Chat',
      description: 'Message dealerships privately without sharing your email or phone number.',
    },
    {
      icon: ShieldCheck,
      title: 'Verify',
      description: 'Complete identity verification once at home—no scanning at the dealership.',
    },
    {
      icon: Share2,
      title: 'Share',
      description: 'Grant access to your verified identity with one click when you\'re ready.',
    },
    {
      icon: ShoppingCart,
      title: 'Buy',
      description: 'Complete the purchase faster with pre-filled forms and optional pre-approved financing.',
    },
  ];

  return (
    <section id="how-it-works-section" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            How Carly works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            A streamlined process from discovery to purchase—designed for privacy and speed.
          </p>
        </div>

        <div className="relative">
          {/* Timeline connector - desktop */}
          <div className="hidden md:block absolute top-20 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

          <div className="grid md:grid-cols-5 gap-8 md:gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  onMouseEnter={() => setActiveStep(index)}
                  onMouseLeave={() => setActiveStep(null)}
                  className={`relative transition-all duration-700 delay-${(index + 1) * 100} ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                >
                  {/* Vertical connector - mobile */}
                  {index < steps.length - 1 && (
                    <div className="md:hidden absolute left-8 top-20 bottom-0 w-px bg-gradient-to-b from-border to-transparent"></div>
                  )}

                  <div className="relative">
                    <div
                      className={`w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center transition-all ${
                        activeStep === index
                          ? 'bg-primary scale-110 shadow-lg shadow-primary/25'
                          : 'bg-primary/10'
                      }`}
                    >
                      <Icon
                        className={`w-8 h-8 transition-colors ${
                          activeStep === index ? 'text-white' : 'text-primary'
                        }`}
                      />
                    </div>
                    
                    <div className="text-center">
                      <div
                        className={`text-sm font-semibold mb-1 transition-colors ${
                          activeStep === index ? 'text-primary' : ''
                        }`}
                      >
                        {index + 1}. {step.title}
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed font-light px-2">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Additional context */}
        <div
          className={`mt-16 max-w-3xl mx-auto bg-card border border-border rounded-2xl p-8 shadow-sm transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Complete Control, Zero Spam</h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-light">
                Throughout the entire process, your email and phone number remain private. 
                You decide when and with whom to share your verified identity—and you can revoke access at any time.
              </p>
            </div>
          </div>
        </div>
        
        <SectionNavigation prevSection="solution-section" nextSection="time-saved-section" />
      </div>
    </section>
  );
}
