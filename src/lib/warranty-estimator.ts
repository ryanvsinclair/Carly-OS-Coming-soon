import { Vehicle } from '@/types';

export function calculateWarrantyEstimates(vehicle: Vehicle) {
  return {
    hasWarranty: vehicle.year >= new Date().getFullYear() - 3,
    monthsRemaining: Math.max(0, 36 - (new Date().getFullYear() - vehicle.year) * 12)
  };
}

export function getWarrantySummaryText(vehicle: Vehicle): string {
  const estimates = calculateWarrantyEstimates(vehicle);
  if (!estimates.hasWarranty) return '';
  return `${estimates.monthsRemaining} months remaining`;
}
