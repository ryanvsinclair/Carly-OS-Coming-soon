'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Heart,
  Share2,
  MessageSquare,
  Calendar,
  Shield,
  Star,
  Send,
  X,
  ArrowLeft,
  Gauge,
  CheckCircle2,
} from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { RequestAppointmentPopup } from '@/components/test-drive/RequestAppointmentPopup';
import type { ReactNode } from 'react';

/* ===============================
   InfoCard Component
================================ */
function InfoCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: ReactNode;
}) {
  return (
    <div className="bg-white dark:bg-[#12151B] border border-[#E5E7EB] dark:border-[#1F2937] rounded-xl p-4">
      <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
        {icon}
        <span>{label}</span>
      </div>
      <div className="font-semibold text-[#0B0D10] dark:text-white">{value}</div>
    </div>
  );
}

export default function BMWListingPage() {
  const router = useRouter();

  const [isFavorited, setIsFavorited] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messageSubmitted, setMessageSubmitted] = useState(false);

  const [descExpanded, setDescExpanded] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);

  const images = [
    'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1600&q=80',
    'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1600&q=80',
    'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1600&q=80',
  ];

  return <div>Test</div>;
}
