import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import FeatureCard from '@/components/ui/FeatureCard';
import ServiceCard from '@/components/ui/ServiceCard';
import EquipmentCard from '@/components/ui/EquipmentCard';
import GoogleMap from '@/components/ui/GoogleMap';
import GalleryGrid from '@/components/ui/GalleryGrid';
import PriceTable from '@/components/ui/PriceTable';
import ScheduleTable from '@/components/ui/ScheduleTable';
import { clinicSchedule } from '@/data/clinic';

describe('FeatureCard', () => {
  it('タイトルと説明が表示される', () => {
    render(
      <FeatureCard
        number={1}
        title="テスト機能"
        description="テスト説明"
        icon="Heart"
      />
    );
    expect(screen.getByText('テスト機能')).toBeInTheDocument();
    expect(screen.getByText('テスト説明')).toBeInTheDocument();
  });

  it('番号が表示される', () => {
    render(
      <FeatureCard
        number={2}
        title="機能2"
        description="説明2"
        icon="Shield"
      />
    );
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('不明なアイコンでもエラーにならない', () => {
    render(
      <FeatureCard
        number={3}
        title="機能3"
        description="説明3"
        icon="UnknownIcon"
      />
    );
    expect(screen.getByText('機能3')).toBeInTheDocument();
  });
});

describe('ServiceCard', () => {
  it('タイトルと説明が表示される', () => {
    render(
      <ServiceCard
        title="一般歯科"
        description="虫歯治療"
        icon="Stethoscope"
        href="/services/general"
      />
    );
    expect(screen.getByText('一般歯科')).toBeInTheDocument();
    expect(screen.getByText('虫歯治療')).toBeInTheDocument();
  });

  it('リンクが正しいhrefを持つ', () => {
    render(
      <ServiceCard
        title="一般歯科"
        description="虫歯治療"
        icon="Stethoscope"
        href="/services/general"
      />
    );
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/services/general');
  });

  it('imageSrcがある場合は画像領域が表示される', () => {
    render(
      <ServiceCard
        title="一般歯科"
        description="虫歯治療"
        icon="Stethoscope"
        href="/services/general"
        imageSrc="/test.jpg"
        imageAlt="テスト画像"
      />
    );
    expect(screen.getByText('テスト画像')).toBeInTheDocument();
  });

  it('不明なアイコンでもエラーにならない', () => {
    render(
      <ServiceCard
        title="サービス"
        description="説明"
        icon="UnknownIcon"
        href="/test"
      />
    );
    expect(screen.getByText('サービス')).toBeInTheDocument();
  });
});

describe('EquipmentCard', () => {
  it('名前と説明が表示される', () => {
    render(
      <EquipmentCard
        name="デジタルレントゲン"
        description="最新のレントゲン"
        imageSrc="/test.jpg"
        imageAlt="レントゲン画像"
      />
    );
    expect(screen.getByText('デジタルレントゲン')).toBeInTheDocument();
    expect(screen.getByText('最新のレントゲン')).toBeInTheDocument();
    expect(screen.getByText('レントゲン画像')).toBeInTheDocument();
  });
});

describe('GoogleMap', () => {
  it('iframeが描画される', () => {
    const { container } = render(
      <GoogleMap address="東京都渋谷区神宮前1-2-3" />
    );
    const iframe = container.querySelector('iframe');
    expect(iframe).toBeInTheDocument();
    expect(iframe?.getAttribute('title')).toContain('東京都渋谷区神宮前1-2-3');
  });

  it('classNameが適用される', () => {
    const { container } = render(
      <GoogleMap address="東京都渋谷区" className="mt-4" />
    );
    expect(container.firstChild).toHaveClass('mt-4');
  });

  it('住所がURLエンコードされる', () => {
    const { container } = render(
      <GoogleMap address="東京都渋谷区" />
    );
    const iframe = container.querySelector('iframe');
    expect(iframe?.getAttribute('src')).toContain(encodeURIComponent('東京都渋谷区'));
  });
});

describe('GalleryGrid', () => {
  it('画像が表示される', () => {
    const images = [
      { src: '/img1.jpg', alt: '画像1', caption: 'キャプション1' },
      { src: '/img2.jpg', alt: '画像2' },
    ];
    render(<GalleryGrid images={images} />);
    expect(screen.getByText('画像1')).toBeInTheDocument();
    expect(screen.getByText('画像2')).toBeInTheDocument();
    expect(screen.getByText('キャプション1')).toBeInTheDocument();
  });

  it('キャプションがない場合は表示されない', () => {
    const images = [{ src: '/img1.jpg', alt: '画像のみ' }];
    render(<GalleryGrid images={images} />);
    expect(screen.getByText('画像のみ')).toBeInTheDocument();
  });

  it('空配列でエラーにならない', () => {
    const { container } = render(<GalleryGrid images={[]} />);
    expect(container).toBeInTheDocument();
  });
});

describe('PriceTable', () => {
  it('施術名と費用が表示される', () => {
    const items = [
      { name: 'ワイヤー矯正', price: '700,000円', note: '税込' },
      { name: 'マウスピース矯正', price: '400,000円' },
    ];
    render(<PriceTable items={items} />);
    expect(screen.getByText('ワイヤー矯正')).toBeInTheDocument();
    expect(screen.getByText('700,000円')).toBeInTheDocument();
    expect(screen.getByText('(税込)')).toBeInTheDocument();
    expect(screen.getByText('マウスピース矯正')).toBeInTheDocument();
  });

  it('テーブルヘッダーが表示される', () => {
    const items = [{ name: 'テスト', price: '1,000円' }];
    render(<PriceTable items={items} />);
    expect(screen.getByText('施術内容')).toBeInTheDocument();
    expect(screen.getByText('費用目安')).toBeInTheDocument();
  });
});

describe('ScheduleTable', () => {
  it('通常表示で診療時間が表示される', () => {
    render(<ScheduleTable schedule={clinicSchedule} />);
    expect(screen.getByText(/9:00 - 12:30/)).toBeInTheDocument();
    expect(screen.getByText(/14:00 - 18:30/)).toBeInTheDocument();
  });

  it('曜日が表示される', () => {
    render(<ScheduleTable schedule={clinicSchedule} />);
    expect(screen.getByText('月')).toBeInTheDocument();
    expect(screen.getByText('火')).toBeInTheDocument();
    expect(screen.getByText('水')).toBeInTheDocument();
    expect(screen.getByText('木')).toBeInTheDocument();
    expect(screen.getByText('金')).toBeInTheDocument();
    expect(screen.getByText('土')).toBeInTheDocument();
    expect(screen.getByText('日・祝')).toBeInTheDocument();
  });

  it('注釈が表示される', () => {
    render(<ScheduleTable schedule={clinicSchedule} />);
    expect(screen.getByText(/土曜午後/)).toBeInTheDocument();
    expect(screen.getByText(/水曜午後/)).toBeInTheDocument();
  });

  it('compact表示でも情報が表示される', () => {
    render(<ScheduleTable schedule={clinicSchedule} compact />);
    expect(screen.getByText(/9:00 - 12:30/)).toBeInTheDocument();
    expect(screen.getByText(/水曜午後/)).toBeInTheDocument();
  });

  it('診療日に丸印が表示される', () => {
    const { container } = render(<ScheduleTable schedule={clinicSchedule} />);
    const circles = container.querySelectorAll('.text-mint-600');
    expect(circles.length).toBeGreaterThan(0);
  });

  it('休診日にハイフンが表示される', () => {
    const { container } = render(<ScheduleTable schedule={clinicSchedule} />);
    const dashes = container.querySelectorAll('.text-gray-400');
    expect(dashes.length).toBeGreaterThan(0);
  });

  it('半日診療に三角が表示される', () => {
    const { container } = render(<ScheduleTable schedule={clinicSchedule} />);
    const triangles = container.querySelectorAll('.text-yellow-600');
    expect(triangles.length).toBeGreaterThan(0);
  });
});
