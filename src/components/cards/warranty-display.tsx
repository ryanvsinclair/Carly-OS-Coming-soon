'use client';

import { Shield } from 'lucide-react';

interface WarrantyDisplayProps {
  text: string;
}

export function WarrantyDisplay({ text }: WarrantyDisplayProps) {
  if (!text) return null;
  
  return (
    <div className="flex items-center gap-1 text-xs text-emerald-500">
      <Shield className="w-3 h-3" />
      <span>{text}</span>
    </div>
  );
}
