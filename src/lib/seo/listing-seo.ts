import { Vehicle } from '@/types';

export function generateImageAlt(vehicle: Vehicle): string {
  return `${vehicle.year} ${vehicle.make} ${vehicle.model}`;
}

export function buildListingSlug(vehicle: Vehicle): string {
  return `/listing/${vehicle.id}`;
}
