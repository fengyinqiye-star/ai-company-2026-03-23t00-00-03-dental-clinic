import type { Metadata } from 'next';
import { Phone, MapPin, Car, Train } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import ScheduleTable from '@/components/ui/ScheduleTable';
import GoogleMap from '@/components/ui/GoogleMap';
import FadeIn from '@/components/animation/FadeIn';
import CTABanner from '@/components/sections/CTABanner';
import { clinicInfo, clinicSchedule } from '@/data/clinic';

export const metadata: Metadata = {
  title: '診療時間・アクセス',
  description:
    'なかむら歯科クリニックの診療時間・アクセス情報。最寄り駅から徒歩5分、駐車場完備。WEB予約は24時間受付。',
};

export default function AccessPage() {
  return (
    <>
      <section className="section-padding">
        <div className="container-custom">
          <SectionTitle title="診療時間・アクセス" subtitle="Access" />

          <div className="mx-auto max-w-4xl">
            {/* Schedule */}
            <FadeIn>
              <div className="mb-12 rounded-card bg-white p-6 shadow-card lg:p-8">
                <h3 className="mb-6 text-lg font-bold text-text-primary">診療時間</h3>
                <ScheduleTable schedule={clinicSchedule} />
              </div>
            </FadeIn>

            {/* Access Info */}
            <FadeIn delay={0.1}>
              <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-card bg-white p-6 shadow-card">
                  <h3 className="mb-4 text-lg font-bold text-text-primary">医院情報</h3>
                  <dl className="space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-mint-500" />
                      <div>
                        <dt className="font-medium text-text-primary">住所</dt>
                        <dd className="mt-1 text-text-secondary">
                          〒{clinicInfo.postalCode}
                          <br />
                          {clinicInfo.address}
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-5 w-5 flex-shrink-0 text-mint-500" />
                      <div>
                        <dt className="font-medium text-text-primary">電話番号</dt>
                        <dd className="mt-1">
                          <a
                            href={`tel:${clinicInfo.telephone}`}
                            className="text-mint-600 hover:text-mint-700"
                          >
                            {clinicInfo.telephone}
                          </a>
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Train className="mt-0.5 h-5 w-5 flex-shrink-0 text-mint-500" />
                      <div>
                        <dt className="font-medium text-text-primary">最寄り駅</dt>
                        <dd className="mt-1 text-text-secondary">
                          {clinicInfo.nearestStation}
                          <br />
                          徒歩{clinicInfo.walkMinutes}分
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Car className="mt-0.5 h-5 w-5 flex-shrink-0 text-mint-500" />
                      <div>
                        <dt className="font-medium text-text-primary">駐車場</dt>
                        <dd className="mt-1 text-text-secondary">{clinicInfo.parking}</dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="overflow-hidden rounded-card shadow-card">
                  <GoogleMap address={clinicInfo.address} />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
