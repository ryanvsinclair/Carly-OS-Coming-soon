'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { SectionNavigation } from './SectionNavigation';

export function CTASection() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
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

  return (
    <section id="cta-section" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div
          className={`bg-gradient-to-br from-primary via-primary to-secondary rounded-3xl p-12 md:p-16 text-center text-white shadow-2xl transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
          }`}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
            Ready to buy a car on your terms?
          </h2>
          <p className="text-lg md:text-xl opacity-90 mb-8 font-light max-w-2xl mx-auto">
            Experience car buying the way it should be—private, fast, and transparent.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="rounded-xl text-base bg-white text-primary hover:bg-white/90 font-medium group transition-all hover:scale-[0.98] active:scale-[0.98]"
              onClick={() => setIsDialogOpen(true)}
            >
              Start Exploring
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
          
          <SectionNavigation prevSection="identity-control-section" />
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold text-center">
              Coming Soon
            </DialogTitle>
            <DialogDescription className="text-center pt-4 text-base">
              Carly is still in development. Check back on{' '}
              <span className="font-semibold text-primary">March 1st, 2026</span> to start your
              privacy-first car buying journey!
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </section>
  );
}
