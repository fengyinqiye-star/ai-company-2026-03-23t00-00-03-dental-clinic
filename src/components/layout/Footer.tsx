import Link from 'next/link';
import { Instagram, Phone, MapPin } from 'lucide-react';
import { clinicInfo, clinicSchedule } from '@/data/clinic';
import { navItems } from '@/data/navigation';
import ScheduleTable from '@/components/ui/ScheduleTable';

export default function Footer() {
  return (
    <footer className="bg-text-primary text-white">
      <div className="container-custom py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* 医院情報 */}
          <div>
            <h3 className="mb-4 text-lg font-bold">{clinicInfo.name}</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span>〒{clinicInfo.postalCode}<br />{clinicInfo.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <a href={`tel:${clinicInfo.telephone}`} className="hover:text-mint-300">
                  {clinicInfo.telephone}
                </a>
              </p>
            </div>
            {clinicInfo.instagram && (
              <a
                href={clinicInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm text-gray-300 transition-colors hover:text-mint-300"
              >
                <Instagram className="h-5 w-5" />
                Instagram
              </a>
            )}
          </div>

          {/* 診療時間 */}
          <div>
            <h3 className="mb-4 text-lg font-bold">診療時間</h3>
            <div className="text-gray-300">
              <ScheduleTable schedule={clinicSchedule} compact />
            </div>
          </div>

          {/* ページリンク */}
          <div>
            <h3 className="mb-4 text-lg font-bold">ページ一覧</h3>
            <ul className="space-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-300 transition-colors hover:text-mint-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/reservation"
                  className="text-gray-300 transition-colors hover:text-mint-300"
                >
                  WEB予約
                </Link>
              </li>
            </ul>
          </div>

          {/* WEB予約 */}
          <div>
            <h3 className="mb-4 text-lg font-bold">WEB予約</h3>
            <p className="mb-4 text-sm text-gray-300">
              24時間いつでもご予約いただけます。
            </p>
            <Link
              href="/reservation"
              className="inline-block rounded-button bg-mint-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-mint-600"
            >
              WEB予約はこちら
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
          <p>&copy; 2026 {clinicInfo.name} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
