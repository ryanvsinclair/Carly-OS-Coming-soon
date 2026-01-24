'use client';

import { Dialog, DialogContent } from '@/components/ui/dialog';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ImageCarouselPopupProps {
  images: string[];
  isOpen: boolean;
  onClose: () => void;
  initialIndex?: number;
  alt?: string;
}

export function ImageCarouselPopup({ images, isOpen, onClose, initialIndex = 0, alt }: ImageCarouselPopupProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  
  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentIndex((curr) => (curr - 1 + images.length) % images.length);
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl">
        <div className="relative">
          <img 
            src={images[currentIndex]} 
            alt={alt || `Image ${currentIndex + 1}`}
            className="w-full h-auto rounded-lg"
          />
          
          {images.length > 1 && (
            <>
              <Button
                variant="outline"
                size="icon"
                className="absolute left-2 top-1/2 -translate-y-1/2"
                onClick={prev}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              
              <Button
                variant="outline"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2"
                onClick={next}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
              
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                {currentIndex + 1} / {images.length}
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
