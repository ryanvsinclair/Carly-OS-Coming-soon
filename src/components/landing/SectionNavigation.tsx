'use client';

import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface SectionNavigationProps {
  nextSection?: string;
  prevSection?: string;
}

export function SectionNavigation({ nextSection, prevSection }: SectionNavigationProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex justify-center gap-3 pt-8">
      {prevSection && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => scrollToSection(prevSection)}
          className="rounded-lg transition-all hover:scale-[0.98] active:scale-[0.98]"
        >
          <ChevronUp className="w-4 h-4 mr-1" />
          Previous
        </Button>
      )}
      {nextSection && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => scrollToSection(nextSection)}
          className="rounded-lg transition-all hover:scale-[0.98] active:scale-[0.98]"
        >
          Next
          <ChevronDown className="w-4 h-4 ml-1" />
        </Button>
      )}
    </div>
  );
}
