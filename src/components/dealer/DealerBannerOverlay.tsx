'use client';

import { Vehicle } from '@/types';

interface DealerBannerOverlayProps {
  vehicle: Vehicle;
}

export function DealerBannerOverlay({ vehicle }: DealerBannerOverlayProps) {
  if (!vehicle.dealerInfo) return null;
  
  return (
    <div className="absolute top-2 left-2 bg-white/95 dark:bg-black/95 px-3 py-1 rounded-lg text-xs font-medium z-10">
      {vehicle.dealerInfo.name}
    </div>
  );
}
