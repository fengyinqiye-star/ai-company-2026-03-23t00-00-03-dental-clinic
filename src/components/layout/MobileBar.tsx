'use client';

import Link from 'next/link';
import { Phone, Calendar } from 'lucide-react';
import { clinicInfo } from '@/data/clinic';

export default function MobileBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex border-t border-gray-200 bg-white md:hidden">
      <a
        href={`tel:${clinicInfo.telephone}`}
        className="flex flex-1 items-center justify-center gap-2 py-3 text-sm font-medium text-text-primary transition-colors hover:bg-gray-50"
      >
        <Phone className="h-5 w-5 text-mint-500" />
        電話予約
      </a>
      <div className="w-px bg-gray-200" />
      <Link
        href="/reservation"
        className="flex flex-1 items-center justify-center gap-2 bg-mint-500 py-3 text-sm font-medium text-white transition-colors hover:bg-mint-600"
      >
        <Calendar className="h-5 w-5" />
        WEB予約
      </Link>
    </div>
  );
}
