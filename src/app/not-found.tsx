import CTAButton from '@/components/ui/CTAButton';

export default function NotFound() {
  return (
    <section className="section-padding">
      <div className="container-custom text-center">
        <h1 className="mb-4 text-6xl font-bold text-mint-300">404</h1>
        <h2 className="mb-4 text-2xl font-bold text-text-primary">
          ページが見つかりません
        </h2>
        <p className="mb-8 text-text-secondary">
          お探しのページは移動または削除された可能性があります。
        </p>
        <CTAButton href="/" variant="secondary">
          トップページに戻る
        </CTAButton>
      </div>
    </section>
  );
}
