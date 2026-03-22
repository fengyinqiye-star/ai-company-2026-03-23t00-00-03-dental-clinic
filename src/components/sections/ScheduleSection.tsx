import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import ScheduleTable from '@/components/ui/ScheduleTable';
import { clinicSchedule } from '@/data/clinic';

export default function ScheduleSection() {
  return (
    <section className="section-padding bg-bg-secondary">
      <div className="container-custom">
        <SectionTitle title="診療時間" subtitle="Schedule" />
        <div className="mx-auto max-w-2xl">
          <ScheduleTable schedule={clinicSchedule} />
          <div className="mt-8 text-center">
            <Link
              href="/access"
              className="inline-flex items-center gap-2 font-medium text-mint-600 transition-colors hover:text-mint-700"
            >
              アクセス情報はこちら
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
