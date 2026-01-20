'use client';

import { Mail, Clock, FileText } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SectionNavigation } from './SectionNavigation';

export function ProblemSection() {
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

  const problems = [
    {
      icon: Mail,
      title: 'Spam & Unwanted Contact',
      description: 'Your email and phone number shared across dozens of dealerships. Marketing calls for months.',
      delay: 'delay-100'
    },
    {
      icon: Clock,
      title: 'Time Wasted at Dealerships',
      description: 'Hours spent verifying identity, scanning documents, and waiting for approvals—every single visit.',
      delay: 'delay-200'
    },
    {
      icon: FileText,
      title: 'Repeated ID Checks',
      description: 'Scan your license again. Upload documents again. Re-enter your information again. Every. Single. Time.',
      delay: 'delay-300'
    }
  ];

  return (
    <section id="problem-section" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            The traditional process is broken
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            Buying a car shouldn't mean sacrificing your privacy or spending hours on repetitive tasks.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <div
                key={index}
                className={`group transition-all duration-700 ${problem.delay} ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <div className="bg-card border border-border rounded-2xl p-8 h-full hover:border-primary/50 transition-all hover:shadow-lg">
                  <div className="w-14 h-14 bg-red-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-red-600 dark:text-red-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{problem.title}</h3>
                  <p className="text-muted-foreground leading-relaxed font-light">
                    {problem.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        
        <SectionNavigation prevSection="hero-section" nextSection="solution-section" />
      </div>
    </section>
  );
}
