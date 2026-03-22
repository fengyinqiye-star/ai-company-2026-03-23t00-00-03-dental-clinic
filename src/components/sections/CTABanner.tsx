import CTAButton from '@/components/ui/CTAButton';

export default function CTABanner() {
  return (
    <section className="bg-mint-500 py-16 lg:py-20">
      <div className="container-custom text-center">
        <h2 className="mb-4 text-2xl font-bold text-white md:text-3xl">
          初めての方もお気軽にどうぞ
        </h2>
        <p className="mb-8 text-mint-100">
          WEB予約は24時間受付。お電話でのご予約も承っております。
        </p>
        <CTAButton href="/reservation" variant="outline" size="lg">
          WEB予約する
        </CTAButton>
      </div>
    </section>
  );
}
