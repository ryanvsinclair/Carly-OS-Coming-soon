export const analyticsAPI = {
  trackVehicleView: async (vehicleId: string) => {
    console.log('Track view:', vehicleId);
  },
  trackVehicleSave: async (vehicleId: string) => {
    console.log('Track save:', vehicleId);
  }
};
