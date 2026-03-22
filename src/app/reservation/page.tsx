import type { Metadata } from 'next';
import SectionTitle from '@/components/ui/SectionTitle';
import ReservationForm from '@/components/form/ReservationForm';
import { clinicInfo } from '@/data/clinic';

export const metadata: Metadata = {
  title: 'WEB予約',
  description:
    'なかむら歯科クリニックのWEB予約。24時間受付。ご希望の日時を選んでお気軽にご予約ください。',
};

export default function ReservationPage() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <SectionTitle title="WEB予約" subtitle="Reservation" />

        <div className="mx-auto max-w-2xl">
          <div className="mb-8 rounded-card bg-mint-50 p-4 text-sm text-text-secondary">
            <p className="font-medium text-text-primary">ご予約について</p>
            <ul className="mt-2 space-y-1">
              <li>
                ・WEB予約は仮予約です。医院からの確認連絡をもって予約確定となります。
              </li>
              <li>・2営業日以内にお電話またはメールにてご連絡いたします。</li>
              <li>
                ・お急ぎの場合は、お電話（
                <a href={`tel:${clinicInfo.telephone}`} className="text-mint-600">
                  {clinicInfo.telephone}
                </a>
                ）にてご予約ください。
              </li>
            </ul>
          </div>

          <div className="rounded-card bg-white p-6 shadow-card lg:p-8">
            <ReservationForm />
          </div>
        </div>
      </div>
    </section>
  );
}
