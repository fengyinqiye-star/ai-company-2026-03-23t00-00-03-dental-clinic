import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import CTABanner from '@/components/sections/CTABanner';
import HeroSection from '@/components/sections/HeroSection';
import ScheduleSection from '@/components/sections/ScheduleSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import ServicesOverview from '@/components/sections/ServicesOverview';

describe('CTABanner', () => {
  it('見出しが表示される', () => {
    render(<CTABanner />);
    expect(screen.getByText('初めての方もお気軽にどうぞ')).toBeInTheDocument();
  });

  it('WEB予約ボタンがある', () => {
    render(<CTABanner />);
    expect(screen.getByText('WEB予約する')).toBeInTheDocument();
  });

  it('予約リンクが正しい', () => {
    render(<CTABanner />);
    const link = screen.getByText('WEB予約する').closest('a');
    expect(link).toHaveAttribute('href', '/reservation');
  });
});

describe('HeroSection', () => {
  it('メインコピーが表示される', () => {
    render(<HeroSection />);
    expect(screen.getByText(/あなたの笑顔を/)).toBeInTheDocument();
  });

  it('サブコピーが表示される', () => {
    render(<HeroSection />);
    expect(screen.getByText(/痛みの少ない治療/)).toBeInTheDocument();
  });

  it('WEB予約ボタンがある', () => {
    render(<HeroSection />);
    expect(screen.getByText('WEB予約はこちら')).toBeInTheDocument();
  });

  it('診療メニューボタンがある', () => {
    render(<HeroSection />);
    expect(screen.getByText('診療メニューを見る')).toBeInTheDocument();
  });
});

describe('ScheduleSection', () => {
  it('診療時間タイトルが表示される', () => {
    render(<ScheduleSection />);
    expect(screen.getByText('診療時間')).toBeInTheDocument();
  });

  it('アクセス情報リンクがある', () => {
    render(<ScheduleSection />);
    expect(screen.getByText('アクセス情報はこちら')).toBeInTheDocument();
    const link = screen.getByText('アクセス情報はこちら').closest('a');
    expect(link).toHaveAttribute('href', '/access');
  });
});

describe('FeaturesSection', () => {
  it('3つのこだわりタイトルが表示される', () => {
    render(<FeaturesSection />);
    expect(screen.getByText('3つのこだわり')).toBeInTheDocument();
  });

  it('各特徴が表示される', () => {
    render(<FeaturesSection />);
    expect(screen.getByText('痛みの少ない治療')).toBeInTheDocument();
    expect(screen.getByText('丁寧なカウンセリング')).toBeInTheDocument();
    expect(screen.getByText('最新設備の導入')).toBeInTheDocument();
  });
});

describe('ServicesOverview', () => {
  it('診療案内タイトルが表示される', () => {
    render(<ServicesOverview />);
    expect(screen.getByText('診療案内')).toBeInTheDocument();
  });

  it('サービスが表示される', () => {
    render(<ServicesOverview />);
    expect(screen.getByText('一般歯科')).toBeInTheDocument();
    expect(screen.getByText('小児歯科')).toBeInTheDocument();
    expect(screen.getByText('矯正歯科')).toBeInTheDocument();
    expect(screen.getByText('ホワイトニング')).toBeInTheDocument();
  });
});
