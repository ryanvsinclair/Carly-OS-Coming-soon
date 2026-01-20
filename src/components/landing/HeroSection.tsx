'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SectionNavigation } from './SectionNavigation';

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Small delay to ensure initial state is rendered before fade-in
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero-section"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center pt-16 noise-texture overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 py-20 text-center">
        <div
          className={`transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6">
            Buy a car without
            <br />
            <span className="text-primary">giving up your privacy</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed font-light">
            Carly is a vehicle marketplace where you can message dealerships, negotiate, finalize purchases, book test drives, and schedule service appointments—all with identity privacy first. No more random credit checks or spam calls.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="outline" 
              className="rounded-xl text-base"
              onClick={() => {
                document.getElementById('problem-section')?.scrollIntoView({ 
                  behavior: 'smooth' 
                });
              }}
            >
              Why We Exist
            </Button>
          </div>

          <SectionNavigation nextSection="problem-section" />
        </div>


      </div>
    </section>
  );
}
