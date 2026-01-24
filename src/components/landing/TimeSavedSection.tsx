'use client';

import { Clock, X, Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SectionNavigation } from './SectionNavigation';

export function TimeSavedSection() {
  const [isVisible, setIsVisible] = useState(false);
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

  const traditional = [
    'Share email/phone with every dealership',
    'Scan ID at each visit',
    'Re-enter personal information',
    'Wait for financing approval in person',
    'Receive spam calls for months',
    'Hours wasted on paperwork',
  ];

  const carly = [
    'Private messaging—no contact info shared',
    'Verify identity once at home',
    'Auto-filled forms with one click',
    'Optional pre-approved financing',
    'No spam—ever',
    'In and out in minutes',
  ];

  return (
    <section id="time-saved-section" ref={sectionRef} className="py-24 px-6 bg-muted/30 noise-texture">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Clock className="w-4 h-4" />
            Time Saved
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Hours saved. Privacy protected.
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            Compare the traditional car-buying process to Carly's streamlined approach.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Traditional Way */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="bg-card border-2 border-red-200 dark:border-red-900/50 rounded-2xl p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
                  <X className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="text-xl font-semibold">Traditional Process</h3>
              </div>

              <ul className="space-y-4">
                {traditional.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <X className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground font-light">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-border">
                <div className="text-sm text-muted-foreground">
                  Average time at dealership: <span className="font-semibold text-red-600 dark:text-red-400">3-4 hours</span>
                </div>
              </div>
            </div>
          </div>

          {/* Carly Way */}
          <div
            className={`transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="bg-card border-2 border-primary/50 rounded-2xl p-8 h-full shadow-lg shadow-primary/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">With Carly</h3>
              </div>

              <ul className="space-y-4">
                {carly.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm font-light">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-border">
                <div className="text-sm">
                  Average time at dealership: <span className="font-semibold text-primary">30-60 minutes</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stat highlights */}
        <div
          className={`grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 transition-all duration-1000 delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {[
            { value: '70%', label: 'Time Saved' },
            { value: '100%', label: 'Privacy Protected' },
            { value: '0', label: 'Spam Calls' },
          ].map((stat, index) => (
            <div key={index} className="bg-card border border-border rounded-2xl p-6 text-center shadow-sm">
              <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground font-light">{stat.label}</div>
            </div>
          ))}
        </div>
        
        <SectionNavigation prevSection="how-it-works-section" nextSection="trust-layer-section" />
      </div>
    </section>
  );
}
