'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  savedVehicles: string[];
  toggleSavedVehicle: (vehicleId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [savedVehicles, setSavedVehicles] = useState<string[]>([]);
  
  const toggleSavedVehicle = (vehicleId: string) => {
    setSavedVehicles(prev => 
      prev.includes(vehicleId) 
        ? prev.filter(id => id !== vehicleId)
        : [...prev, vehicleId]
    );
  };

  return (
    <AuthContext.Provider value={{
      user: null,
      isAuthenticated: false,
      savedVehicles,
      toggleSavedVehicle
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
