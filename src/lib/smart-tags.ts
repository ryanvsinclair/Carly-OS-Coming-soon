import { Vehicle } from '@/types';

export function generateVehicleTags(vehicle: Vehicle): string[] {
  const tags: string[] = [];
  
  if (vehicle.carlyVerified) tags.push('Verified');
  if (vehicle.mileage < 50000) tags.push('Low Mileage');
  if (vehicle.fuelType === 'electric') tags.push('Electric');
  if (vehicle.roadReady) tags.push('Road Ready');
  
  return tags;
}

export function getTagStyle(tag: string): string {
  const styles: Record<string, string> = {
    'Verified': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    'Low Mileage': 'bg-green-500/10 text-green-500 border-green-500/20',
    'Electric': 'bg-purple-500/10 text-purple-500 border-purple-500/20',
    'Road Ready': 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  };
  
  return styles[tag] || 'bg-gray-500/10 text-gray-500 border-gray-500/20';
}
