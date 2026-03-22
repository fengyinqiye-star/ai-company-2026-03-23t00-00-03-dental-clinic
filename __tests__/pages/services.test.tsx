import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import ServicesPage from '@/app/services/page';
import ServiceDetailPage, { generateStaticParams, generateMetadata } from '@/app/services/[slug]/page';

describe('ServicesPage', () => {
  it('診療メニュータイトルが表示される', () => {
    render(<ServicesPage />);
    expect(screen.getByText('診療メニュー')).toBeInTheDocument();
  });

  it('全サービスが表示される', () => {
    render(<ServicesPage />);
    expect(screen.getByText('一般歯科')).toBeInTheDocument();
    expect(screen.getByText('小児歯科')).toBeInTheDocument();
    expect(screen.getByText('矯正歯科')).toBeInTheDocument();
    expect(screen.getByText('ホワイトニング')).toBeInTheDocument();
  });
});

describe('ServiceDetailPage', () => {
  it('一般歯科ページが表示される', () => {
    render(<ServiceDetailPage params={{ slug: 'general' }} />);
    expect(screen.getByText('一般歯科')).toBeInTheDocument();
    expect(screen.getByText('治療内容')).toBeInTheDocument();
  });

  it('治療内容が表示される', () => {
    render(<ServiceDetailPage params={{ slug: 'general' }} />);
    expect(screen.getByText('むし歯治療')).toBeInTheDocument();
    expect(screen.getByText('歯周病治療')).toBeInTheDocument();
  });

  it('治療の流れが表示される', () => {
    render(<ServiceDetailPage params={{ slug: 'general' }} />);
    expect(screen.getByText('治療の流れ')).toBeInTheDocument();
  });

  it('症状セクションが表示される', () => {
    render(<ServiceDetailPage params={{ slug: 'general' }} />);
    expect(screen.getByText('こんな症状の方へ')).toBeInTheDocument();
  });

  it('矯正歯科ページで料金表が表示される', () => {
    render(<ServiceDetailPage params={{ slug: 'orthodontics' }} />);
    expect(screen.getAllByText('費用目安').length).toBeGreaterThan(0);
    expect(screen.getAllByText('ワイヤー矯正（上下）').length).toBeGreaterThan(0);
  });

  it('generateStaticParamsが正しいslugを返す', () => {
    const params = generateStaticParams();
    expect(params).toEqual(
      expect.arrayContaining([
        { slug: 'general' },
        { slug: 'pediatric' },
        { slug: 'orthodontics' },
        { slug: 'whitening' },
      ])
    );
  });

  it('generateMetadataが正しいメタデータを返す', () => {
    const metadata = generateMetadata({ params: { slug: 'general' } });
    expect(metadata.title).toBe('一般歯科');
  });

  it('不明なslugで空メタデータを返す', () => {
    const metadata = generateMetadata({ params: { slug: 'unknown' } });
    expect(metadata).toEqual({});
  });
});
