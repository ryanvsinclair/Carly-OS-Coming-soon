export function formatVehicleMileage(mileage: number): string {
  return new Intl.NumberFormat('en-US').format(mileage) + ' km';
}
