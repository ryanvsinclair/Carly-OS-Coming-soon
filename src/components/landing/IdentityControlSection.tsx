'use client';

import { Switch } from '@/components/ui/switch';
import { Eye, EyeOff, Lock, Mail, Phone, FileText, Heart } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SectionNavigation } from './SectionNavigation';
import { VehicleListingModal } from './VehicleListingModal';
import { useRouter } from 'next/navigation';

export function IdentityControlSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [isHoveringCard, setIsHoveringCard] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();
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
      description: 'Share your verified identity',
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

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Vehicle Card - Left Side */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            onMouseEnter={() => setIsHoveringCard(true)}
            onMouseLeave={() => setIsHoveringCard(false)}
            onClick={() => router.push('/listing/2024-bmw-m5-competition')}
          >
            <div className="rounded-xl overflow-hidden dark:bg-[#12151B] bg-[#1A1D24] h-full cursor-pointer">
              {/* Image Container */}
              <div className="relative w-full aspect-[4/3] bg-muted overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80"
                  alt="2024 BMW M5 Competition"
                  className="w-full h-full object-cover"
                />
                
                {/* Verified Badge */}
                <div className="absolute top-3 left-3 z-20">
                  <div className="flex items-center gap-1.5 bg-emerald-500 text-white text-xs font-medium px-3 py-1.5 rounded-full">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Carly Verified</span>
                  </div>
                </div>
                
                {/* Heart Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFavorited(!isFavorited);
                  }}
                  className="absolute top-3 right-3 w-9 h-9 bg-white/90 dark:bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-transform active:scale-95 z-20"
                >
                  <Heart
                    className={`w-5 h-5 transition-colors ${
                      isFavorited ? 'fill-red-500 text-red-500' : 'text-gray-700 dark:text-gray-300'
                    }`}
                  />
                </button>
                
                {/* Dealer Banner Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-r from-blue-600/40 via-blue-500/35 via-30% to-transparent to-50% backdrop-blur-sm">
                  <div className="flex items-center gap-1.5 px-4 py-2 text-xs text-white">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span className="font-medium">Premium Motors</span>
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="relative p-5 bg-[#1A1D24]">
                <div className={`transition-all duration-200 ${isHoveringCard ? 'blur-sm' : ''}`}>
                  <h3 className="text-xl font-semibold mb-2 text-white">
                    2024 BMW M5 Competition
                  </h3>
                  
                  <div className="text-3xl font-bold text-white mb-4">
                    $89,900
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 text-sm text-gray-400 mb-4">
                    <div className="flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" strokeWidth="2" />
                        <path strokeLinecap="round" strokeWidth="2" d="M12 6v6l4 2" />
                      </svg>
                      <span>12,450 miles</span>
                    </div>
                    
                    <div className="flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span>Gas</span>
                    </div>
                    
                    <div className="flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="3" strokeWidth="2" />
                        <path strokeLinecap="round" strokeWidth="2" d="M12 1v6m0 6v6M1 12h6m6 0h6" />
                      </svg>
                      <span>Automatic</span>
                    </div>
                    
                    <div className="flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                      <span>AWD</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-xs px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium">
                      Low Miles
                    </span>
                    <span className="text-xs px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium">
                      Performance
                    </span>
                  </div>
                  
                  <div className="pt-3 border-t border-gray-800 mb-3 space-y-2">
                    <div className="flex items-center gap-1.5 text-sm text-emerald-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <span>2.5 years / 37,550 miles warranty remaining</span>
                    </div>
                  </div>
                  
                  <div className="pt-3 border-t border-gray-800">
                    <div className="text-sm text-gray-400 flex items-center gap-1.5">
                      <span>Los Angeles, CA</span>
                      <span className="text-gray-600">•</span>
                      <span>12 miles away</span>
                    </div>
                  </div>
                </div>
                
                {/* Expand Listing Overlay */}
                {isHoveringCard && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="bg-[#1A1D24]/90 backdrop-blur-sm px-6 py-3 rounded-lg">
                      <span className="text-white text-sm font-medium">Expand Listing</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Permission control panel - Right Side */}
          <div
            className={`bg-card border border-border rounded-3xl p-8 md:p-10 shadow-xl transition-all duration-1000 delay-200 h-full flex flex-col ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="mb-8 pb-6 border-b border-border">
              <h3 className="text-xl font-semibold mb-2">Share with this dealer</h3>
              <p className="text-sm text-muted-foreground">Control what information Premium Motors can see</p>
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
                      <div className="ml-4 mt-1">
                        <Switch checked={isActive} onCheckedChange={() => handleToggle(item.key)} />
                      </div>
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
        </div>
        
        {/* Info callout */}
        <div
          className={`mt-8 max-w-3xl mx-auto bg-blue-500/5 border border-blue-500/20 rounded-2xl p-6 transition-all duration-1000 delay-700 ${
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
        
        <SectionNavigation prevSection="trust-layer-section" nextSection="cta-section" />
      </div>

      <VehicleListingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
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
