export type VehicleCondition = 'excellent' | 'good' | 'fair' | 'poor';
export type MarketLane = 'retail' | 'wholesale' | 'parts';
export type RoadReadinessState = 'ready' | 'needs_work' | 'parts_only';
export type MarketplaceMode = 'retail' | 'wholesale' | 'parts';
export type RunningStatus = 'running' | 'not_running' | 'unknown';
export type IssueSeverity = 'none' | 'minor' | 'moderate' | 'major';
export type IntendedUse = 'daily_driver' | 'project' | 'parts' | 'export';

export interface AsIsDisclosure {
  acknowledged: boolean;
  acknowledgedAt?: string;
}

export interface DealerInfo {
  name: string;
  logo?: string;
  verified: boolean;
  rating?: number;
}

export interface Vehicle {
  id: string;
  listingId: number;
  carlyListingId: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  location: string;
  images: string[];
  description: string;
  features: string[];
  sellerId: string;
  sellerName: string;
  sellerType: 'private' | 'dealer';
  condition: VehicleCondition;
  transmission: 'automatic' | 'manual';
  fuelType: 'gasoline' | 'diesel' | 'electric' | 'hybrid';
  bodyType: string;
  exteriorColor: string;
  interiorColor: string;
  vin?: string;
  createdAt: string;
  updatedAt: string;
  dealerInfo?: DealerInfo;
  region: 'CA' | 'US';
  viewCount?: number;
  saveCount?: number;
  priceHistory?: Array<{ price: number; date: string }>;
  carlyVerified?: boolean;
  marketLane: MarketLane;
  roadReady: boolean;
  inspected: boolean;
  runningStatus: RunningStatus;
  asIsDisclosure?: AsIsDisclosure;
  roadReadinessState: RoadReadinessState;
  marketplaceMode: MarketplaceMode;
  running: boolean;
  inspectionUploaded: boolean;
  inspectionFileUrl?: string;
  issueSeverity: IssueSeverity;
  estimatedFixes?: string[];
  intendedUse?: IntendedUse[];
  disclosureAcknowledgedAt?: string;
  dealerId?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  savedVehicles?: string[];
}
