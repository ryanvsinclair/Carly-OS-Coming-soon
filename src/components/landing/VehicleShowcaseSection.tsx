'use client';

import { VehicleCard } from '@/components/cards/vehicle-card';
import { Vehicle } from '@/types';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const mockVehicles: Vehicle[] = [
  {
    id: 'bmw-m5-2024',
    listingId: 1000,
    carlyListingId: 'CL-1000',
    make: 'BMW',
    model: 'M5 Competition',
    year: 2024,
    price: 125900,
    mileage: 2400,
    location: 'Los Angeles, CA',
    images: ['https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1200&q=80'],
    description: 'Brand new M5 Competition with M xDrive. Ultimate executive sports sedan.',
    features: ['M xDrive', 'Carbon Ceramic Brakes', 'Bowers & Wilkins', 'Executive Package'],
    sellerId: 's0',
    sellerName: 'Elite Motors Beverly Hills',
    sellerType: 'dealer',
    condition: 'excellent',
    transmission: 'automatic',
    fuelType: 'gasoline',
    bodyType: 'Sedan',
    exteriorColor: 'Frozen Marina Bay Blue',
    interiorColor: 'Black Merino Leather',
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20',
    region: 'US',
    carlyVerified: true,
    marketLane: 'retail',
    roadReady: true,
    inspected: true,
    runningStatus: 'running',
    roadReadinessState: 'ready',
    marketplaceMode: 'retail',
    running: true,
    inspectionUploaded: true,
    issueSeverity: 'none',
    dealerInfo: {
      name: 'Elite Motors Beverly Hills',
      verified: true
    }
  },
  {
    id: 'v1',
    listingId: 1001,
    carlyListingId: 'CL-1001',
    make: 'Chevrolet',
    model: 'Corvette',
    year: 2023,
    price: 38500,
    mileage: 4000,
    location: 'Denver, CO',
    images: ['https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1200&q=80'],
    description: 'Stunning sports car with very low mileage',
    features: ['Carbon Fiber Package', 'Performance Exhaust', 'Magnetic Ride Control'],
    sellerId: 's1',
    sellerName: 'Elite Sports Cars',
    sellerType: 'dealer',
    condition: 'excellent',
    transmission: 'automatic',
    fuelType: 'gasoline',
    bodyType: 'Coupe',
    exteriorColor: 'Purple Metallic',
    interiorColor: 'Black',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    region: 'US',
    carlyVerified: true,
    marketLane: 'retail',
    roadReady: true,
    inspected: true,
    runningStatus: 'running',
    roadReadinessState: 'ready',
    marketplaceMode: 'retail',
    running: true,
    inspectionUploaded: true,
    issueSeverity: 'none',
    dealerInfo: {
      name: 'Elite Sports Cars',
      verified: true
    }
  },
  {
    id: 'v2',
    listingId: 1002,
    carlyListingId: 'CL-1002',
    make: 'Tesla',
    model: 'Model 3',
    year: 2023,
    price: 45900,
    mileage: 15000,
    location: 'Vancouver, BC',
    images: ['https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80'],
    description: 'Low mileage electric vehicle',
    features: ['Autopilot', 'Premium Sound', 'Glass Roof'],
    sellerId: 's2',
    sellerName: 'EV Motors',
    sellerType: 'dealer',
    condition: 'excellent',
    transmission: 'automatic',
    fuelType: 'electric',
    bodyType: 'Sedan',
    exteriorColor: 'White',
    interiorColor: 'White',
    createdAt: '2024-01-16',
    updatedAt: '2024-01-16',
    region: 'CA',
    carlyVerified: true,
    marketLane: 'retail',
    roadReady: true,
    inspected: true,
    runningStatus: 'running',
    roadReadinessState: 'ready',
    marketplaceMode: 'retail',
    running: true,
    inspectionUploaded: true,
    issueSeverity: 'none',
    dealerInfo: {
      name: 'EV Motors',
      verified: true
    }
  },
  {
    id: 'v3',
    listingId: 1003,
    carlyListingId: 'CL-1003',
    make: 'Honda',
    model: 'CR-V',
    year: 2021,
    price: 32900,
    mileage: 48000,
    location: 'Montreal, QC',
    images: ['https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80'],
    description: 'Reliable SUV with great fuel economy',
    features: ['AWD', 'Lane Assist', 'Apple CarPlay'],
    sellerId: 's3',
    sellerName: 'Honda City',
    sellerType: 'dealer',
    condition: 'good',
    transmission: 'automatic',
    fuelType: 'gasoline',
    bodyType: 'SUV',
    exteriorColor: 'Blue',
    interiorColor: 'Beige',
    createdAt: '2024-01-14',
    updatedAt: '2024-01-14',
    region: 'CA',
    carlyVerified: true,
    marketLane: 'retail',
    roadReady: true,
    inspected: true,
    runningStatus: 'running',
    roadReadinessState: 'ready',
    marketplaceMode: 'retail',
    running: true,
    inspectionUploaded: true,
    issueSeverity: 'minor',
    dealerInfo: {
      name: 'Honda City',
      verified: true
    }
  }
];

export function VehicleShowcaseSection() {
  const [vehicles, setVehicles] = useState(mockVehicles);
  const router = useRouter();

  const handleHide = (vehicleId: string) => {
    setVehicles(prev => prev.filter(v => v.id !== vehicleId));
  };

  const handleCardClick = (vehicleId: string) => {
    if (vehicleId === 'bmw-m5-2024') {
      router.push('/listing/2024-bmw-m5-competition');
    } else {
      router.push(`/listing/${vehicleId}`);
    }
  };

  return (
    <section id="vehicle-showcase" className="py-20 noise-texture">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Browse with <span className="text-primary">Confidence</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every listing is verified. Every conversation is private. Every dealer is real.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              showSaveButton={true}
              onHide={handleHide}
              onClick={() => handleCardClick(vehicle.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
