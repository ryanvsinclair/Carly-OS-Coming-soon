'use client';

import { Vehicle } from '@/types';
import { ROAD_READINESS_STATES } from '@/lib/marketplace/roadReadinessStates';

interface RoadReadinessBadgeProps {
  vehicle: Vehicle;
}

export function RoadReadinessBadge({ vehicle }: RoadReadinessBadgeProps) {
  const state = ROAD_READINESS_STATES[vehicle.roadReadinessState];
  if (!state) return null;
  
  const colorClasses = {
    green: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    yellow: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    red: 'bg-red-500/10 text-red-500 border-red-500/20'
  };
  
  return (
    <span className={`text-xs px-2 py-1 rounded-full border ${colorClasses[state.color as keyof typeof colorClasses]}`}>
      {state.label}
    </span>
  );
}
