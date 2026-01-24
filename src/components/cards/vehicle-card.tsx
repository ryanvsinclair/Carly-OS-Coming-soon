'use client';

import { Vehicle } from '@/types';
import { Heart, MapPin, Gauge, Calendar, X, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { formatVehicleMileage } from '@/lib/units';
import { generateVehicleTags, getTagStyle } from '@/lib/smart-tags';
import { useRouter } from 'next/navigation';
import { analyticsAPI } from '@/lib/api/analytics';
import { hideListing } from '@/lib/api/taste-learning';
import { WarrantyDisplay } from '@/components/cards/warranty-display';
import { calculateWarrantyEstimates, getWarrantySummaryText } from '@/lib/warranty-estimator';
import { DealerBannerOverlay } from '@/components/dealer/DealerBannerOverlay';
import { ImageCarouselPopup } from '@/components/ui/image-carousel-popup';
import { generateImageAlt, buildListingSlug } from '@/lib/seo/listing-seo';
import { RoadReadinessBadge } from '@/components/listing/MarketplaceModeBadge';

interface VehicleCardProps {
  vehicle: Vehicle;
  onSave?: (vehicleId: string) => void;
  isSaved?: boolean;
  onClick?: () => void;
  showSaveButton?: boolean;
  onHide?: (vehicleId: string) => void;
}

export function VehicleCard({ vehicle, onSave, isSaved, onClick, showSaveButton = true, onHide }: VehicleCardProps) {
  const router = useRouter();
  const { savedVehicles, toggleSavedVehicle } = useAuth();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isHiding, setIsHiding] = useState(false);
  const [carouselOpen, setCarouselOpen] = useState(false);
  
  const saved = isSaved ?? savedVehicles?.includes(vehicle.id);
  const tags = generateVehicleTags(vehicle);
  const warrantyText = getWarrantySummaryText(vehicle);

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (onSave) {
      onSave(vehicle.id);
    } else {
      toggleSavedVehicle(vehicle.id);
    }
    
    analyticsAPI.trackVehicleSave(vehicle.id);
  };

  const handleHide = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    setIsHiding(true);
    
    try {
      await hideListing(vehicle.id);
      
      setTimeout(() => {
        onHide?.(vehicle.id);
      }, 300);
    } catch (error) {
      console.error('Failed to hide listing:', error);
      setIsHiding(false);
    }
  };

  const handleClick = () => {
    analyticsAPI.trackVehicleView(vehicle.id);
    if (onClick) {
      onClick();
    } else {
      router.push(buildListingSlug(vehicle));
    }
  };

  const handleImageClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCarouselOpen(true);
  };

  return (
    <>
      <div
        className={cn(
          "group relative rounded-xl overflow-hidden cursor-pointer",
          "transition-all duration-200",
          "dark:bg-[#12151B] bg-[#1A1D24]",
          isHiding && "opacity-0 scale-95"
        )}
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container - 4:3 Aspect Ratio */}
        <div className="relative w-full aspect-[4/3] bg-muted overflow-hidden">
          <DealerBannerOverlay vehicle={vehicle} />
          
          <img
            src={vehicle.images[0]}
            alt={generateImageAlt(vehicle)}
            className={cn(
              "w-full h-full object-cover transition-all duration-300",
              imageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105",
              isHovered && "blur-sm"
            )}
            onLoad={() => setImageLoaded(true)}
          />
          
          {/* Expand Images Overlay */}
          {isHovered && (
            <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
              <div className="bg-[#1A1D24]/90 backdrop-blur-sm px-6 py-3 rounded-lg">
                <span className="text-white text-sm font-medium">Expand Images</span>
              </div>
            </div>
          )}
          
          {/* Verified Badge - Top Left */}
          {vehicle.carlyVerified && (
            <div className="absolute top-3 left-3 z-20">
              <div className="flex items-center gap-1.5 bg-emerald-500 text-white text-xs font-medium px-3 py-1.5 rounded-full">
                <Shield className="w-3.5 h-3.5" />
                <span>Carly Verified</span>
              </div>
            </div>
          )}
          
          {/* Save Button - Top Right */}
          {showSaveButton && (
            <button
              onClick={handleSave}
              className={cn(
                "absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-sm transition-all z-20",
                "bg-[#1A1D24]/90 hover:bg-[#1A1D24]"
              )}
            >
              <Heart className={cn("w-5 h-5 text-white", saved && "fill-white")} />
            </button>
          )}
          
          {/* Hide Button */}
          {onHide && (
            <button
              onClick={handleHide}
              className="absolute top-14 right-3 p-2 rounded-full bg-[#1A1D24]/90 backdrop-blur-sm hover:bg-[#1A1D24] transition-all z-20"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          )}
        </div>
        
        {/* Content - Dark Background */}
        <div className="relative p-5 bg-[#1A1D24]">
          <div className={cn(
            "transition-all duration-200",
            isHovered && "blur-sm"
          )}>
            {/* Title */}
            <h3 className="text-xl font-semibold mb-2 text-white">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h3>
            
            {/* Price */}
            <div className="text-3xl font-bold text-white mb-4">
              ${vehicle.price.toLocaleString()}
            </div>
            
            {/* Details Row */}
            <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
              <div className="flex items-center gap-1.5">
                <Gauge className="w-4 h-4" />
                <span>{formatVehicleMileage(vehicle.mileage)}</span>
              </div>
              
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                <span>{vehicle.year}</span>
              </div>
            </div>
            
            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium"
                >
                  {tag}
                </span>
              ))}
              <RoadReadinessBadge vehicle={vehicle} />
            </div>
            
            {/* Warranty */}
            {warrantyText && (
              <div className="mt-3 pt-3 border-t border-gray-800">
                <div className="flex items-center gap-1.5 text-sm text-blue-400">
                  <Shield className="w-4 h-4" />
                  <span>{warrantyText}</span>
                </div>
              </div>
            )}
            
            {/* Location */}
            <div className="mt-3 pt-3 border-t border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-sm text-gray-400">
                <MapPin className="w-4 h-4" />
                <span>{vehicle.location}</span>
              </div>
            </div>
          </div>
          
          {/* Expand Listing Overlay */}
          {isHovered && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-[#1A1D24]/90 backdrop-blur-sm px-6 py-3 rounded-lg">
                <span className="text-white text-sm font-medium">Expand Listing</span>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Image Carousel Popup */}
      <ImageCarouselPopup
        images={vehicle.images}
        isOpen={carouselOpen}
        onClose={() => setCarouselOpen(false)}
        alt={generateImageAlt(vehicle)}
      />
    </>
  );
}
