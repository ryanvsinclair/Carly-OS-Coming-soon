'use client';

import { Switch } from '@/components/ui/switch';
import { Eye, EyeOff, Lock, Mail, Phone, FileText } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SectionNavigation } from './SectionNavigation';

export function IdentityControlSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [permissions, setPermissions] = useState({
    email: false,
    phone: false,
    identity: false,
    documents: false,
  });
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

  const handleToggle = (key: keyof typeof permissions) => {
    setPermissions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const permissionItems = [
    {
      key: 'email' as const,
      icon: Mail,
      title: 'Email Address',
      description: 'Allow this dealership to see your email',
    },
    {
      key: 'phone' as const,
      icon: Phone,
      title: 'Phone Number',
      description: 'Allow this dealership to call or text you',
    },
    {
      key: 'identity' as const,
      icon: Lock,
      title: 'Verified Identity',
      description: 'Share your verified identity for bill of sale',
    },
    {
      key: 'documents' as const,
      icon: FileText,
      title: 'Financing Documents',
      description: 'Share income documents for financing approval',
    },
  ];

  return (
    <section id="identity-control-section" ref={sectionRef} className="py-24 px-6 bg-muted/30 noise-texture">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Lock className="w-4 h-4" />
            Granular Control
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            You control what's shared
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            Grant and revoke access to your information with simple toggles. Nothing is shared automatically.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Permission control panel */}
          <div
            className={`bg-card border border-border rounded-3xl p-8 md:p-10 shadow-xl transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Building2Icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="font-semibold">Premium Motors</div>
                <div className="text-sm text-muted-foreground">2024 Tesla Model 3</div>
              </div>
            </div>

            <div className="space-y-6">
              {permissionItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = permissions[item.key];
                
                return (
                  <div
                    key={item.key}
                    className={`transition-all duration-500 delay-${(index + 3) * 100} ${
                      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                    }`}
                  >
                    <div
                      className={`flex items-start justify-between p-5 rounded-2xl transition-all ${
                        isActive
                          ? 'bg-primary/5 border-2 border-primary/50'
                          : 'bg-muted/50 border-2 border-transparent'
                      }`}
                    >
                      <div className="flex items-start gap-4 flex-1">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                            isActive ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium mb-1">{item.title}</div>
                          <div className="text-sm text-muted-foreground font-light">
                            {item.description}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleToggle(item.key)}
                        className="ml-4 mt-1"
                      >
                        <Switch checked={isActive} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                {Object.values(permissions).some(Boolean) ? (
                  <>
                    <Eye className="w-4 h-4" />
                    <span>Sharing {Object.values(permissions).filter(Boolean).length} item(s)</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="w-4 h-4" />
                    <span>Nothing shared</span>
                  </>
                )}
              </div>
              <button
                onClick={() => setPermissions({ email: false, phone: false, identity: false, documents: false })}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Revoke All
              </button>
            </div>
          </div>

          {/* Info callout */}
          <div
            className={`mt-8 bg-blue-500/5 border border-blue-500/20 rounded-2xl p-6 transition-all duration-1000 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-sm">
                <span className="font-medium">Your data, your rules.</span>
                <span className="text-muted-foreground font-light"> You can change these permissions at any time. Dealerships are notified when you grant or revoke access.</span>
              </div>
            </div>
          </div>
        </div>
        
        <SectionNavigation prevSection="trust-layer-section" nextSection="cta-section" />
      </div>
    </section>
  );
}

function Building2Icon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  );
}
