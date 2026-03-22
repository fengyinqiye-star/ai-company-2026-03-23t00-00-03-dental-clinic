import type { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';
import CTAButton from '@/components/ui/CTAButton';
import { clinicInfo } from '@/data/clinic';

export const metadata: Metadata = {
  title: '予約完了',
  description: 'WEB予約を受け付けました。',
};

export default function ReservationThanksPage() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="mx-auto max-w-lg text-center">
          <div className="mb-6 flex justify-center">
            <CheckCircle className="h-16 w-16 text-mint-500" />
          </div>
          <h1 className="mb-4 text-2xl font-bold text-text-primary md:text-3xl">
            ご予約を受け付けました
          </h1>
          <p className="mb-6 leading-relaxed text-text-secondary">
            WEB予約をいただきありがとうございます。
            <br />
            予約内容を確認のうえ、2営業日以内にお電話またはメールにてご連絡いたします。
          </p>

          <div className="mb-8 rounded-card bg-mint-50 p-6 text-left text-sm">
            <p className="mb-2 font-medium text-text-primary">ご注意</p>
            <ul className="space-y-1 text-text-secondary">
              <li>・WEB予約は仮予約です。医院からの確認連絡をもって予約確定となります。</li>
              <li>・メールアドレスをご入力いただいた方には、受付完了メールをお送りしています。</li>
              <li>
                ・ご不明点がございましたら、お電話（
                <a href={`tel:${clinicInfo.telephone}`} className="text-mint-600">
                  {clinicInfo.telephone}
                </a>
                ）にてお問い合わせください。
              </li>
            </ul>
          </div>

          <CTAButton href="/" variant="secondary">
            トップページに戻る
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
