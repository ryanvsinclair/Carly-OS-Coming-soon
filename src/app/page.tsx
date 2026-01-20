import { Header } from '@/components/landing/Header';
import { HeroSection } from '@/components/landing/HeroSection';
import { ProblemSection } from '@/components/landing/ProblemSection';
import { SolutionSection } from '@/components/landing/SolutionSection';
import { HowItWorksSection } from '@/components/landing/HowItWorksSection';
import { TimeSavedSection } from '@/components/landing/TimeSavedSection';
import { TrustLayerSection } from '@/components/landing/TrustLayerSection';
import { IdentityControlSection } from '@/components/landing/IdentityControlSection';
import { CTASection } from '@/components/landing/CTASection';
import { Footer } from '@/components/landing/Footer';

export default function Page() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <HowItWorksSection />
        <TimeSavedSection />
        <TrustLayerSection />
        <IdentityControlSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
