'use client';

import { Shield, Lock, Zap, RefreshCw, CheckCircle2, Eye } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SectionNavigation } from './SectionNavigation';

export function VerifyIdentitySection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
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
      title: 'Verify once, use everywhere',
      description: 'Your verified identity travels with you across all dealerships on Carly. No repeated paperwork.',
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-500/10',
    },
    {
      icon: Lock,
      title: 'Private by default, shared by choice',
      description: 'Your real identity stays protected. You control exactly what information dealers can see.',
      color: 'text-violet-600 dark:text-violet-400',
      bg: 'bg-violet-500/10',
    },
    {
      icon: Zap,
      title: 'Faster approvals, fewer delays',
      description: 'Pre-verified buyers get priority. Skip the waiting room and move straight to negotiation.',
      color: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-500/10',
    },
    {
      icon: RefreshCw,
      title: 'Security without sacrifice',
      description: 'Fraud protection that works for you, not against you. Stay safe without giving up convenience.',
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-500/10',
    },
  ];

  return (
    <section id="verify-identity-section" ref={sectionRef} className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-20 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Shield className="w-4 h-4" />
            Trust Without Oversharing
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Verify your identity
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-light">
            Control your data, don't surrender it. Verification protects you, empowers you, and makes buying easier — not harder.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left: Visual representation */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative">
              {/* Central shield */}
              <div className="bg-card border-2 border-primary/20 rounded-3xl p-12 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
                
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-24 h-24 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 animate-pulse">
                    <Shield className="w-12 h-12 text-primary" />
                  </div>
                  
                  <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2">Identity Verified</h3>
                  <p className="text-sm text-muted-foreground mb-8">
                    Your information is secure and ready to share
                  </p>
                  
                  {/* Trust indicators */}
                  <div className="grid grid-cols-3 gap-4 w-full">
                    <div className="bg-muted/50 rounded-xl p-3">
                      <Lock className="w-5 h-5 text-primary mx-auto mb-1" />
                      <div className="text-xs text-muted-foreground">Encrypted</div>
                    </div>
                    <div className="bg-muted/50 rounded-xl p-3">
                      <Eye className="w-5 h-5 text-primary mx-auto mb-1" />
                      <div className="text-xs text-muted-foreground">Private</div>
                    </div>
                    <div className="bg-muted/50 rounded-xl p-3">
                      <RefreshCw className="w-5 h-5 text-primary mx-auto mb-1" />
                      <div className="text-xs text-muted-foreground">Reusable</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating trust badges */}
              <div className="absolute -top-4 -right-4 bg-green-500/10 border border-green-500/20 rounded-2xl px-4 py-2 text-sm font-medium text-green-600 dark:text-green-400">
                Verified Buyer
              </div>
              <div className="absolute -bottom-4 -left-4 bg-blue-500/10 border border-blue-500/20 rounded-2xl px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                Protected Identity
              </div>
            </div>
          </div>

          {/* Right: Feature list */}
          <div
            className={`transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className={`bg-card border border-border rounded-2xl p-6 transition-all duration-300 cursor-pointer hover:shadow-lg ${
                      activeFeature === index ? 'ring-2 ring-primary/50 shadow-lg' : ''
                    }`}
                    onMouseEnter={() => setActiveFeature(index)}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-6 h-6 ${feature.color}`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold mb-2">{feature.title}</h4>
                        <p className="text-sm text-muted-foreground font-light leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          className={`max-w-4xl mx-auto bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20 rounded-3xl p-10 text-center transition-all duration-1000 delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ownership over your identity
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto font-light">
            Your verified identity is yours to control. Grant access, revoke access, and always know who has your information.
          </p>
          <button className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-medium hover:bg-primary/90 transition-all duration-150 active:scale-98 shadow-lg">
            Get Started with Carly
          </button>
        </div>

        <SectionNavigation prevSection="solution-section" nextSection="identity-control-section" />
      </div>
    </section>
  );
}
