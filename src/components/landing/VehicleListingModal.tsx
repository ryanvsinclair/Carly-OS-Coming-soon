'use client';

import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Lock, Heart, Share2, MessageSquare, Calendar, Shield, Star, X, Send } from 'lucide-react';
import { useState } from 'react';

interface VehicleListingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function VehicleListingModal({ isOpen, onClose }: VehicleListingModalProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false);
  const [message, setMessage] = useState('');

  const images = [
    'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80',
    'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1200&q=80'
  ];

  return (
    <>
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] w-full max-h-[95vh] h-full p-0 overflow-hidden">
        <div className="flex flex-col h-full overflow-y-auto">
          {/* Header with Back Button */}
          <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b px-4 py-3">
            <Button variant="ghost" size="sm" onClick={onClose} className="gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </Button>
          </div>

          {/* Image Carousel */}
          <div className="relative w-full aspect-[16/9] bg-black">
            <img
              src={images[currentImageIndex]}
              alt="2024 BMW M4 Competition"
              className="w-full h-full object-cover"
            />
            
            {/* Verified Badge */}
            <div className="absolute top-4 left-4 z-20">
              <div className="flex items-center gap-1.5 bg-emerald-500 text-white text-xs font-medium px-3 py-1.5 rounded-full">
                <Lock className="w-3.5 h-3.5" />
                <span>Carly Verified</span>
              </div>
            </div>

            {/* Heart & Share Buttons */}
            <div className="absolute top-4 right-4 z-20 flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFavorited(!isFavorited);
                }}
                className="w-10 h-10 bg-white/90 dark:bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
              >
                <Heart
                  className={`w-5 h-5 transition-colors ${
                    isFavorited ? 'fill-red-500 text-red-500' : 'text-gray-700 dark:text-gray-300'
                  }`}
                />
              </button>
              <button className="w-10 h-10 bg-white/90 dark:bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-transform active:scale-95">
                <Share2 className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>
            </div>

            {/* Image Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`h-1.5 rounded-full transition-all ${
                    index === currentImageIndex ? 'w-8 bg-white' : 'w-1.5 bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 bg-background">
            <div className="max-w-4xl mx-auto px-6 py-8">
              {/* Title & Badges */}
              <div className="mb-6">
                <h1 className="text-3xl md:text-4xl font-bold mb-3 text-primary">
                  2024 BMW M4 Competition
                </h1>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/10">
                    Fresh Listing
                  </Badge>
                  <Badge className="bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20 hover:bg-blue-500/10">
                    Low Mileage
                  </Badge>
                </div>
              </div>

              {/* Price */}
              <div className="text-4xl md:text-5xl font-bold mb-8">
                $95,000
              </div>

              {/* Overview Section */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Overview</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="bg-muted/50 rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" strokeWidth="2" />
                        <path strokeLinecap="round" strokeWidth="2" d="M12 6v6l4 2" />
                      </svg>
                      <span>Mileage</span>
                    </div>
                    <div className="font-semibold">1,200 mi</div>
                  </div>

                  <div className="bg-muted/50 rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                      <Calendar className="w-4 h-4" />
                      <span>Year</span>
                    </div>
                    <div className="font-semibold">2024</div>
                  </div>

                  <div className="bg-muted/50 rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span>Transmission</span>
                    </div>
                    <div className="font-semibold">Automatic</div>
                  </div>

                  <div className="bg-muted/50 rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span>Fuel Type</span>
                    </div>
                    <div className="font-semibold">Gasoline</div>
                  </div>

                  <div className="bg-muted/50 rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="3" strokeWidth="2" />
                        <path strokeLinecap="round" strokeWidth="2" d="M12 1v6m0 6v6M1 12h6m6 0h6" />
                      </svg>
                      <span>Body Type</span>
                    </div>
                    <div className="font-semibold">Coupe</div>
                  </div>

                  <div className="bg-muted/50 rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                      <span>Location</span>
                    </div>
                    <div className="font-semibold">Miami, FL</div>
                  </div>
                </div>

                {/* Warranty Badge */}
                <div className="mt-4 flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl px-4 py-3">
                  <Shield className="w-4 h-4" />
                  <span className="font-medium">Factory warranty available</span>
                  <Badge variant="secondary" className="ml-auto">Estimated</Badge>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Description</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Brand new M4 Competition with M xDrive. Ultimate driving machine.
                </p>
              </div>

              {/* Features */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>M xDrive</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>Carbon Fiber Roof</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>Harman Kardon</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>Adaptive M Suspension</span>
                  </div>
                </div>
              </div>

              {/* Additional Details */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Additional Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Exterior Color</div>
                    <div className="font-semibold">Brooklyn Grey</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Interior Color</div>
                    <div className="font-semibold">Merino Leather</div>
                  </div>
                </div>
              </div>

              {/* Dealer Section */}
              <div className="bg-card border border-border rounded-2xl p-6 mb-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-lg font-bold text-primary">P</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Premium Auto Group</h3>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium">8.5</span>
                          <span className="text-muted-foreground">(189)</span>
                        </div>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs">Carly 8.5</Badge>
                  </div>
                  <div className="text-right text-sm">
                    <div className="text-muted-foreground">1 views</div>
                    <div className="text-muted-foreground">0 saves</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button className="w-full gap-2" size="lg" onClick={() => setIsMessageDialogOpen(true)}>
                    <MessageSquare className="w-4 h-4" />
                    Message Seller
                  </Button>
                  <Button variant="outline" className="w-full" size="lg">
                    Request Appointment
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>

      {/* Message Seller Dialog */}
      {isMessageDialogOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsMessageDialogOpen(false);
              setMessage('');
            }
          }}
        >
          <div className="bg-background rounded-lg shadow-xl max-w-lg w-full mx-4 overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-semibold">Message Seller</h2>
              <button
                onClick={() => {
                  setIsMessageDialogOpen(false);
                  setMessage('');
                }}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="p-4 space-y-4">
              {/* Vehicle Info */}
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80"
                  alt="2024 BMW M4 Competition"
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div>
                  <h3 className="font-semibold">2024 BMW M4 Competition</h3>
                  <p className="text-sm text-muted-foreground">$95,000</p>
                </div>
              </div>

              {/* Dealer Info */}
              <div className="flex items-center gap-2 py-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="font-bold text-primary">P</span>
                </div>
                <div>
                  <p className="font-semibold">Premium Auto Group</p>
                  <p className="text-xs text-muted-foreground">Dealer</p>
                </div>
              </div>

              {/* Message Input */}
              <div>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                      e.preventDefault();
                      if (message.trim()) {
                        console.log('Sending message:', message);
                        setIsMessageDialogOpen(false);
                        setMessage('');
                      }
                    }
                  }}
                  placeholder="Ask about availability, pricing, or schedule a viewing..."
                  className="w-full h-32 p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Press Ctrl + Enter to send
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center gap-3 p-4 border-t">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setIsMessageDialogOpen(false);
                  setMessage('');
                }}
              >
                Cancel
              </Button>
              <Button
                className="flex-1 gap-2"
                disabled={!message.trim()}
                onClick={() => {
                  if (message.trim()) {
                    console.log('Sending message:', message);
                    setIsMessageDialogOpen(false);
                    setMessage('');
                  }
                }}
              >
                <Send className="w-4 h-4" />
                Send Message
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
